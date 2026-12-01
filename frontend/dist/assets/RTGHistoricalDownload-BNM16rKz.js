import { En as composeClasses, Fn as clsx, Gt as createSimplePaletteValueFilter, Jn as __toESM, Jt as Paper, Kt as ButtonBase, Nn as generateUtilityClasses, Nt as Chip, Pn as generateUtilityClass, St as Box, Un as require_react, Vt as Alert, Wt as CircularProgress, X as TextField, _n as useDefaultProps, _t as Checkbox, bn as capitalize_default, gn as createSvgIcon, jn as resolveProps, ut as FormControlLabel, vn as memoTheme, xn as styled, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Autocomplete } from "./Autocomplete-C4iiUB99.js";
import { t as Switch } from "./Switch-5KtoXvbI.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as TableContainer } from "./TableContainer-CGXtb2DT.js";
import { t as getValidReactChildren } from "./getValidReactChildren-CR9TUavm.js";
import { t as API } from "./api-vfkz3Qb2.js";
// node_modules/@mui/material/ToggleButton/toggleButtonClasses.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function getToggleButtonUtilityClass(slot) {
	return generateUtilityClass("MuiToggleButton", slot);
}
var toggleButtonClasses = generateUtilityClasses("MuiToggleButton", [
	"root",
	"disabled",
	"selected",
	"standard",
	"primary",
	"secondary",
	"sizeSmall",
	"sizeMedium",
	"sizeLarge",
	"fullWidth"
]);
// node_modules/@mui/material/ToggleButtonGroup/ToggleButtonGroupContext.mjs
/**
* @ignore - internal component.
*/
var ToggleButtonGroupContext = /*#__PURE__*/ import_react.createContext({});
// node_modules/@mui/material/ToggleButtonGroup/ToggleButtonGroupButtonContext.mjs
/**
* @ignore - internal component.
*/
var ToggleButtonGroupButtonContext = /*#__PURE__*/ import_react.createContext(void 0);
// node_modules/@mui/material/ToggleButtonGroup/isValueSelected.mjs
function isValueSelected(value, candidate) {
	if (candidate === void 0 || value === void 0) return false;
	if (Array.isArray(candidate)) return candidate.includes(value);
	return value === candidate;
}
// node_modules/@mui/material/ToggleButton/ToggleButton.mjs
var import_jsx_runtime = require_jsx_runtime();
var useUtilityClasses$1 = (ownerState) => {
	const { classes, fullWidth, selected, disabled, size, color } = ownerState;
	const slots = { root: [
		"root",
		selected && "selected",
		disabled && "disabled",
		fullWidth && "fullWidth",
		`size${capitalize_default(size)}`,
		color
	] };
	return composeClasses(slots, getToggleButtonUtilityClass, classes);
};
var ToggleButtonRoot = styled(ButtonBase, {
	name: "MuiToggleButton",
	slot: "Root",
	overridesResolver: (props, styles) => {
		const { ownerState } = props;
		return [styles.root, styles[`size${capitalize_default(ownerState.size)}`]];
	}
})(memoTheme(({ theme }) => ({
	...theme.typography.button,
	borderRadius: (theme.vars || theme).shape.borderRadius,
	padding: 11,
	border: `1px solid ${(theme.vars || theme).palette.divider}`,
	color: (theme.vars || theme).palette.action.active,
	[`&.${toggleButtonClasses.disabled}`]: {
		color: (theme.vars || theme).palette.action.disabled,
		border: `1px solid ${(theme.vars || theme).palette.action.disabledBackground}`
	},
	"&:hover": {
		textDecoration: "none",
		backgroundColor: theme.alpha((theme.vars || theme).palette.text.primary, (theme.vars || theme).palette.action.hoverOpacity),
		"@media (hover: none)": { backgroundColor: "transparent" }
	},
	variants: [
		{
			props: { color: "standard" },
			style: { [`&.${toggleButtonClasses.selected}`]: {
				color: (theme.vars || theme).palette.text.primary,
				backgroundColor: theme.alpha((theme.vars || theme).palette.text.primary, (theme.vars || theme).palette.action.selectedOpacity),
				"&:hover": {
					backgroundColor: theme.alpha((theme.vars || theme).palette.text.primary, `${(theme.vars || theme).palette.action.selectedOpacity} + ${(theme.vars || theme).palette.action.hoverOpacity}`),
					"@media (hover: none)": { backgroundColor: theme.alpha((theme.vars || theme).palette.text.primary, (theme.vars || theme).palette.action.selectedOpacity) }
				}
			} }
		},
		...Object.entries(theme.palette).filter(createSimplePaletteValueFilter()).map(([color]) => ({
			props: { color },
			style: { [`&.${toggleButtonClasses.selected}`]: {
				color: (theme.vars || theme).palette[color].main,
				backgroundColor: theme.alpha((theme.vars || theme).palette[color].main, (theme.vars || theme).palette.action.selectedOpacity),
				"&:hover": {
					backgroundColor: theme.alpha((theme.vars || theme).palette[color].main, `${(theme.vars || theme).palette.action.selectedOpacity} + ${(theme.vars || theme).palette.action.hoverOpacity}`),
					"@media (hover: none)": { backgroundColor: theme.alpha((theme.vars || theme).palette[color].main, (theme.vars || theme).palette.action.selectedOpacity) }
				}
			} }
		})),
		{
			props: { fullWidth: true },
			style: { width: "100%" }
		},
		{
			props: { size: "small" },
			style: {
				padding: 7,
				fontSize: theme.typography.pxToRem(13)
			}
		},
		{
			props: { size: "large" },
			style: {
				padding: 15,
				fontSize: theme.typography.pxToRem(15)
			}
		}
	]
})));
var ToggleButton = /*#__PURE__*/ import_react.forwardRef(function ToggleButton(inProps, ref) {
	const { value: contextValue, ...contextProps } = import_react.useContext(ToggleButtonGroupContext);
	const toggleButtonGroupButtonContextPositionClassName = import_react.useContext(ToggleButtonGroupButtonContext);
	const resolvedProps = resolveProps({
		...contextProps,
		selected: isValueSelected(inProps.value, contextValue)
	}, inProps);
	const props = useDefaultProps({
		props: resolvedProps,
		name: "MuiToggleButton"
	});
	const { children, className, color = "standard", disabled = false, disableFocusRipple = false, fullWidth = false, onChange, onClick, selected, size = "medium", value, ...other } = props;
	const ownerState = {
		...props,
		color,
		disabled,
		disableFocusRipple,
		fullWidth,
		size
	};
	const classes = useUtilityClasses$1(ownerState);
	const handleChange = (event) => {
		if (onClick) {
			onClick(event, value);
			if (event.defaultPrevented) return;
		}
		if (onChange) onChange(event, value);
	};
	const positionClassName = toggleButtonGroupButtonContextPositionClassName || "";
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ToggleButtonRoot, {
		className: clsx(contextProps.className, classes.root, className, positionClassName),
		internalNativeButton: true,
		disabled,
		focusRipple: !disableFocusRipple,
		ref,
		onClick: handleChange,
		onChange,
		value,
		ownerState,
		"aria-pressed": selected,
		...other,
		children
	});
});
// node_modules/@mui/material/ToggleButtonGroup/toggleButtonGroupClasses.mjs
function getToggleButtonGroupUtilityClass(slot) {
	return generateUtilityClass("MuiToggleButtonGroup", slot);
}
var toggleButtonGroupClasses = generateUtilityClasses("MuiToggleButtonGroup", [
	"root",
	"selected",
	"horizontal",
	"vertical",
	"disabled",
	"grouped",
	"fullWidth",
	"firstButton",
	"lastButton",
	"middleButton"
]);
// node_modules/@mui/material/ToggleButtonGroup/ToggleButtonGroup.mjs
var useUtilityClasses = (ownerState) => {
	const { classes, orientation, fullWidth, disabled } = ownerState;
	return composeClasses({
		root: [
			"root",
			orientation,
			fullWidth && "fullWidth"
		],
		grouped: ["grouped", disabled && "disabled"],
		firstButton: ["firstButton"],
		lastButton: ["lastButton"],
		middleButton: ["middleButton"]
	}, getToggleButtonGroupUtilityClass, classes);
};
var ToggleButtonGroupRoot = styled("div", {
	name: "MuiToggleButtonGroup",
	slot: "Root",
	overridesResolver: (props, styles) => {
		const { ownerState } = props;
		return [
			{ [`& .${toggleButtonGroupClasses.grouped}`]: styles.grouped },
			{ [`& .${toggleButtonGroupClasses.firstButton}`]: styles.firstButton },
			{ [`& .${toggleButtonGroupClasses.lastButton}`]: styles.lastButton },
			{ [`& .${toggleButtonGroupClasses.middleButton}`]: styles.middleButton },
			styles.root,
			ownerState.orientation === "vertical" && styles.vertical,
			ownerState.fullWidth && styles.fullWidth
		];
	}
})(memoTheme(({ theme }) => ({
	display: "inline-flex",
	borderRadius: (theme.vars || theme).shape.borderRadius,
	variants: [
		{
			props: { orientation: "vertical" },
			style: {
				flexDirection: "column",
				[`& .${toggleButtonGroupClasses.grouped}`]: { [`&.${toggleButtonGroupClasses.selected} + .${toggleButtonGroupClasses.grouped}.${toggleButtonGroupClasses.selected}`]: {
					borderTop: 0,
					marginTop: 0
				} },
				[`& .${toggleButtonGroupClasses.firstButton},& .${toggleButtonGroupClasses.middleButton}`]: {
					borderBottomLeftRadius: 0,
					borderBottomRightRadius: 0
				},
				[`& .${toggleButtonGroupClasses.lastButton},& .${toggleButtonGroupClasses.middleButton}`]: {
					marginTop: -1,
					borderTop: "1px solid transparent",
					borderTopLeftRadius: 0,
					borderTopRightRadius: 0
				},
				[`& .${toggleButtonGroupClasses.lastButton}.${toggleButtonClasses.disabled},& .${toggleButtonGroupClasses.middleButton}.${toggleButtonClasses.disabled}`]: { borderTop: "1px solid transparent" }
			}
		},
		{
			props: { fullWidth: true },
			style: { width: "100%" }
		},
		{
			props: { orientation: "horizontal" },
			style: {
				[`& .${toggleButtonGroupClasses.grouped}`]: { [`&.${toggleButtonGroupClasses.selected} + .${toggleButtonGroupClasses.grouped}.${toggleButtonGroupClasses.selected}`]: {
					borderLeft: 0,
					marginLeft: 0
				} },
				[`& .${toggleButtonGroupClasses.firstButton},& .${toggleButtonGroupClasses.middleButton}`]: {
					borderTopRightRadius: 0,
					borderBottomRightRadius: 0
				},
				[`& .${toggleButtonGroupClasses.lastButton},& .${toggleButtonGroupClasses.middleButton}`]: {
					marginLeft: -1,
					borderLeft: "1px solid transparent",
					borderTopLeftRadius: 0,
					borderBottomLeftRadius: 0
				},
				[`& .${toggleButtonGroupClasses.lastButton}.${toggleButtonClasses.disabled},& .${toggleButtonGroupClasses.middleButton}.${toggleButtonClasses.disabled}`]: { borderLeft: "1px solid transparent" }
			}
		}
	]
})));
var ToggleButtonGroup = /*#__PURE__*/ import_react.forwardRef(function ToggleButtonGroup(inProps, ref) {
	const props = useDefaultProps({
		props: inProps,
		name: "MuiToggleButtonGroup"
	});
	const { children, className, color = "standard", disabled = false, exclusive = false, fullWidth = false, onChange, orientation = "horizontal", size = "medium", value, ...other } = props;
	const ownerState = {
		...props,
		disabled,
		fullWidth,
		orientation,
		size
	};
	const classes = useUtilityClasses(ownerState);
	const handleChange = import_react.useCallback((event, buttonValue) => {
		if (!onChange) return;
		const index = value && value.indexOf(buttonValue);
		let newValue;
		if (value && index >= 0) {
			newValue = value.slice();
			newValue.splice(index, 1);
		} else newValue = value ? value.concat(buttonValue) : [buttonValue];
		onChange(event, newValue);
	}, [onChange, value]);
	const handleExclusiveChange = import_react.useCallback((event, buttonValue) => {
		if (!onChange) return;
		onChange(event, value === buttonValue ? null : buttonValue);
	}, [onChange, value]);
	const context = import_react.useMemo(() => ({
		className: classes.grouped,
		onChange: exclusive ? handleExclusiveChange : handleChange,
		value,
		size,
		fullWidth,
		color,
		disabled
	}), [
		classes.grouped,
		exclusive,
		handleExclusiveChange,
		handleChange,
		value,
		size,
		fullWidth,
		color,
		disabled
	]);
	const validChildren = getValidReactChildren(children);
	const childrenCount = validChildren.length;
	const getButtonPositionClassName = (index) => {
		const isFirstButton = index === 0;
		const isLastButton = index === childrenCount - 1;
		if (isFirstButton && isLastButton) return "";
		if (isFirstButton) return classes.firstButton;
		if (isLastButton) return classes.lastButton;
		return classes.middleButton;
	};
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ToggleButtonGroupRoot, {
		role: "group",
		className: clsx(classes.root, className),
		ref,
		ownerState,
		...other,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ToggleButtonGroupContext.Provider, {
			value: context,
			children: validChildren.map((child, index) => {
				return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ToggleButtonGroupButtonContext.Provider, {
					value: getButtonPositionClassName(index),
					children: child
				}, index);
			})
		})
	});
});
// node_modules/@mui/icons-material/DownloadRounded.mjs
var DownloadRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M16.59 9H15V4c0-.55-.45-1-1-1h-4c-.55 0-1 .45-1 1v5H7.41c-.89 0-1.34 1.08-.71 1.71l4.59 4.59c.39.39 1.02.39 1.41 0l4.59-4.59c.63-.63.19-1.71-.7-1.71M5 19c0 .55.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1H6c-.55 0-1 .45-1 1" }), "DownloadRounded");
// node_modules/@mui/icons-material/PreviewRounded.mjs
var PreviewRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.89-2-2-2m0 16H5V7h14zm-5.5-6c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5.67-1.5 1.5-1.5 1.5.67 1.5 1.5M12 9c-2.73 0-5.06 1.66-6 4 .94 2.34 3.27 4 6 4s5.06-1.66 6-4c-.94-2.34-3.27-4-6-4m0 6.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5" }), "PreviewRounded");
// node_modules/@mui/icons-material/TableChartRounded.mjs
var TableChartRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M10 10.02h5V21h-5zM17 21h3c1.1 0 2-.9 2-2v-9h-5zm3-18H5c-1.1 0-2 .9-2 2v3h19V5c0-1.1-.9-2-2-2M3 19c0 1.1.9 2 2 2h3V10H3z" }), "TableChartRounded");
// src/components/rtg/RTGHistoricalDownload.jsx
var isoDate = (date) => date.toISOString().slice(0, 10);
var yesterday = () => {
	const date = /* @__PURE__ */ new Date();
	date.setDate(date.getDate() - 1);
	return isoDate(date);
};
var METRICS = [
	{
		value: "schedule",
		label: "Schedule"
	},
	{
		value: "dc",
		label: "DC"
	},
	{
		value: "cap_on_bar",
		label: "Capacity on Bar"
	},
	{
		value: "actual_gen",
		label: "Actual"
	}
];
function RTGHistoricalDownload() {
	const [fromDate, setFromDate] = (0, import_react.useState)(yesterday());
	const [toDate, setToDate] = (0, import_react.useState)(yesterday());
	const [metrics, setMetrics] = (0, import_react.useState)(METRICS.map((item) => item.value));
	const [states, setStates] = (0, import_react.useState)([]);
	const [selections, setSelections] = (0, import_react.useState)(["ISGS", "IPP"]);
	const [plantWise, setPlantWise] = (0, import_react.useState)(false);
	const [interval, setInterval] = (0, import_react.useState)(15);
	const [matrix, setMatrix] = (0, import_react.useState)({
		columns: [],
		rows: []
	});
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [downloading, setDownloading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const entityOptions = (0, import_react.useMemo)(() => [
		...states.map((state) => ({
			value: `STATE:${state}`,
			label: state,
			group: "State / State IPP"
		})),
		{
			value: "ISGS",
			label: "ISGS",
			group: "Central / Regional"
		},
		{
			value: "IPP",
			label: "IPP",
			group: "Central / Regional"
		}
	], [states]);
	(0, import_react.useEffect)(() => {
		API.getRTGHistoricalOptions().then((response) => {
			if (response?.success) setStates(response.states || []);
		}).catch(() => setError("Historical filter options could not be loaded."));
	}, []);
	const params = {
		start_date: fromDate,
		end_date: toDate,
		metrics,
		selections,
		plant_wise: plantWise,
		interval_minutes: interval
	};
	const preview = async () => {
		if (!metrics.length || !selections.length) {
			setError("Select at least one data field and one State/ISGS/IPP option.");
			return;
		}
		setLoading(true);
		setError("");
		try {
			const response = await API.getRTGHistoricalMatrix(params);
			if (!response?.success) throw new Error(response?.message || "Historical data could not be loaded.");
			setMatrix({
				columns: response.columns || [],
				rows: response.rows || []
			});
		} catch (requestError) {
			setError(requestError?.response?.data?.message || requestError.message || "Historical data could not be loaded.");
		} finally {
			setLoading(false);
		}
	};
	const download = async () => {
		if (!metrics.length || !selections.length) {
			setError("Select at least one data field and one State/ISGS/IPP option.");
			return;
		}
		setDownloading(true);
		setError("");
		try {
			const response = await API.downloadRTGHistoricalMatrix(params);
			const url = URL.createObjectURL(response.data);
			const link = document.createElement("a");
			link.href = url;
			link.download = `RTG_Historical_${fromDate}_to_${toDate}_${interval}min.xlsx`;
			document.body.appendChild(link);
			link.click();
			link.remove();
			URL.revokeObjectURL(url);
		} catch (requestError) {
			setError(requestError?.response?.data?.message || "Excel download could not be prepared.");
		} finally {
			setDownloading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		variant: "outlined",
		sx: {
			mb: 2.2,
			borderRadius: 3,
			overflow: "hidden",
			borderColor: "#C9DCF8"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					px: 2.2,
					py: 1.7,
					bgcolor: "#F3F8FF",
					borderBottom: "1px solid #D8E6FA",
					display: "flex",
					gap: 1.2,
					alignItems: "center"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableChartRounded_default, { sx: { color: "#0057B7" } }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontWeight: 900,
						color: "#08103A",
						fontSize: 17
					},
					children: "RTG Historical Data Download"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						color: "#52647D",
						fontSize: 12
					},
					children: "Build an entity-wise or plant-wise time matrix and export it to Excel."
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					p: 2,
					display: "grid",
					gridTemplateColumns: {
						xs: "1fr",
						md: "repeat(2, minmax(220px, 1fr))",
						xl: "170px 170px 1.6fr 1.8fr auto"
					},
					gap: 1.3,
					alignItems: "start"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						size: "small",
						type: "date",
						label: "From date",
						value: fromDate,
						onChange: (event) => setFromDate(event.target.value),
						InputLabelProps: { shrink: true }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						size: "small",
						type: "date",
						label: "To date",
						value: toDate,
						onChange: (event) => setToDate(event.target.value),
						InputLabelProps: { shrink: true }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
						multiple: true,
						size: "small",
						options: METRICS,
						disableCloseOnSelect: true,
						value: METRICS.filter((option) => metrics.includes(option.value)),
						onChange: (_, value) => setMetrics(value.map((item) => item.value)),
						getOptionLabel: (option) => option.label,
						renderOption: (props, option, { selected }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							...props,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								size: "small",
								checked: selected
							}), option.label]
						}),
						renderTags: (value, getTagProps) => value.map((option, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: option.label,
							...getTagProps({ index })
						})),
						renderInput: (inputParams) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							...inputParams,
							label: "Data fields",
							placeholder: "Schedule, DC, Capacity, Actual"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
						multiple: true,
						size: "small",
						options: entityOptions,
						disableCloseOnSelect: true,
						groupBy: (option) => option.group,
						value: entityOptions.filter((option) => selections.includes(option.value)),
						onChange: (_, value) => setSelections(value.map((item) => item.value)),
						getOptionLabel: (option) => option.label,
						renderOption: (props, option, { selected }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							...props,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								size: "small",
								checked: selected
							}), option.label]
						}),
						renderTags: (value, getTagProps) => value.map((option, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: option.label,
							...getTagProps({ index })
						})),
						renderInput: (inputParams) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							...inputParams,
							label: "State / ISGS / IPP",
							placeholder: "Select entities"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "flex",
							flexWrap: "wrap",
							gap: 1,
							alignItems: "center"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ToggleButtonGroup, {
							size: "small",
							exclusive: true,
							value: interval,
							onChange: (_, value) => value && setInterval(value),
							color: "primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleButton, {
								value: 5,
								children: "5 min"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleButton, {
								value: 15,
								children: "15 min"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
							control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								checked: plantWise,
								onChange: (event) => setPlantWise(event.target.checked)
							}),
							label: "Plant-wise",
							sx: {
								m: 0,
								whiteSpace: "nowrap"
							}
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					px: 2,
					pb: 1.7,
					display: "flex",
					gap: 1,
					flexWrap: "wrap"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outlined",
					startIcon: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewRounded_default, {}),
					disabled: loading,
					onClick: preview,
					children: "Preview matrix"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "contained",
					startIcon: downloading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
						size: 16,
						color: "inherit"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadRounded_default, {}),
					disabled: downloading,
					onClick: download,
					children: "Download Excel"
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "error",
				sx: {
					mx: 2,
					mb: 2
				},
				children: error
			}),
			matrix.rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
				sx: {
					maxHeight: 430,
					borderTop: "1px solid #D8E6FA"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					stickyHeader: true,
					size: "small",
					sx: { minWidth: Math.max(760, 180 + matrix.columns.length * 175) },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: {
								fontWeight: 900,
								bgcolor: "#08103A",
								color: "white"
							},
							children: "Date"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: {
								fontWeight: 900,
								bgcolor: "#08103A",
								color: "white"
							},
							children: "Time"
						}),
						matrix.columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: "right",
							sx: {
								fontWeight: 900,
								bgcolor: "#0057B7",
								color: "white",
								minWidth: 170
							},
							children: column.label
						}, column.key))
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: matrix.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						hover: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.date }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.time }),
							matrix.columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								children: row[column.key] ?? "-"
							}, column.key))
						]
					}, row.timestamp)) })]
				})
			}),
			!loading && matrix.columns.length > 0 && matrix.rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "info",
				sx: {
					mx: 2,
					mb: 2
				},
				children: "No RTG snapshots matched this selection."
			})
		]
	});
}
export { RTGHistoricalDownload as t };
