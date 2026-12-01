import { A as Check, I as createLucideIcon, Jn as __toESM, N as BrainCircuit, T as Database, Un as require_react, g as RefreshCw, m as Search, n as AppShell, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as Plus } from "./plus-76vJzxh6.js";
import { t as Save } from "./save-MLaMCxoA.js";
import { t as Sparkles } from "./sparkles-CLwXdRlI.js";
import { t as Tags } from "./tags-B4Cj-Br0.js";
import { t as Trash2 } from "./trash-2-woUC0FPC.js";
import { t as UploadCloud } from "./upload-cloud-CB4gc9n2.js";
import { t as API } from "./api-vfkz3Qb2.js";
// node_modules/lucide-react/dist/esm/icons/archive.js
/**
* lucide-react v0.284.0 - ISC
*/
var Archive = createLucideIcon("Archive", [
	["rect", {
		width: "20",
		height: "5",
		x: "2",
		y: "3",
		rx: "1",
		key: "1wp1u1"
	}],
	["path", {
		d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",
		key: "1s80jp"
	}],
	["path", {
		d: "M10 12h4",
		key: "a56b0p"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/flask-conical.js
/**
* lucide-react v0.284.0 - ISC
*/
var FlaskConical = createLucideIcon("FlaskConical", [
	["path", {
		d: "M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2",
		key: "pzvekw"
	}],
	["path", {
		d: "M8.5 2h7",
		key: "csnxdl"
	}],
	["path", {
		d: "M7 16h10",
		key: "wp8him"
	}]
]);
// src/pages/OutageMLTraining.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var BLUE = "#0057B8";
var NAVY = "#081D3A";
var LEVELS = [
	"type",
	"category",
	"subcategory"
];
var messageOf = (error) => error?.response?.data?.detail || error?.message || "The operation could not be completed.";
var fileDownload = (blob, name) => {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = name;
	link.click();
	URL.revokeObjectURL(url);
};
var showDate = (value) => value ? new Date(value).toLocaleString("en-IN") : "-";
var showHours = (value) => value === null || value === void 0 ? "Open" : `${Number(value).toFixed(1)} h`;
function Stat({ label, value, tone = BLUE }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: s.stat,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			style: s.muted,
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
			style: {
				...s.statValue,
				color: tone
			},
			children: value ?? 0
		})]
	});
}
function Select({ value, onChange, children, style }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
		value: value || "",
		onChange: (event) => onChange(event.target.value),
		style: {
			...s.input,
			...style
		},
		children
	});
}
function TaxonomyManager({ items, onChanged, notify }) {
	const [level, setLevel] = (0, import_react.useState)("type");
	const [parentId, setParentId] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [selectedTypeId, setSelectedTypeId] = (0, import_react.useState)("");
	const [selectedCategoryId, setSelectedCategoryId] = (0, import_react.useState)("");
	const active = items.filter((item) => item.active !== false);
	const types = active.filter((item) => item.level === "type");
	const categories = active.filter((item) => item.level === "category");
	const visibleCategories = categories.filter((item) => item.parent_id === selectedTypeId);
	const visibleSubcategories = active.filter((item) => item.level === "subcategory" && item.parent_id === selectedCategoryId);
	const allowedParents = level === "category" ? types : level === "subcategory" ? visibleCategories : [];
	(0, import_react.useEffect)(() => {
		if (!types.some((item) => item._id === selectedTypeId)) setSelectedTypeId(types[0]?._id || "");
	}, [items, selectedTypeId]);
	(0, import_react.useEffect)(() => {
		const valid = visibleCategories.some((item) => item._id === selectedCategoryId);
		setSelectedCategoryId(valid ? selectedCategoryId : visibleCategories[0]?._id || "");
	}, [selectedTypeId, items]);
	(0, import_react.useEffect)(() => {
		if (level === "category") setParentId(selectedTypeId);
		else if (level === "subcategory") setParentId(selectedCategoryId);
		else setParentId("");
	}, [
		level,
		selectedTypeId,
		selectedCategoryId
	]);
	const add = async () => {
		try {
			await API.createOutageMlTaxonomy({
				level,
				name,
				parent_id: parentId || null
			});
			setName("");
			notify("Taxonomy item created.", "ok");
			onChanged();
		} catch (error) {
			notify(messageOf(error), "error");
		}
	};
	const remove = async (item) => {
		if (!window.confirm(`Archive “${item.name}”? Existing training labels will be retained.`)) return;
		try {
			await API.archiveOutageMlTaxonomy(item._id);
			notify("Taxonomy item archived.", "ok");
			onChanged();
		} catch (error) {
			notify(messageOf(error), "error");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		style: s.panel,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.sectionHead,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					style: s.h2,
					children: "Reason taxonomy"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					style: s.sub,
					children: "Create isolated Type → Category → Subcategory labels. Old labels remain available in archived datasets."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tags, {
					size: 22,
					color: BLUE
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.formRow,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						style: s.field,
						children: ["Level", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
							value: level,
							onChange: setLevel,
							children: LEVELS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item,
								children: item[0].toUpperCase() + item.slice(1)
							}, item))
						})]
					}),
					level !== "type" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						style: {
							...s.field,
							flex: 1.5
						},
						children: ["Parent", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: parentId,
							onChange: setParentId,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Select parent"
							}), allowedParents.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item._id,
								children: item.name
							}, item._id))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						style: {
							...s.field,
							flex: 2
						},
						children: ["New name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							style: s.input,
							value: name,
							onChange: (event) => setName(event.target.value),
							placeholder: `New ${level}`
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						style: s.primary,
						disabled: !name.trim() || level !== "type" && !parentId,
						onClick: add,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 16 }), " Add"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.taxonomyGrid,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: s.taxonomyColumn,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							style: s.columnTitle,
							children: "TYPE"
						}), types.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => {
								setSelectedTypeId(item._id);
								setLevel("category");
							},
							style: {
								...s.taxonomyItem,
								...selectedTypeId === item._id ? s.taxonomySelected : {}
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								style: s.iconButton,
								title: "Archive",
								onClick: (event) => {
									event.stopPropagation();
									remove(item);
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
							})]
						}, item._id))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: s.taxonomyColumn,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
								style: s.columnTitle,
								children: ["CATEGORY · ", types.find((item) => item._id === selectedTypeId)?.name || "Select a type"]
							}),
							visibleCategories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => {
									setSelectedCategoryId(item._id);
									setLevel("subcategory");
								},
								style: {
									...s.taxonomyItem,
									...selectedCategoryId === item._id ? s.taxonomySelected : {}
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									style: s.iconButton,
									title: "Archive",
									onClick: (event) => {
										event.stopPropagation();
										remove(item);
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
								})]
							}, item._id)),
							!visibleCategories.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: s.taxonomyHint,
								children: "Select this Type and add its first Category above."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: s.taxonomyColumn,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
								style: s.columnTitle,
								children: ["SUBCATEGORY · ", categories.find((item) => item._id === selectedCategoryId)?.name || "Select a category"]
							}),
							visibleSubcategories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: s.taxonomyItem,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									style: s.iconButton,
									title: "Archive",
									onClick: () => remove(item),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
								})]
							}, item._id)),
							!visibleSubcategories.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: s.taxonomyHint,
								children: "Only Subcategories belonging to the selected Category appear here."
							})
						]
					})
				]
			})
		]
	});
}
function Dataset({ taxonomy, notify, refreshOverview }) {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [total, setTotal] = (0, import_react.useState)(0);
	const [page, setPage] = (0, import_react.useState)(1);
	const [search, setSearch] = (0, import_react.useState)("");
	const [appliedSearch, setAppliedSearch] = (0, import_react.useState)("");
	const [review, setReview] = (0, import_react.useState)("all");
	const [useFilter, setUseFilter] = (0, import_react.useState)("all");
	const [typeFilter, setTypeFilter] = (0, import_react.useState)("");
	const [secondaryFilter, setSecondaryFilter] = (0, import_react.useState)("all");
	const [sortBy, setSortBy] = (0, import_react.useState)("outage_at");
	const [sortDir, setSortDir] = (0, import_react.useState)("desc");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [savingFilteredUse, setSavingFilteredUse] = (0, import_react.useState)(false);
	const [filteredUseOverride, setFilteredUseOverride] = (0, import_react.useState)(null);
	const [selected, setSelected] = (0, import_react.useState)([]);
	const [bulk, setBulk] = (0, import_react.useState)({
		type: "Shutdown",
		category: "",
		subcategory: "",
		secondary_shutdown: false,
		shutdown_category: "",
		shutdown_subcategory: "",
		use: true,
		excluded: false
	});
	const active = taxonomy.filter((item) => item.active !== false);
	const types = active.filter((item) => item.level === "type");
	const categoriesFor = (typeName) => {
		const type = types.find((item) => item.name === typeName);
		return active.filter((item) => item.level === "category" && item.parent_id === type?._id);
	};
	const subcategoriesFor = (categoryName, typeName) => {
		const allowedCategoryIds = new Set(categoriesFor(typeName).map((item) => item._id));
		const category = active.find((item) => item.level === "category" && item.name === categoryName && allowedCategoryIds.has(item._id));
		return active.filter((item) => item.level === "subcategory" && item.parent_id === category?._id);
	};
	const load = async (targetPage = page, requestedSearch = search) => {
		setLoading(true);
		const searchQuery = requestedSearch;
		try {
			const data = await API.getOutageMlRecords({
				page: targetPage,
				limit: 50,
				search: searchQuery,
				review,
				type: typeFilter,
				use_filter: useFilter,
				secondary_filter: secondaryFilter,
				sort_by: sortBy,
				sort_dir: sortDir
			});
			setRows(data.rows || []);
			setTotal(data.total || 0);
			setAppliedSearch(searchQuery);
			setSelected([]);
		} catch (error) {
			notify(messageOf(error), "error");
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		load(page);
	}, [
		page,
		review,
		useFilter,
		typeFilter,
		secondaryFilter,
		sortBy,
		sortDir
	]);
	(0, import_react.useEffect)(() => {
		setFilteredUseOverride(null);
	}, [
		appliedSearch,
		review,
		useFilter,
		typeFilter,
		secondaryFilter
	]);
	const changeRow = (id, field, value) => setRows((current) => current.map((row) => {
		if (row._id !== id) return row;
		const next = {
			...row,
			[field]: value
		};
		if (field === "type") Object.assign(next, {
			category: "",
			subcategory: "",
			...!["Tripping", "Outage"].includes(value) ? {
				secondary_shutdown: false,
				shutdown_category: "",
				shutdown_subcategory: ""
			} : {}
		});
		if (field === "category") next.subcategory = "";
		if (field === "secondary_shutdown" && !value) Object.assign(next, {
			shutdown_category: "",
			shutdown_subcategory: ""
		});
		if (field === "shutdown_category") next.shutdown_subcategory = "";
		return next;
	}));
	const saveRow = async (row) => {
		try {
			await API.updateOutageMlRecord(row._id, {
				type: row.type,
				category: row.category || "",
				subcategory: row.subcategory || "",
				secondary_shutdown: Boolean(row.secondary_shutdown),
				shutdown_category: row.shutdown_category || "",
				shutdown_subcategory: row.shutdown_subcategory || "",
				use: Boolean(row.use),
				excluded: Boolean(row.excluded)
			});
			notify("Training label saved.", "ok");
			changeRow(row._id, "reviewed", true);
			refreshOverview();
		} catch (error) {
			notify(messageOf(error), "error");
		}
	};
	const saveBulk = async () => {
		if (!selected.length) return;
		try {
			notify(`${(await API.updateOutageMlRecords({
				...bulk,
				ids: selected
			})).updated} records labelled.`, "ok");
			load();
			refreshOverview();
		} catch (error) {
			notify(messageOf(error), "error");
		}
	};
	const setAllFilteredUse = async (use) => {
		if (!total || savingFilteredUse) return;
		const action = use ? "mark" : "clear";
		if (!window.confirm(`${action === "mark" ? "Mark" : "Clear"} Use for training for all ${total.toLocaleString("en-IN")} records matching the current filters?`)) return;
		setSavingFilteredUse(true);
		try {
			const result = await API.updateOutageMlFilteredUse({
				search: appliedSearch,
				review,
				type: typeFilter,
				use_filter: useFilter,
				secondary_filter: secondaryFilter,
				use
			});
			setFilteredUseOverride(use);
			setRows((current) => current.map((row) => ({
				...row,
				use
			})));
			notify(`${result.matched.toLocaleString("en-IN")} filtered records ${use ? "selected" : "cleared"} for training.`, "ok");
			refreshOverview();
			if (useFilter !== "all") {
				setPage(1);
				load(1, appliedSearch);
			}
		} catch (error) {
			notify(messageOf(error), "error");
		} finally {
			setSavingFilteredUse(false);
		}
	};
	const bulkCategories = categoriesFor(bulk.type);
	const bulkSubcategories = subcategoriesFor(bulk.category, bulk.type);
	const shutdownCategories = categoriesFor("Shutdown");
	const shutdownSubcategoriesFor = (categoryName) => subcategoriesFor(categoryName, "Shutdown");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		style: s.panel,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.sectionHead,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					style: s.h2,
					children: "Old Logbook training dataset"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					style: s.sub,
					children: "Review and correct the labels that the two models will learn from. Open outages remain useful as censored restoration observations."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {
					size: 22,
					color: BLUE
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.toolbar,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: s.searchBox,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							style: s.searchInput,
							value: search,
							onChange: (event) => setSearch(event.target.value),
							onKeyDown: (event) => {
								if (event.key === "Enter") {
									setPage(1);
									load(1);
								}
							},
							placeholder: "Search reason, element or label"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: review,
						onChange: (value) => {
							setPage(1);
							setReview(value);
						},
						style: { width: 150 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "All records"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "unreviewed",
								children: "Unreviewed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "reviewed",
								children: "Reviewed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "excluded",
								children: "Excluded"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: typeFilter,
						onChange: (value) => {
							setPage(1);
							setTypeFilter(value);
						},
						style: { width: 125 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "All Types"
						}), types.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item.name }, item._id))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: secondaryFilter,
						onChange: (value) => {
							setPage(1);
							setSecondaryFilter(value);
						},
						style: { width: 175 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "All cause mappings"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "breakdown",
								children: "Tripping: Breakdown"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "on_demand",
								children: "Outage: On-demand"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "none",
								children: "No Shutdown mapping"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: useFilter,
						onChange: (value) => {
							setPage(1);
							setUseFilter(value);
						},
						style: { width: 135 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "Use: All"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "use",
								children: "Use: Yes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "not_use",
								children: "Use: No"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: sortBy,
						onChange: (value) => {
							setPage(1);
							setSortBy(value);
						},
						style: { width: 155 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "outage_at",
								children: "Sort: Outage date"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "duration_hours",
								children: "Sort: Duration"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "type",
								children: "Sort: Type"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "category",
								children: "Sort: Category"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "subcategory",
								children: "Sort: Subcategory"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "reviewed",
								children: "Sort: Reviewed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "use",
								children: "Sort: Use"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						style: s.secondary,
						title: "Reverse sort order",
						onClick: () => setSortDir((value) => value === "asc" ? "desc" : "asc"),
						children: sortDir === "asc" ? "↑ Asc" : "↓ Desc"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						style: s.secondary,
						onClick: () => {
							setPage(1);
							load(1);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 15 }), " Refresh"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						style: s.count,
						children: [total.toLocaleString("en-IN"), " records"]
					})
				]
			}),
			selected.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.bulkBar,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [selected.length, " selected"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						value: bulk.type,
						onChange: (value) => setBulk({
							...bulk,
							type: value,
							category: "",
							subcategory: "",
							...!["Tripping", "Outage"].includes(value) ? {
								secondary_shutdown: false,
								shutdown_category: "",
								shutdown_subcategory: ""
							} : {}
						}),
						children: types.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item.name }, item._id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: bulk.category,
						onChange: (value) => setBulk({
							...bulk,
							category: value,
							subcategory: ""
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Category"
						}), bulkCategories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item.name }, item._id))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: bulk.subcategory,
						onChange: (value) => setBulk({
							...bulk,
							subcategory: value
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Subcategory"
						}), bulkSubcategories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item.name }, item._id))]
					}),
					["Tripping", "Outage"].includes(bulk.type) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						style: s.check,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: bulk.secondary_shutdown,
								onChange: (event) => setBulk({
									...bulk,
									secondary_shutdown: event.target.checked,
									shutdown_category: "",
									shutdown_subcategory: ""
								})
							}),
							" ",
							bulk.type === "Tripping" ? "Breakdown" : "On-demand Shutdown"
						]
					}),
					bulk.secondary_shutdown && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: bulk.shutdown_category,
						onChange: (value) => setBulk({
							...bulk,
							shutdown_category: value,
							shutdown_subcategory: ""
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Shutdown category"
						}), shutdownCategories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item.name }, item._id))]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: bulk.shutdown_subcategory,
						onChange: (value) => setBulk({
							...bulk,
							shutdown_subcategory: value
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Shutdown subcategory"
						}), shutdownSubcategoriesFor(bulk.shutdown_category).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item.name }, item._id))]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						style: s.check,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: bulk.use,
							onChange: (event) => setBulk({
								...bulk,
								use: event.target.checked
							})
						}), " Use"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						style: s.check,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: bulk.excluded,
							onChange: (event) => setBulk({
								...bulk,
								excluded: event.target.checked
							})
						}), " Exclude"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						style: s.primary,
						onClick: saveBulk,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 15 }), " Apply labels"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: s.tableWrap,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "outage-ml-table",
					style: s.table,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: rows.length > 0 && selected.length === rows.length,
							onChange: (event) => setSelected(event.target.checked ? rows.map((row) => row._id) : [])
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Source record" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Reason / element" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Duration" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Classification" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Review decision" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							style: s.selectAllUse,
							title: "Apply to every record matching the current filters",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: filteredUseOverride === null ? useFilter === "use" : filteredUseOverride,
								disabled: !total || savingFilteredUse,
								onChange: (event) => setAllFilteredUse(event.target.checked)
							}), savingFilteredUse ? "Saving…" : `Use all filtered (${total.toLocaleString("en-IN")})`]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [rows.map((row) => {
						const categories = categoriesFor(row.type);
						const subcategories = subcategoriesFor(row.category, row.type);
						const shutdownSubcategories = shutdownSubcategoriesFor(row.shutdown_category);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							style: row.excluded ? s.excludedRow : void 0,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: selected.includes(row._id),
									onChange: (event) => setSelected((current) => event.target.checked ? [...current, row._id] : current.filter((id) => id !== row._id))
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: row.source_kind }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
										style: s.cellSub,
										children: showDate(row.outage_at)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
										style: s.cellSub,
										children: row.element_type || "Unknown element"
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									style: { minWidth: 310 },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: row.element_name || "-" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											style: s.reason,
											children: row.reason || "No reason recorded"
										}),
										row.raw_reason_category && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
											style: s.rawTag,
											children: ["Legacy: ", row.raw_reason_category]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: showHours(row.duration_hours) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
									style: s.cellSub,
									children: row.restored ? "Restored" : "Right-censored"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									style: { minWidth: 430 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: s.classificationRow,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
												value: row.type,
												onChange: (value) => changeRow(row._id, "type", value),
												children: types.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item.name }, item._id))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: row.category,
												onChange: (value) => changeRow(row._id, "category", value),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: "Category"
												}), categories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item.name }, item._id))]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: row.subcategory,
												onChange: (value) => changeRow(row._id, "subcategory", value),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: "Subcategory"
												}), subcategories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item.name }, item._id))]
											})
										]
									}), ["Tripping", "Outage"].includes(row.type) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: s.secondaryClassification,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											style: s.check,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: Boolean(row.secondary_shutdown),
												onChange: (event) => changeRow(row._id, "secondary_shutdown", event.target.checked)
											}), row.type === "Tripping" ? "Breakdown — also classify by Shutdown cause" : "On-demand — apply Shutdown classification"]
										}), row.secondary_shutdown && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: s.classificationRow,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: row.shutdown_category,
												onChange: (value) => changeRow(row._id, "shutdown_category", value),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: "Shutdown category"
												}), shutdownCategories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item.name }, item._id))]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: row.shutdown_subcategory,
												onChange: (value) => changeRow(row._id, "shutdown_subcategory", value),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: "Shutdown subcategory"
												}), shutdownSubcategories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item.name }, item._id))]
											})]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										style: s.useFlag,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: Boolean(row.use),
											onChange: (event) => changeRow(row._id, "use", event.target.checked)
										}), " Use for training"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										style: {
											...s.check,
											marginTop: 7
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: Boolean(row.excluded),
											onChange: (event) => changeRow(row._id, "excluded", event.target.checked)
										}), " Exclude"]
									}),
									row.reviewed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
										style: s.reviewed,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 11 }), " Reviewed and saved"]
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									style: s.saveReviewButton,
									title: "Save review and Use flag",
									onClick: () => saveRow(row),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 15 }), " Save review"]
								}) })
							]
						}, row._id);
					}), !rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						colSpan: "7",
						style: s.empty,
						children: loading ? "Loading records…" : "No training records match this filter."
					}) })] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.pagination,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						style: s.secondary,
						disabled: page <= 1,
						onClick: () => setPage((value) => value - 1),
						children: "Previous"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Page ",
						page,
						" of ",
						Math.max(1, Math.ceil(total / 50))
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						style: s.secondary,
						disabled: page * 50 >= total,
						onClick: () => setPage((value) => value + 1),
						children: "Next"
					})
				]
			})
		]
	});
}
function Models({ versions, onChanged, notify }) {
	const [name, setName] = (0, import_react.useState)("");
	const [training, setTraining] = (0, import_react.useState)(false);
	const train = async () => {
		setTraining(true);
		try {
			await API.trainOutageMlModels({
				name,
				activate: true
			});
			setName("");
			notify("Both models trained and activated as a new version.", "ok");
			onChanged();
		} catch (error) {
			notify(messageOf(error), "error");
		} finally {
			setTraining(false);
		}
	};
	const action = async (id, type) => {
		try {
			if (type === "activate") await API.activateOutageMlVersion(id);
			else await API.archiveOutageMlVersion(id);
			notify(type === "activate" ? "Model version activated." : "Model version archived.", "ok");
			onChanged();
		} catch (error) {
			notify(messageOf(error), "error");
		}
	};
	const download = async (id) => {
		try {
			fileDownload(await API.downloadOutageMlVersion(id), `${id}.zip`);
		} catch (error) {
			notify(messageOf(error), "error");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		style: s.panel,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.sectionHead,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					style: s.h2,
					children: "Train and version both models"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					style: s.sub,
					children: "Classification learns the reason hierarchy. Restoration learns conditional probabilities and typical remaining duration from the same reviewed history."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { color: BLUE })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.trainBox,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					style: {
						...s.field,
						flex: 1
					},
					children: ["Version name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						style: s.input,
						value: name,
						onChange: (event) => setName(event.target.value),
						placeholder: "Example: ER outage taxonomy v1"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					style: s.primary,
					disabled: training,
					onClick: train,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { size: 17 }),
						" ",
						training ? "Training…" : "Train both models"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.versionList,
				children: [versions.map((version) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					style: s.version,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: s.versionTitle,
							children: [version.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: {
									...s.status,
									...version.status === "active" ? s.active : {}
								},
								children: version.status
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							style: s.code,
							children: version.version_id
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
							style: s.cellSub,
							children: "Training records"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: version.record_count })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
							style: s.cellSub,
							children: "Type accuracy"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: version.metrics?.type?.training_accuracy == null ? "-" : `${(version.metrics.type.training_accuracy * 100).toFixed(1)}%` })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
							style: s.cellSub,
							children: "Category accuracy"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: version.metrics?.category?.training_accuracy == null ? "-" : `${(version.metrics.category.training_accuracy * 100).toFixed(1)}%` })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: s.actions,
							children: [
								version.status !== "active" && version.status !== "archived" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									style: s.secondary,
									onClick: () => action(version.version_id, "activate"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 14 }), " Activate"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									style: s.secondary,
									onClick: () => download(version.version_id),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }), " Portable ZIP"]
								}),
								version.status !== "archived" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									style: s.danger,
									onClick: () => action(version.version_id, "archive"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Archive, { size: 14 }), " Archive"]
								})
							]
						})
					]
				}, version.version_id)), !versions.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: s.empty,
					children: "No model has been trained yet."
				})]
			})
		]
	});
}
function Prediction({ notify }) {
	const [input, setInput] = (0, import_react.useState)({
		reason: "",
		element_name: "",
		element_type: "",
		elapsed_hours: 0
	});
	const [result, setResult] = (0, import_react.useState)(null);
	const run = async () => {
		try {
			setResult(await API.predictOutageMl(input));
		} catch (error) {
			notify(messageOf(error), "error");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		style: s.panel,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.sectionHead,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					style: s.h2,
					children: "Prediction preview"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					style: s.sub,
					children: "Test the active version before connecting predictions to live API outage records."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { color: BLUE })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.predictGrid,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						style: {
							...s.field,
							gridColumn: "1 / -1"
						},
						children: ["Reason", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							style: {
								...s.input,
								minHeight: 90,
								resize: "vertical"
							},
							value: input.reason,
							onChange: (event) => setInput({
								...input,
								reason: event.target.value
							}),
							placeholder: "Paste shutdown or tripping reason"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						style: s.field,
						children: ["Element name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							style: s.input,
							value: input.element_name,
							onChange: (event) => setInput({
								...input,
								element_name: event.target.value
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						style: s.field,
						children: ["Element type", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							style: s.input,
							value: input.element_type,
							onChange: (event) => setInput({
								...input,
								element_type: event.target.value
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						style: s.field,
						children: ["Already out (hours)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: "0",
							step: "0.5",
							style: s.input,
							value: input.elapsed_hours,
							onChange: (event) => setInput({
								...input,
								elapsed_hours: Number(event.target.value)
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						style: s.primary,
						disabled: !input.reason.trim(),
						onClick: run,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 16 }), " Predict"]
					})
				]
			}),
			result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.resultGrid,
				children: [
					[
						"type",
						"category",
						"subcategory"
					].map((level) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: level,
						value: `${result.classification?.[level]?.label || "-"} (${((result.classification?.[level]?.confidence || 0) * 100).toFixed(1)}%)`
					}, level)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Historical sample",
						value: result.restoration?.available ? `${result.restoration.samples} outages` : "Unavailable"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Median remaining",
						value: result.restoration?.median_remaining_hours == null ? "Not reached" : `${result.restoration.median_remaining_hours} h`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							...s.stat,
							gridColumn: "span 2"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: s.muted,
							children: "Restoration probability from now"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: s.probabilities,
							children: Object.entries(result.restoration?.restoration_probability || {}).map(([hours, probability]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [hours, "h"] }),
								" ",
								(probability * 100).toFixed(1),
								"%"
							] }, hours))
						})]
					})
				]
			})
		]
	});
}
function OutageMLTraining() {
	const [tab, setTab] = (0, import_react.useState)("dataset");
	const [overview, setOverview] = (0, import_react.useState)({});
	const [taxonomy, setTaxonomy] = (0, import_react.useState)([]);
	const [versions, setVersions] = (0, import_react.useState)([]);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [importing, setImporting] = (0, import_react.useState)(false);
	const notify = (text, type = "ok") => {
		setNotice({
			text,
			type
		});
		window.setTimeout(() => setNotice(null), 4500);
	};
	const loadOverview = async () => {
		try {
			setOverview(await API.getOutageMlOverview());
		} catch (error) {
			notify(messageOf(error), "error");
		}
	};
	const loadTaxonomy = async () => {
		try {
			setTaxonomy((await API.getOutageMlTaxonomy()).items || []);
		} catch (error) {
			notify(messageOf(error), "error");
		}
	};
	const loadVersions = async () => {
		try {
			setVersions((await API.getOutageMlVersions()).versions || []);
		} catch (error) {
			notify(messageOf(error), "error");
		}
	};
	(0, import_react.useEffect)(() => {
		loadOverview();
		loadTaxonomy();
		loadVersions();
	}, []);
	const importLogbook = async () => {
		setImporting(true);
		try {
			const result = await API.importOutageMlOldLogbook();
			notify(`Old Logbook synchronized: ${result.imported} new, ${result.updated} refreshed.`, "ok");
			loadOverview();
			setTab("dataset");
		} catch (error) {
			notify(messageOf(error), "error");
		} finally {
			setImporting(false);
		}
	};
	const downloadDataset = async (format) => {
		try {
			fileDownload(await API.downloadOutageMlDataset(format), `outage_ml_training_data.${format}`);
		} catch (error) {
			notify(messageOf(error), "error");
		}
	};
	const tabs = [
		[
			"dataset",
			Database,
			"Dataset review"
		],
		[
			"taxonomy",
			Tags,
			"Taxonomy"
		],
		[
			"models",
			BrainCircuit,
			"Models & versions"
		],
		[
			"predict",
			Sparkles,
			"Prediction preview"
		]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        .outage-ml-table th { padding: 10px 8px; text-align: left; color: #0057B8; background: #EAF2FF; border-bottom: 1px solid #B9D4FF; white-space: nowrap; font-size: 10px; text-transform: uppercase; letter-spacing: .03em; }
        .outage-ml-table td { padding: 9px 8px; text-align: left; vertical-align: top; border-bottom: 1px solid #E4EBF4; }
        .outage-ml-table tr:last-child td { border-bottom: 0; }
        button:disabled { opacity: .5; cursor: not-allowed !important; }
        @media (max-width: 1100px) {
          .outage-ml-hero { align-items: flex-start !important; flex-direction: column; }
          .outage-ml-stats { grid-template-columns: repeat(2,minmax(0,1fr)) !important; }
        }
      ` }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "outage-ml-hero",
			style: s.hero,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					style: s.eyebrow,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { size: 13 }), " ANALYTICS · S/D ANALYSIS"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					style: s.h1,
					children: "ML Training Centre"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					style: s.heroText,
					children: "Train reason classification and restoration-probability models from verified Old Logbook history."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.heroActions,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						style: s.heroButton,
						disabled: importing,
						onClick: importLogbook,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UploadCloud, { size: 16 }),
							" ",
							importing ? "Synchronizing…" : "Take data from Old Logbook"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						style: s.heroButton,
						onClick: () => downloadDataset("csv"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }), " CSV"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						style: s.heroButton,
						onClick: () => downloadDataset("jsonl"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }), " JSONL"]
					})
				]
			})]
		}),
		notice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: {
				...s.notice,
				...notice.type === "error" ? s.noticeError : {}
			},
			children: [notice.type === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 17 }) : null, notice.text]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "outage-ml-stats",
			style: s.stats,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Imported records",
					value: (overview.training_records || 0).toLocaleString("en-IN")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Use for training",
					value: (overview.use_records || 0).toLocaleString("en-IN"),
					tone: "#008645"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Excluded",
					value: (overview.excluded_records || 0).toLocaleString("en-IN"),
					tone: "#DC2626"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Saved versions",
					value: overview.model_versions || 0,
					tone: "#7C3AED"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Active model",
					value: overview.active_version?.version_id || "Not trained",
					tone: "#F59E0B"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			style: s.tabs,
			children: tabs.map(([id, Icon, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				style: {
					...s.tab,
					...tab === id ? s.tabActive : {}
				},
				onClick: () => setTab(id),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 16 }),
					" ",
					label
				]
			}, id))
		}),
		tab === "dataset" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dataset, {
			taxonomy,
			notify,
			refreshOverview: loadOverview
		}),
		tab === "taxonomy" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaxonomyManager, {
			items: taxonomy,
			notify,
			onChanged: loadTaxonomy
		}),
		tab === "models" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Models, {
			versions,
			notify,
			onChanged: () => {
				loadVersions();
				loadOverview();
			}
		}),
		tab === "predict" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Prediction, { notify })
	] });
}
var s = {
	hero: {
		background: "linear-gradient(105deg,#081D3A 0%,#0057B8 67%,#0A8BD8 100%)",
		color: "white",
		borderRadius: 16,
		padding: "20px 24px",
		minHeight: 98,
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 20,
		boxShadow: "0 14px 32px rgba(0,87,184,.15)"
	},
	eyebrow: {
		display: "inline-flex",
		alignItems: "center",
		gap: 6,
		padding: "4px 9px",
		border: "1px solid rgba(255,255,255,.35)",
		borderRadius: 20,
		fontSize: 10,
		fontWeight: 800
	},
	h1: {
		margin: "8px 0 2px",
		fontSize: 27,
		lineHeight: 1.05
	},
	heroText: {
		margin: 0,
		fontSize: 12,
		opacity: .9
	},
	heroActions: {
		display: "flex",
		alignItems: "center",
		flexWrap: "wrap",
		gap: 9
	},
	heroButton: {
		border: "1px solid rgba(255,255,255,.55)",
		color: "white",
		background: "rgba(255,255,255,.1)",
		borderRadius: 8,
		minHeight: 38,
		padding: "0 13px",
		display: "inline-flex",
		alignItems: "center",
		gap: 7,
		fontWeight: 800,
		cursor: "pointer"
	},
	notice: {
		border: "1px solid #9FDDC7",
		background: "#EEFBF6",
		color: "#03624C",
		borderRadius: 10,
		padding: "10px 14px",
		display: "flex",
		alignItems: "center",
		gap: 8,
		fontWeight: 700,
		fontSize: 13
	},
	noticeError: {
		borderColor: "#FDA4AF",
		background: "#FFF1F2",
		color: "#BE123C"
	},
	stats: {
		display: "grid",
		gridTemplateColumns: "repeat(5,minmax(0,1fr))",
		gap: 12
	},
	stat: {
		background: "#fff",
		border: "1px solid #D8E5F5",
		borderRadius: 12,
		padding: "12px 14px",
		minWidth: 0,
		display: "flex",
		flexDirection: "column",
		gap: 5
	},
	muted: {
		textTransform: "uppercase",
		letterSpacing: ".05em",
		fontSize: 10,
		color: "#64748B",
		fontWeight: 800
	},
	statValue: {
		fontSize: 18,
		overflow: "hidden",
		textOverflow: "ellipsis"
	},
	tabs: {
		background: "#fff",
		border: "1px solid #D8E5F5",
		borderRadius: 11,
		padding: 5,
		display: "flex",
		gap: 5
	},
	tab: {
		border: 0,
		background: "transparent",
		color: "#475569",
		padding: "9px 14px",
		borderRadius: 8,
		display: "inline-flex",
		gap: 7,
		alignItems: "center",
		fontWeight: 800,
		cursor: "pointer"
	},
	tabActive: {
		background: "#EAF2FF",
		color: BLUE,
		boxShadow: "inset 0 0 0 1px #B9D4FF"
	},
	panel: {
		background: "#fff",
		border: "1px solid #CFE0F3",
		borderRadius: 14,
		padding: 16,
		boxShadow: "0 8px 24px rgba(15,23,42,.04)"
	},
	sectionHead: {
		display: "flex",
		alignItems: "flex-start",
		justifyContent: "space-between",
		gap: 16,
		marginBottom: 14
	},
	h2: {
		margin: 0,
		color: NAVY,
		fontSize: 18
	},
	sub: {
		margin: "4px 0 0",
		color: "#64748B",
		fontSize: 12
	},
	toolbar: {
		display: "flex",
		gap: 9,
		alignItems: "center",
		flexWrap: "wrap",
		marginBottom: 12
	},
	searchBox: {
		flex: 1,
		minWidth: 280,
		border: "1px solid #BFD1E6",
		borderRadius: 8,
		padding: "0 10px",
		display: "flex",
		alignItems: "center",
		gap: 7,
		background: "#fff"
	},
	searchInput: {
		width: "100%",
		border: 0,
		outline: 0,
		minHeight: 36,
		color: NAVY
	},
	count: {
		fontSize: 12,
		color: "#64748B",
		fontWeight: 800
	},
	input: {
		boxSizing: "border-box",
		width: "100%",
		minHeight: 36,
		padding: "7px 9px",
		border: "1px solid #BFD1E6",
		borderRadius: 7,
		color: NAVY,
		background: "#fff",
		outlineColor: BLUE
	},
	field: {
		minWidth: 150,
		display: "flex",
		flexDirection: "column",
		gap: 5,
		color: "#475569",
		fontSize: 10,
		fontWeight: 800,
		textTransform: "uppercase",
		letterSpacing: ".03em"
	},
	formRow: {
		display: "flex",
		alignItems: "flex-end",
		gap: 10,
		flexWrap: "wrap",
		background: "#F6F9FD",
		borderRadius: 10,
		padding: 12,
		marginBottom: 14
	},
	primary: {
		minHeight: 36,
		padding: "0 14px",
		border: 0,
		borderRadius: 7,
		color: "#fff",
		background: BLUE,
		boxShadow: "0 3px 7px rgba(0,87,184,.22)",
		fontWeight: 800,
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		gap: 7,
		cursor: "pointer"
	},
	secondary: {
		minHeight: 34,
		padding: "0 11px",
		border: "1px solid #9BBCE5",
		borderRadius: 7,
		color: BLUE,
		background: "#fff",
		fontWeight: 800,
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		gap: 6,
		cursor: "pointer"
	},
	danger: {
		minHeight: 34,
		padding: "0 10px",
		border: "1px solid #FDA4AF",
		borderRadius: 7,
		color: "#BE123C",
		background: "#FFF1F2",
		fontWeight: 800,
		display: "inline-flex",
		alignItems: "center",
		gap: 6,
		cursor: "pointer"
	},
	taxonomyGrid: {
		display: "grid",
		gridTemplateColumns: "repeat(3,minmax(0,1fr))",
		gap: 12
	},
	taxonomyColumn: {
		border: "1px solid #DCE7F4",
		borderRadius: 10,
		padding: 10,
		background: "#FBFDFF"
	},
	columnTitle: {
		display: "block",
		color: BLUE,
		fontSize: 11,
		margin: "2px 3px 9px"
	},
	taxonomyItem: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 8,
		borderTop: "1px solid #E8EEF6",
		padding: "8px 3px",
		color: NAVY,
		fontSize: 12
	},
	parent: {
		display: "block",
		color: "#7C8CA3",
		marginTop: 2
	},
	iconButton: {
		border: 0,
		background: "transparent",
		color: "#E11D48",
		cursor: "pointer"
	},
	taxonomySelected: {
		background: "#EAF2FF",
		color: BLUE,
		borderRadius: 7,
		borderTopColor: "transparent",
		paddingLeft: 8,
		boxShadow: "inset 3px 0 0 #0057B8"
	},
	taxonomyHint: {
		margin: "10px 3px",
		padding: 10,
		borderRadius: 7,
		background: "#F6F9FD",
		color: "#718096",
		fontSize: 11,
		lineHeight: 1.4
	},
	bulkBar: {
		display: "flex",
		alignItems: "center",
		gap: 8,
		flexWrap: "wrap",
		background: "#EAF2FF",
		border: "1px solid #B9D4FF",
		padding: 9,
		borderRadius: 9,
		marginBottom: 10
	},
	tableWrap: {
		width: "100%",
		overflowX: "auto",
		border: "1px solid #D5E1EF",
		borderRadius: 10
	},
	table: {
		width: "100%",
		borderCollapse: "collapse",
		color: NAVY,
		fontSize: 11
	},
	excludedRow: {
		opacity: .55,
		background: "#FFF7F7"
	},
	cellSub: {
		display: "block",
		color: "#718096",
		marginTop: 3,
		fontSize: 10
	},
	reason: {
		display: "block",
		color: "#475569",
		marginTop: 4,
		lineHeight: 1.35,
		maxWidth: 430
	},
	rawTag: {
		display: "inline-block",
		background: "#F1F5F9",
		color: "#475569",
		padding: "2px 5px",
		borderRadius: 4,
		marginTop: 4
	},
	check: {
		display: "inline-flex",
		gap: 5,
		alignItems: "center",
		color: "#475569",
		fontSize: 11,
		fontWeight: 700,
		whiteSpace: "nowrap"
	},
	reviewed: {
		display: "flex",
		alignItems: "center",
		gap: 3,
		color: "#008645",
		marginTop: 5
	},
	saveIcon: {
		width: 32,
		height: 32,
		borderRadius: 7,
		border: 0,
		background: BLUE,
		color: "#fff",
		cursor: "pointer"
	},
	classificationRow: {
		display: "grid",
		gridTemplateColumns: "repeat(3,minmax(120px,1fr))",
		gap: 6
	},
	secondaryClassification: {
		marginTop: 7,
		padding: 7,
		border: "1px solid #F5C96A",
		background: "#FFF9E8",
		borderRadius: 7,
		display: "grid",
		gap: 6
	},
	useFlag: {
		display: "inline-flex",
		alignItems: "center",
		gap: 6,
		padding: "6px 8px",
		borderRadius: 7,
		background: "#E8F8F0",
		color: "#007A43",
		fontSize: 11,
		fontWeight: 900,
		whiteSpace: "nowrap"
	},
	selectAllUse: {
		display: "flex",
		alignItems: "center",
		gap: 5,
		marginTop: 5,
		color: "#007A43",
		fontSize: 10,
		fontWeight: 900,
		textTransform: "none",
		letterSpacing: 0,
		whiteSpace: "nowrap",
		cursor: "pointer"
	},
	saveReviewButton: {
		minHeight: 34,
		padding: "0 10px",
		borderRadius: 7,
		border: 0,
		background: BLUE,
		color: "#fff",
		fontWeight: 800,
		display: "inline-flex",
		alignItems: "center",
		gap: 6,
		cursor: "pointer",
		whiteSpace: "nowrap"
	},
	empty: {
		textAlign: "center",
		color: "#64748B",
		padding: 25
	},
	pagination: {
		display: "flex",
		alignItems: "center",
		justifyContent: "flex-end",
		gap: 10,
		marginTop: 12,
		fontSize: 12,
		fontWeight: 700,
		color: "#475569"
	},
	trainBox: {
		display: "flex",
		alignItems: "flex-end",
		gap: 12,
		padding: 13,
		borderRadius: 10,
		background: "#F5F9FF",
		border: "1px solid #D9E7F8"
	},
	versionList: {
		display: "grid",
		gap: 9,
		marginTop: 14
	},
	version: {
		border: "1px solid #DCE7F4",
		borderRadius: 10,
		padding: 12,
		display: "grid",
		gridTemplateColumns: "2fr repeat(3,.7fr) 2fr",
		alignItems: "center",
		gap: 12
	},
	versionTitle: {
		color: NAVY,
		fontWeight: 900,
		display: "flex",
		alignItems: "center",
		gap: 8
	},
	status: {
		padding: "3px 7px",
		borderRadius: 20,
		background: "#F1F5F9",
		color: "#475569",
		fontSize: 9,
		textTransform: "uppercase"
	},
	active: {
		background: "#E7F8EF",
		color: "#008645"
	},
	code: {
		display: "block",
		color: "#64748B",
		fontSize: 10,
		marginTop: 3
	},
	actions: {
		display: "flex",
		justifyContent: "flex-end",
		gap: 7,
		flexWrap: "wrap"
	},
	predictGrid: {
		display: "grid",
		gridTemplateColumns: "repeat(4,minmax(0,1fr))",
		gap: 12,
		alignItems: "end"
	},
	resultGrid: {
		display: "grid",
		gridTemplateColumns: "repeat(5,minmax(0,1fr))",
		gap: 10,
		marginTop: 15,
		paddingTop: 15,
		borderTop: "1px solid #DCE7F4"
	},
	probabilities: {
		display: "flex",
		gap: 10,
		flexWrap: "wrap",
		color: "#334155",
		fontSize: 11
	}
};
export { OutageMLTraining as default };
