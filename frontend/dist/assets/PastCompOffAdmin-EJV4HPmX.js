import { En as composeClasses, Fn as clsx, Jn as __toESM, Jt as Paper, Kt as ButtonBase, M as CalendarPlus, Nn as generateUtilityClasses, Nt as Chip, Pn as generateUtilityClass, St as Box, Un as require_react, Vt as Alert, Wt as CircularProgress, X as TextField, Yt as useSlot, Z as Stack, _n as useDefaultProps, bn as capitalize_default, g as RefreshCw, gn as createSvgIcon, n as AppShell, ut as FormControlLabel, vn as memoTheme, w as FileSpreadsheet, xn as styled, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Autocomplete } from "./Autocomplete-C4iiUB99.js";
import { t as Grid } from "./Grid-BMhnBgjb.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { t as Switch } from "./Switch-5KtoXvbI.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as Upload } from "./upload-BQ0L8iRZ.js";
import { t as GlassCard } from "./GlassCard-B5KdjJDE.js";
import { t as crewApi } from "./crewApi-CDKO4ERT.js";
// node_modules/@mui/material/internal/svg-icons/ArrowDownward.mjs
var import_jsx_runtime = require_jsx_runtime();
var ArrowDownward_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z" }), "ArrowDownward");
// node_modules/@mui/material/TableSortLabel/tableSortLabelClasses.mjs
function getTableSortLabelUtilityClass(slot) {
	return generateUtilityClass("MuiTableSortLabel", slot);
}
var tableSortLabelClasses = generateUtilityClasses("MuiTableSortLabel", [
	"root",
	"active",
	"icon",
	"directionDesc",
	"directionAsc"
]);
// node_modules/@mui/material/TableSortLabel/TableSortLabel.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var useUtilityClasses = (ownerState) => {
	const { classes, direction, active } = ownerState;
	const slots = {
		root: [
			"root",
			active && "active",
			`direction${capitalize_default(direction)}`
		],
		icon: ["icon"]
	};
	return composeClasses(slots, getTableSortLabelUtilityClass, classes);
};
var TableSortLabelRoot = styled(ButtonBase, {
	name: "MuiTableSortLabel",
	slot: "Root",
	overridesResolver: (props, styles) => {
		const { ownerState } = props;
		return [styles.root, ownerState.active && styles.active];
	}
})(memoTheme(({ theme }) => ({
	cursor: "pointer",
	display: "inline-flex",
	justifyContent: "flex-start",
	flexDirection: "inherit",
	alignItems: "center",
	"&:focus": { color: (theme.vars || theme).palette.text.secondary },
	"&:hover": {
		color: (theme.vars || theme).palette.text.secondary,
		[`& .${tableSortLabelClasses.icon}`]: { opacity: .5 }
	},
	[`&.${tableSortLabelClasses.active}`]: {
		color: (theme.vars || theme).palette.text.primary,
		[`& .${tableSortLabelClasses.icon}`]: {
			opacity: 1,
			color: (theme.vars || theme).palette.text.secondary
		}
	}
})));
var TableSortLabelIcon = styled("span", {
	name: "MuiTableSortLabel",
	slot: "Icon"
})(memoTheme(({ theme }) => ({
	fontSize: 18,
	marginRight: 4,
	marginLeft: 4,
	opacity: 0,
	transition: theme.transitions.create(["opacity", "transform"], { duration: theme.transitions.duration.shorter }),
	userSelect: "none",
	variants: [{
		props: { direction: "desc" },
		style: { transform: "rotate(0deg)" }
	}, {
		props: { direction: "asc" },
		style: { transform: "rotate(180deg)" }
	}]
})));
/**
* A button based label for placing inside `TableCell` for column sorting.
*/
var TableSortLabel = /*#__PURE__*/ import_react.forwardRef(function TableSortLabel(inProps, ref) {
	const props = useDefaultProps({
		props: inProps,
		name: "MuiTableSortLabel"
	});
	const { active = false, children, className, direction = "asc", hideSortIcon = false, IconComponent = ArrowDownward_default, slots = {}, slotProps = {}, ...other } = props;
	const ownerState = {
		...props,
		active,
		direction,
		hideSortIcon,
		IconComponent
	};
	const classes = useUtilityClasses(ownerState);
	const externalForwardedProps = {
		slots,
		slotProps
	};
	const [RootSlot, rootProps] = useSlot("root", {
		elementType: TableSortLabelRoot,
		externalForwardedProps,
		ownerState,
		className: clsx(classes.root, className),
		ref,
		additionalProps: { internalNativeButton: false }
	});
	const [IconSlot, iconProps] = useSlot("icon", {
		elementType: TableSortLabelIcon,
		externalForwardedProps,
		ownerState,
		className: classes.icon
	});
	return /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(RootSlot, {
		disableRipple: true,
		component: "span",
		...rootProps,
		...other,
		children: [children, hideSortIcon && !active ? null : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(IconSlot, {
			as: IconComponent,
			...iconProps
		})]
	});
});
// src/pages/PastCompOffAdmin.jsx
var localDate = (value) => {
	return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`;
};
var yesterday = () => {
	const value = /* @__PURE__ */ new Date();
	value.setDate(value.getDate() - 1);
	return localDate(value);
};
function PastCompOffAdmin({ embedded = false } = {}) {
	const fileRef = (0, import_react.useRef)(null);
	const [employees, setEmployees] = (0, import_react.useState)([]);
	const [groups, setGroups] = (0, import_react.useState)([]);
	const [history, setHistory] = (0, import_react.useState)([]);
	const [selected, setSelected] = (0, import_react.useState)([]);
	const [earnedDate, setEarnedDate] = (0, import_react.useState)("");
	const [reason, setReason] = (0, import_react.useState)("Duty performed on holiday while roster was not published");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [importing, setImporting] = (0, import_react.useState)(false);
	const [syncingHolidays, setSyncingHolidays] = (0, import_react.useState)(false);
	const syncHolidays = async () => {
		setSyncingHolidays(true);
		try {
			const result = await crewApi.syncHolidayCompOffs();
			setMessage({
				severity: "success",
				text: result.message || "Holiday C-OFF sync completed."
			});
			setHistoryScope("all");
			setHistory(await crewApi.manualCompOffs("all"));
		} catch (error) {
			setMessage({
				severity: "error",
				text: error.response?.data?.detail || error.message || "Holiday C-OFF sync failed."
			});
		} finally {
			setSyncingHolidays(false);
		}
	};
	const [message, setMessage] = (0, import_react.useState)(null);
	const [importResult, setImportResult] = (0, import_react.useState)(null);
	const [historyScope, setHistoryScope] = (0, import_react.useState)("all");
	const [historySearch, setHistorySearch] = (0, import_react.useState)("");
	const [historyGroup, setHistoryGroup] = (0, import_react.useState)("all");
	const [historyStatus, setHistoryStatus] = (0, import_react.useState)("all");
	const [historyFrom, setHistoryFrom] = (0, import_react.useState)("");
	const [historyTo, setHistoryTo] = (0, import_react.useState)("");
	const [sortBy, setSortBy] = (0, import_react.useState)("earnedDate");
	const [sortDirection, setSortDirection] = (0, import_react.useState)("desc");
	const load = async (scope = historyScope) => {
		setLoading(true);
		try {
			const [people, groupData, credits] = await Promise.all([
				crewApi.employees(),
				crewApi.groups(),
				crewApi.manualCompOffs(scope)
			]);
			setEmployees(people || []);
			setGroups(groupData || []);
			setHistory(credits || []);
		} catch (error) {
			setMessage({
				severity: "error",
				text: error.response?.data?.detail || "Unable to load past C-OFF administration."
			});
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const employeeById = (0, import_react.useMemo)(() => new Map(employees.map((item) => [String(item.employeeId || item.userId || "").trim(), item])), [employees]);
	const shiftEmployees = (0, import_react.useMemo)(() => {
		const values = /* @__PURE__ */ new Map();
		groups.filter((group) => group.isActive !== false).forEach((group) => {
			[group.shiftInCharge, ...group.members || []].filter(Boolean).forEach((person) => {
				const employeeId = String(person.employeeId || person.userId || person.id || "").trim();
				if (employeeId) values.set(employeeId, {
					...employeeById.get(employeeId) || person,
					employeeId,
					groupName: group.groupName
				});
			});
		});
		return [...values.values()].sort((a, b) => String(a.name || a.employeeId).localeCompare(String(b.name || b.employeeId)));
	}, [employeeById, groups]);
	const historyGroups = (0, import_react.useMemo)(() => [...new Set(history.map((item) => item.groupName).filter(Boolean))].sort(), [history]);
	const visibleHistory = (0, import_react.useMemo)(() => {
		const search = historySearch.trim().toLowerCase();
		const valueFor = (item, key) => {
			if (key === "employee") return `${item.employeeName || ""} ${item.employeeId || ""}`.toLowerCase();
			return String(item[key] || "").toLowerCase();
		};
		return history.filter((item) => !search || `${item.employeeName || ""} ${item.employeeId || ""} ${item.reason || ""}`.toLowerCase().includes(search)).filter((item) => historyGroup === "all" || item.groupName === historyGroup).filter((item) => historyStatus === "all" || (item.status || "Available") === historyStatus).filter((item) => !historyFrom || String(item.earnedDate || "") >= historyFrom).filter((item) => !historyTo || String(item.earnedDate || "") <= historyTo).sort((left, right) => {
			const first = valueFor(left, sortBy);
			const second = valueFor(right, sortBy);
			const result = first.localeCompare(second, void 0, {
				numeric: true,
				sensitivity: "base"
			});
			return sortDirection === "asc" ? result : -result;
		});
	}, [
		history,
		historyFrom,
		historyGroup,
		historySearch,
		historyStatus,
		historyTo,
		sortBy,
		sortDirection
	]);
	const changeSort = (field) => {
		if (sortBy === field) setSortDirection((current) => current === "asc" ? "desc" : "asc");
		else {
			setSortBy(field);
			setSortDirection("asc");
		}
	};
	const sortableHeading = (label, field) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableSortLabel, {
		active: sortBy === field,
		direction: sortBy === field ? sortDirection : "asc",
		onClick: () => changeSort(field),
		children: label
	});
	const expiryDate = earnedDate ? `${Number(earnedDate.slice(0, 4)) + 1}-03-31` : "";
	const save = async () => {
		if (!selected.length || !earnedDate || !reason.trim()) {
			setMessage({
				severity: "warning",
				text: "Select shift employee(s), a past earned date and the reason."
			});
			return;
		}
		setSaving(true);
		try {
			const result = await crewApi.addManualCompOff({
				employeeIds: selected.map((item) => item.employeeId),
				earnedDate,
				reason: reason.trim()
			});
			setMessage({
				severity: "success",
				text: result.message
			});
			setSelected([]);
			setHistory(await crewApi.manualCompOffs(historyScope));
		} catch (error) {
			setMessage({
				severity: "error",
				text: error.response?.data?.detail || error.message || "C-OFF credit could not be added."
			});
		} finally {
			setSaving(false);
		}
	};
	const downloadTemplate = async () => {
		try {
			const response = await crewApi.manualCompOffTemplate();
			const link = document.createElement("a");
			link.href = URL.createObjectURL(response.data);
			link.download = "Past_C-OFF_Import_Template.xlsx";
			document.body.appendChild(link);
			link.click();
			link.remove();
			URL.revokeObjectURL(link.href);
		} catch (error) {
			setMessage({
				severity: "error",
				text: error.response?.data?.detail || "Excel template could not be downloaded."
			});
		}
	};
	const importExcel = async (event) => {
		const file = event.target.files?.[0];
		event.target.value = "";
		if (!file) return;
		setImporting(true);
		setImportResult(null);
		try {
			const result = await crewApi.importManualCompOff(file);
			setImportResult(result);
			setMessage({
				severity: result.errors?.length ? "warning" : "success",
				text: result.message
			});
			setHistory(await crewApi.manualCompOffs(historyScope));
		} catch (error) {
			setMessage({
				severity: "error",
				text: error.response?.data?.detail || error.message || "Excel import failed."
			});
		} finally {
			setImporting(false);
		}
	};
	const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
			direction: {
				xs: "column",
				md: "row"
			},
			justifyContent: "space-between",
			alignItems: { md: "center" },
			gap: 2,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 12,
						fontWeight: 900,
						color: "#17876D",
						letterSpacing: ".12em",
						textTransform: "uppercase"
					},
					children: "Admin Module"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					variant: "h4",
					sx: {
						fontWeight: 900,
						color: "#0F172A",
						letterSpacing: "-.035em",
						mt: .5
					},
					children: "Past C-OFF Administration"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						color: "#64748B",
						mt: .5
					},
					children: "Credit old holiday duties to active shift-group employees. Only dates before today are accepted."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1,
				flexWrap: "wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: syncHolidays,
					disabled: syncingHolidays || loading,
					startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarPlus, { size: 17 }),
					variant: "contained",
					sx: {
						borderRadius: 3,
						textTransform: "none",
						fontWeight: 900,
						background: "#03624C",
						"&:hover": { background: "#024E3C" }
					},
					children: syncingHolidays ? "Syncing..." : "Sync Holiday C-OFFs"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => load(historyScope),
					disabled: loading,
					startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 17 }),
					variant: "outlined",
					sx: {
						borderRadius: 3,
						textTransform: "none",
						fontWeight: 900
					},
					children: "Refresh"
				})]
			})]
		}),
		message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
			severity: message.severity,
			onClose: () => setMessage(null),
			children: message.text
		}),
		loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: {
				minHeight: 420,
				display: "grid",
				placeItems: "center"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { sx: { color: "#03624C" } })
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				hover: false,
				padding: 0,
				sx: { overflow: "hidden" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						p: 2.5,
						borderBottom: "1px solid #E2E8F0",
						background: "#FFFDF5"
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
							spacing: 1,
							alignItems: "center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarPlus, {
								size: 20,
								color: "#B45309"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontWeight: 900,
									fontSize: 18
								},
								children: "Single / common-date credit"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#64748B",
								fontSize: 13,
								mt: .5
							},
							children: "Use this when one or more employees earned C-OFF on the same past date."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							label: "Administrator only",
							size: "small",
							sx: {
								color: "#92400E",
								background: "#FEF3C7",
								fontWeight: 900
							}
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: { p: 2.5 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
						container: true,
						spacing: 2,
						alignItems: "flex-start",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
								item: true,
								xs: 12,
								lg: 5,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
									multiple: true,
									disableCloseOnSelect: true,
									options: shiftEmployees,
									value: selected,
									onChange: (_, value) => setSelected(value),
									getOptionLabel: (option) => `${option.name || option.employeeId} (${option.employeeId}) · ${option.groupName}`,
									isOptionEqualToValue: (option, value) => option.employeeId === value.employeeId,
									renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										...params,
										label: "Shift employee(s)",
										placeholder: "Select one or more persons"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									onClick: () => setSelected(shiftEmployees),
									disabled: !shiftEmployees.length || selected.length === shiftEmployees.length,
									sx: {
										mt: .5,
										textTransform: "none",
										fontWeight: 850
									},
									children: "Select all active shift employees"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								sm: 5,
								lg: 2,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									fullWidth: true,
									type: "date",
									label: "Earned date",
									value: earnedDate,
									onChange: (event) => setEarnedDate(event.target.value),
									InputLabelProps: { shrink: true },
									inputProps: { max: yesterday() },
									helperText: expiryDate ? `Expires ${expiryDate}` : "Past date only"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								sm: 7,
								lg: 3,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									fullWidth: true,
									label: "Reason / holiday",
									value: reason,
									onChange: (event) => setReason(event.target.value),
									inputProps: { maxLength: 300 },
									helperText: "Stored in the C-OFF audit record"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								lg: 2,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									fullWidth: true,
									variant: "contained",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarPlus, { size: 17 }),
									onClick: save,
									disabled: saving || !selected.length || !earnedDate || !reason.trim(),
									sx: {
										minHeight: 56,
										borderRadius: 2.5,
										textTransform: "none",
										fontWeight: 900,
										background: "#B45309",
										"&:hover": { background: "#92400E" }
									},
									children: saving ? "Adding…" : `Add C-OFF (${selected.length})`
								})
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				hover: false,
				padding: 2.5,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						md: "row"
					},
					justifyContent: "space-between",
					alignItems: { md: "center" },
					gap: 2,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
							size: 20,
							color: "#03624C"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontWeight: 900,
								fontSize: 18
							},
							children: "Excel bulk credit"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							color: "#64748B",
							fontSize: 13,
							mt: .5
						},
						children: "Columns: Employee No, Earned Date, Reason / Holiday. One employee-date credit per row."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outlined",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }),
								onClick: downloadTemplate,
								sx: {
									textTransform: "none",
									fontWeight: 900
								},
								children: "Download template"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileRef,
								hidden: true,
								type: "file",
								accept: ".xlsx,.xlsm",
								onChange: importExcel
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 16 }),
								onClick: () => fileRef.current?.click(),
								disabled: importing,
								sx: {
									textTransform: "none",
									fontWeight: 900,
									background: "#03624C"
								},
								children: importing ? "Importing…" : "Upload Excel"
							})
						]
					})]
				}), importResult && (importResult.skipped?.length > 0 || importResult.errors?.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					variant: "outlined",
					sx: {
						mt: 2,
						p: 1.5,
						borderRadius: 2,
						maxHeight: 220,
						overflow: "auto"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontWeight: 900,
							mb: .75
						},
						children: "Rows requiring review"
					}), [...importResult.errors || [], ...importResult.skipped || []].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							fontSize: 12.5,
							color: "#9A3412"
						},
						children: [
							"Row ",
							item.row,
							": ",
							item.employeeId ? `${item.employeeId} — ` : "",
							item.reason
						]
					}, `${item.row}-${index}`))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				hover: false,
				padding: 0,
				sx: { overflow: "hidden" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						px: 2.5,
						py: 2,
						borderBottom: "1px solid #E2E8F0"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								md: "row"
							},
							justifyContent: "space-between",
							alignItems: { md: "center" },
							gap: 1,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontWeight: 900,
									fontSize: 18
								},
								children: historyScope === "all" ? "All C-OFF history" : "Manual credit history"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#64748B",
									fontSize: 12.5
								},
								children: historyScope === "all" ? "Every roster, replacement and administrator-generated C-OFF credit." : "Administrator-entered credits only."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
								control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									checked: historyScope === "all",
									color: "success",
									onChange: async (event) => {
										const scope = event.target.checked ? "all" : "manual";
										setHistoryScope(scope);
										setLoading(true);
										try {
											setHistory(await crewApi.manualCompOffs(scope));
										} catch (error) {
											setMessage({
												severity: "error",
												text: error.response?.data?.detail || "C-OFF history could not be loaded."
											});
										} finally {
											setLoading(false);
										}
									}
								}),
								label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: { fontWeight: 900 },
									children: "Show all generated C-OFF"
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
							container: true,
							spacing: 1.25,
							mt: 1,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
									item: true,
									xs: 12,
									md: 4,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										fullWidth: true,
										size: "small",
										label: "Employee / number / reason",
										value: historySearch,
										onChange: (event) => setHistorySearch(event.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
									item: true,
									xs: 6,
									md: 2,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
										select: true,
										fullWidth: true,
										size: "small",
										label: "Group",
										value: historyGroup,
										onChange: (event) => setHistoryGroup(event.target.value),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "all",
											children: "All groups"
										}), historyGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: group,
											children: group
										}, group))]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
									item: true,
									xs: 6,
									md: 2,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
										select: true,
										fullWidth: true,
										size: "small",
										label: "Status",
										value: historyStatus,
										onChange: (event) => setHistoryStatus(event.target.value),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "all",
											children: "All statuses"
										}), [
											"Available",
											"Reserved",
											"Used",
											"Expired"
										].map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: status,
											children: status
										}, status))]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
									item: true,
									xs: 6,
									md: 2,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										fullWidth: true,
										size: "small",
										type: "date",
										label: "Earned from",
										value: historyFrom,
										onChange: (event) => setHistoryFrom(event.target.value),
										InputLabelProps: { shrink: true }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
									item: true,
									xs: 6,
									md: 2,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										fullWidth: true,
										size: "small",
										type: "date",
										label: "Earned to",
										value: historyTo,
										onChange: (event) => setHistoryTo(event.target.value),
										InputLabelProps: { shrink: true }
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								color: "#64748B",
								fontSize: 11.5,
								mt: 1
							},
							children: [
								visibleHistory.length,
								" of ",
								history.length,
								" credit(s) shown"
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						overflowX: "auto",
						maxHeight: 520
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						size: "small",
						stickyHeader: true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							sx: { background: "#F8FAFC" },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: sortableHeading("Employee", "employee")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: sortableHeading("Group", "groupName")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: sortableHeading("Earned date", "earnedDate")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: sortableHeading("Expiry", "expiryDate")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: sortableHeading("Status", "status")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: sortableHeading("Source", "source")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: sortableHeading("Reason", "reason")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: sortableHeading("Entered by", "createdByName")
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [visibleHistory.map((credit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							hover: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12.5,
										fontWeight: 900
									},
									children: credit.employeeName || credit.employeeId
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										color: "#64748B",
										fontSize: 10.5
									},
									children: credit.employeeId
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: credit.groupName || "-" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: credit.earnedDate || "-" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: credit.expiryDate || "-" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: credit.status || "Available",
									color: credit.status === "Available" ? "success" : "default",
									sx: { fontWeight: 850 }
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									variant: "outlined",
									label: credit.source || "System"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { minWidth: 240 },
									children: credit.reason || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: credit.createdByName || (credit.source === "ManualAdmin" ? "Administrator" : "System") })
							]
						}, credit.id)), !visibleHistory.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							colSpan: 8,
							align: "center",
							sx: {
								py: 3,
								color: "#64748B"
							},
							children: "No C-OFF credits match the selected filters."
						}) })] })]
					})
				})]
			})
		] })
	] });
	if (embedded) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
		spacing: 2.5,
		children: content
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: content });
}
export { PastCompOffAdmin as default };
