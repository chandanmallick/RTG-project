import { Bn as css, En as composeClasses, Fn as clsx, Gt as createSimplePaletteValueFilter, H as require_dayjs_min, Jn as __toESM, Jt as Paper, Kn as __exportAll, Nn as generateUtilityClasses, Nt as Chip, On as useRtl, Pn as generateUtilityClass, R as api, St as Box, Un as require_react, Ut as IconButton, Vn as keyframes, Vt as Alert, W as Navigate, Wt as CircularProgress, X as TextField, Z as Stack, _n as useDefaultProps, _t as Checkbox, bn as capitalize_default, ft as DialogTitle, ht as Dialog, l as X, mt as DialogActions, pt as DialogContent, s as useAuth, ut as FormControlLabel, v as Medal, vn as memoTheme, xn as styled, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-GYm6gZE8.js";
import { t as Grid } from "./Grid-DCA7sD9c.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-B157BrvX.js";
import { t as MenuItem } from "./MenuItem-njYqNOA8.js";
import { t as Collapse } from "./Collapse-CqZGGxZT.js";
import { n as AccordionDetails, r as Accordion, t as AccordionSummary } from "./AccordionSummary-Bxs7p7EB.js";
import { t as Tooltip } from "./Tooltip-jSyn3Tg4.js";
import { t as ExpandMore_default } from "./ExpandMore-zjy0fmUb.js";
import { t as CalendarDays } from "./calendar-days-CFbjEEvo.js";
import { t as ChevronLeft } from "./chevron-left-CM5vDENG.js";
import { t as ChevronRight } from "./chevron-right-DB8R4m3j.js";
import { t as MapPin } from "./map-pin-CbD_4GyI.js";
import { t as Users } from "./users-BJLtgKP0.js";
import { t as Pencil } from "./pencil-C7dEY9Kc.js";
import { t as Plus } from "./plus-kQjnpxSl.js";
import { t as Trash2 } from "./trash-2-XwixSdwb.js";
import { t as Autocomplete } from "./Autocomplete-BuF9w9tI.js";
import { t as WorkflowHeader } from "./WorkflowHeader-424NXJqD.js";
// node_modules/@mui/material/LinearProgress/linearProgressClasses.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function getLinearProgressUtilityClass(slot) {
	return generateUtilityClass("MuiLinearProgress", slot);
}
generateUtilityClasses("MuiLinearProgress", [
	"root",
	"colorPrimary",
	"colorSecondary",
	"determinate",
	"indeterminate",
	"buffer",
	"query",
	"dashed",
	"bar",
	"bar1",
	"bar2"
]);
// node_modules/@mui/material/LinearProgress/LinearProgress.mjs
var import_jsx_runtime = require_jsx_runtime();
var TRANSITION_DURATION = 4;
var indeterminate1Keyframe = keyframes`
  0% {
    left: -35%;
    right: 100%;
  }

  60% {
    left: 100%;
    right: -90%;
  }

  100% {
    left: 100%;
    right: -90%;
  }
`;
var indeterminate1Animation = typeof indeterminate1Keyframe !== "string" ? css`
        animation: ${indeterminate1Keyframe} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
      ` : null;
var indeterminate2Keyframe = keyframes`
  0% {
    left: -200%;
    right: 100%;
  }

  60% {
    left: 107%;
    right: -8%;
  }

  100% {
    left: 107%;
    right: -8%;
  }
`;
var indeterminate2Animation = typeof indeterminate2Keyframe !== "string" ? css`
        animation: ${indeterminate2Keyframe} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite;
      ` : null;
var bufferKeyframe = keyframes`
  0% {
    opacity: 1;
    background-position: 0 -23px;
  }

  60% {
    opacity: 0;
    background-position: 0 -23px;
  }

  100% {
    opacity: 1;
    background-position: -200px -23px;
  }
`;
var bufferAnimation = typeof bufferKeyframe !== "string" ? css`
        animation: ${bufferKeyframe} 3s infinite linear;
      ` : null;
var useUtilityClasses = (ownerState) => {
	const { classes, variant, color } = ownerState;
	const slots = {
		root: [
			"root",
			`color${capitalize_default(color)}`,
			variant
		],
		dashed: ["dashed"],
		bar1: ["bar", "bar1"],
		bar2: [
			"bar",
			"bar2",
			variant === "buffer" && `color${capitalize_default(color)}`
		]
	};
	return composeClasses(slots, getLinearProgressUtilityClass, classes);
};
var getColorShade = (theme, color) => {
	if (theme.vars) return theme.vars.palette.LinearProgress[`${color}Bg`];
	return theme.palette.mode === "light" ? theme.lighten(theme.palette[color].main, .62) : theme.darken(theme.palette[color].main, .5);
};
var LinearProgressRoot = styled("span", {
	name: "MuiLinearProgress",
	slot: "Root",
	overridesResolver: (props, styles) => {
		const { ownerState } = props;
		return [
			styles.root,
			styles[`color${capitalize_default(ownerState.color)}`],
			styles[ownerState.variant]
		];
	}
})(memoTheme(({ theme }) => ({
	position: "relative",
	overflow: "hidden",
	display: "block",
	height: 4,
	zIndex: 0,
	"@media print": { colorAdjust: "exact" },
	variants: [
		...Object.entries(theme.palette).filter(createSimplePaletteValueFilter()).map(([color]) => ({
			props: { color },
			style: { backgroundColor: getColorShade(theme, color) }
		})),
		{
			props: ({ ownerState }) => ownerState.color === "inherit" && ownerState.variant !== "buffer",
			style: { "&::before": {
				content: "\"\"",
				position: "absolute",
				left: 0,
				top: 0,
				right: 0,
				bottom: 0,
				backgroundColor: "currentColor",
				opacity: .3
			} }
		},
		{
			props: { variant: "buffer" },
			style: { backgroundColor: "transparent" }
		},
		{
			props: { variant: "query" },
			style: { transform: "rotate(180deg)" }
		}
	]
})));
var LinearProgressDashed = styled("span", {
	name: "MuiLinearProgress",
	slot: "Dashed"
})(memoTheme(({ theme }) => ({
	position: "absolute",
	marginTop: 0,
	height: "100%",
	width: "100%",
	backgroundSize: "10px 10px",
	backgroundPosition: "0 -23px",
	variants: [{
		props: { color: "inherit" },
		style: {
			opacity: .3,
			backgroundImage: `radial-gradient(currentColor 0%, currentColor 16%, transparent 42%)`
		}
	}, ...Object.entries(theme.palette).filter(createSimplePaletteValueFilter()).map(([color]) => {
		const backgroundColor = getColorShade(theme, color);
		return {
			props: { color },
			style: { backgroundImage: `radial-gradient(${backgroundColor} 0%, ${backgroundColor} 16%, transparent 42%)` }
		};
	})]
})), bufferAnimation || { animation: `${bufferKeyframe} 3s infinite linear` });
var LinearProgressBar1 = styled("span", {
	name: "MuiLinearProgress",
	slot: "Bar1",
	overridesResolver: (props, styles) => {
		return [styles.bar, styles.bar1];
	}
})(memoTheme(({ theme }) => ({
	width: "100%",
	position: "absolute",
	left: 0,
	bottom: 0,
	top: 0,
	transition: "transform 0.2s linear",
	transformOrigin: "left",
	variants: [
		{
			props: { color: "inherit" },
			style: { backgroundColor: "currentColor" }
		},
		...Object.entries(theme.palette).filter(createSimplePaletteValueFilter()).map(([color]) => ({
			props: { color },
			style: { backgroundColor: (theme.vars || theme).palette[color].main }
		})),
		{
			props: { variant: "determinate" },
			style: { transition: `transform .${TRANSITION_DURATION}s linear` }
		},
		{
			props: { variant: "buffer" },
			style: {
				zIndex: 1,
				transition: `transform .${TRANSITION_DURATION}s linear`
			}
		},
		{
			props: ({ ownerState }) => ownerState.variant === "indeterminate" || ownerState.variant === "query",
			style: { width: "auto" }
		},
		{
			props: ({ ownerState }) => ownerState.variant === "indeterminate" || ownerState.variant === "query",
			style: indeterminate1Animation || { animation: `${indeterminate1Keyframe} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite` }
		}
	]
})));
var LinearProgressBar2 = styled("span", {
	name: "MuiLinearProgress",
	slot: "Bar2",
	overridesResolver: (props, styles) => {
		return [styles.bar, styles.bar2];
	}
})(memoTheme(({ theme }) => ({
	width: "100%",
	position: "absolute",
	left: 0,
	bottom: 0,
	top: 0,
	transition: "transform 0.2s linear",
	transformOrigin: "left",
	variants: [
		...Object.entries(theme.palette).filter(createSimplePaletteValueFilter()).map(([color]) => ({
			props: { color },
			style: { "--LinearProgressBar2-barColor": (theme.vars || theme).palette[color].main }
		})),
		{
			props: ({ ownerState }) => ownerState.variant !== "buffer" && ownerState.color !== "inherit",
			style: { backgroundColor: "var(--LinearProgressBar2-barColor, currentColor)" }
		},
		{
			props: ({ ownerState }) => ownerState.variant !== "buffer" && ownerState.color === "inherit",
			style: { backgroundColor: "currentColor" }
		},
		{
			props: { color: "inherit" },
			style: { opacity: .3 }
		},
		...Object.entries(theme.palette).filter(createSimplePaletteValueFilter()).map(([color]) => ({
			props: {
				color,
				variant: "buffer"
			},
			style: {
				backgroundColor: getColorShade(theme, color),
				transition: `transform .${TRANSITION_DURATION}s linear`
			}
		})),
		{
			props: ({ ownerState }) => ownerState.variant === "indeterminate" || ownerState.variant === "query",
			style: { width: "auto" }
		},
		{
			props: ({ ownerState }) => ownerState.variant === "indeterminate" || ownerState.variant === "query",
			style: indeterminate2Animation || { animation: `${indeterminate2Keyframe} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite` }
		}
	]
})));
/**
* ## ARIA
*
* If the progress bar is describing the loading progress of a particular region of a page,
* you should use `aria-describedby` to point to the progress bar, and set the `aria-busy`
* attribute to `true` on that region until it has finished loading.
*/
var LinearProgress = /*#__PURE__*/ import_react.forwardRef(function LinearProgress(inProps, ref) {
	const props = useDefaultProps({
		props: inProps,
		name: "MuiLinearProgress"
	});
	const { className, color = "primary", max: maxProp, min: minProp, value, valueBuffer, variant = "indeterminate", ...other } = props;
	const ownerState = {
		...props,
		color,
		variant
	};
	const min = minProp ?? 0;
	const max = maxProp ?? 100;
	const classes = useUtilityClasses(ownerState);
	const isRtl = useRtl();
	const rootProps = {};
	const inlineStyles = {
		bar1: {},
		bar2: {}
	};
	if (variant === "determinate" || variant === "buffer") {
		if (value !== void 0) {
			const range = max - min;
			let transform = (value - min) / range * 100 - 100;
			if (isRtl) transform = -transform;
			inlineStyles.bar1.transform = range > 0 ? `translateX(${transform}%)` : "translateX(-100%)";
			rootProps["aria-valuenow"] = value;
			rootProps["aria-valuemin"] = min;
			rootProps["aria-valuemax"] = max;
		}
	}
	if (variant === "buffer") {
		if (valueBuffer !== void 0) {
			const range = max - min;
			let transform = (valueBuffer - min) / range * 100 - 100;
			if (isRtl) transform = -transform;
			inlineStyles.bar2.transform = range > 0 ? `translateX(${transform}%)` : "translateX(-100%)";
		}
	}
	return /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(LinearProgressRoot, {
		className: clsx(classes.root, className),
		ownerState,
		role: "progressbar",
		...rootProps,
		ref,
		...other,
		children: [
			variant === "buffer" ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(LinearProgressDashed, {
				className: classes.dashed,
				ownerState
			}) : null,
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(LinearProgressBar1, {
				className: classes.bar1,
				ownerState,
				style: inlineStyles.bar1
			}),
			variant === "determinate" ? null : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(LinearProgressBar2, {
				className: classes.bar2,
				ownerState,
				style: inlineStyles.bar2
			})
		]
	});
});
// src/components/crew/NominationEditor.jsx
var import_dayjs_min = /* @__PURE__ */ __toESM(require_dayjs_min(), 1);
function NominationEditor({ record, proposedStartDate, onChanged }) {
	const [mode, setMode] = (0, import_react.useState)(proposedStartDate ? "edit" : "");
	const [people, setPeople] = (0, import_react.useState)([]);
	const [employeeId, setEmployeeId] = (0, import_react.useState)(record.employeeId);
	const [trainingName, setTrainingName] = (0, import_react.useState)(record.trainingName || "");
	const [trainingLocation, setTrainingLocation] = (0, import_react.useState)(record.trainingLocation || "");
	const [start, setStart] = (0, import_react.useState)(proposedStartDate || record.startDate);
	const [end, setEnd] = (0, import_react.useState)(proposedStartDate ? (0, import_dayjs_min.default)(proposedStartDate).add((0, import_dayjs_min.default)(record.endDate).diff((0, import_dayjs_min.default)(record.startDate), "day"), "day").format("YYYY-MM-DD") : record.endDate);
	const [reason, setReason] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [notice, setNotice] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let active = true;
		if (mode === "edit") api.get(`/training-assign/nomination/${record.id}/candidates`).then(({ data }) => {
			if (active) setPeople(data);
		}).catch(() => {
			if (active) setNotice({
				severity: "error",
				text: "Employee choices could not be loaded. Close and reopen to retry."
			});
		});
		return () => {
			active = false;
		};
	}, [mode, record.id]);
	if (!record.canEdit) return null;
	const selected = people.find((person) => person.employeeId === employeeId) || {
		employeeId,
		name: record.employeeName
	};
	const save = async () => {
		setBusy(true);
		setNotice(null);
		try {
			const { data } = await api.put(`/training-assign/nomination/${record.id}`, {
				action: mode === "remove" ? "cancel" : "edit",
				revision: record.revision,
				employeeId,
				trainingName: trainingName.trim(),
				trainingLocation: trainingLocation.trim(),
				startDate: start,
				endDate: end,
				reason: reason.trim()
			});
			setMode("");
			setReason("");
			setNotice({
				severity: "success",
				text: data.message
			});
			window.dispatchEvent(new Event("crew-workflows-changed"));
			localStorage.setItem("crew-workflows-changed", String(Date.now()));
			await onChanged?.();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || error.message || "Change could not be saved."
			});
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			p: 2,
			border: "1px solid #CBD5E1",
			borderRadius: 2,
			bgcolor: "#F8FAFC"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontWeight: 800,
					mb: 1
				},
				children: "Manage nomination"
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: notice.severity,
				sx: { mb: 1 },
				children: notice.text
			}),
			!mode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				sx: {
					gap: 1,
					flexWrap: "wrap"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outlined",
					onClick: () => setMode("edit"),
					children: "Edit nomination details"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					color: "error",
					onClick: () => setMode("remove"),
					children: "Remove nomination"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				sx: { gap: 2 },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: mode === "remove" ? "warning" : "info",
						children: mode === "remove" ? "Remove this nomination and restore its previous duties? Its history will be retained." : "Changes restart approval. Previous training duties, replacement cover and linked OFF requests will be cleared. The edited name, location, employee and dates apply to this nomination only."
					}),
					mode === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								sm: "row"
							},
							sx: { gap: 2 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								size: "small",
								label: "Training name",
								value: trainingName,
								disabled: busy,
								onChange: (e) => setTrainingName(e.target.value),
								slotProps: { htmlInput: { maxLength: 200 } }
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								size: "small",
								label: "Location / venue",
								value: trainingLocation,
								disabled: busy,
								onChange: (e) => setTrainingLocation(e.target.value),
								slotProps: { htmlInput: { maxLength: 300 } }
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
							options: people,
							value: selected,
							getOptionLabel: (person) => `${person.name || person.employeeId} (${person.employeeId})`,
							isOptionEqualToValue: (a, b) => a.employeeId === b.employeeId,
							disableClearable: true,
							disabled: busy,
							onChange: (_, person) => setEmployeeId(person.employeeId),
							renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								...params,
								label: "Nominated employee",
								size: "small"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								sm: "row"
							},
							sx: { gap: 2 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								size: "small",
								type: "date",
								label: "Start date",
								value: start || "",
								disabled: busy,
								onChange: (e) => setStart(e.target.value),
								slotProps: { inputLabel: { shrink: true } }
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								size: "small",
								type: "date",
								label: "End date",
								value: end || "",
								disabled: busy,
								onChange: (e) => setEnd(e.target.value),
								slotProps: {
									inputLabel: { shrink: true },
									htmlInput: { min: start }
								}
							})]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						label: "Reason for change",
						value: reason,
						onChange: (e) => setReason(e.target.value),
						disabled: busy,
						fullWidth: true,
						multiline: true,
						minRows: 2,
						slotProps: { htmlInput: { maxLength: 1e3 } }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						sx: { gap: 1 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							color: mode === "remove" ? "error" : "primary",
							disabled: busy || !reason.trim() || mode === "edit" && (!trainingName.trim() || !start || !end || end < start),
							onClick: save,
							children: busy ? "Saving..." : mode === "remove" ? "Confirm removal" : "Save changes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: busy,
							onClick: () => setMode(""),
							children: "Back"
						})]
					})
				]
			})
		]
	});
}
// src/components/crew/TrainingCalendarReview.jsx
var isOffDuty = (duty) => {
	const norm = String(duty || "").trim().toUpperCase();
	return [
		"OFF",
		"REST",
		"WO",
		"W-OFF",
		"W_OFF",
		"WEEKLY OFF",
		"WEEKLY_OFF",
		"C-OFF",
		"COMP-OFF",
		"NONE",
		""
	].includes(norm);
};
function TrainingCalendarReview({ requestId, onChanged, onReplacement, proposedStartDate }) {
	const [record, setRecord] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [candidates, setCandidates] = (0, import_react.useState)([]);
	const [candidateLoading, setCandidateLoading] = (0, import_react.useState)(false);
	const [coverage, setCoverage] = (0, import_react.useState)({
		replacementRequired: false,
		replacementEmployeeId: "",
		assignActingSIC: false,
		actingSICEmployeeId: ""
	});
	const [off, setOff] = (0, import_react.useState)({
		before: false,
		after: false
	});
	const [rejecting, setRejecting] = (0, import_react.useState)(false);
	const [reason, setReason] = (0, import_react.useState)("");
	const [reviewDialogOpen, setReviewDialogOpen] = (0, import_react.useState)(false);
	const [reviewDates, setReviewDates] = (0, import_react.useState)([]);
	const load = async () => {
		const { data } = await api.get(`/training-assign/nomination/${requestId}`);
		setRecord(data);
		const nonOffDates = (data.dates && data.dates.length ? data.dates : [data.startDate || data.trainingDate].filter(Boolean)).filter((d) => !isOffDuty(data.dateDuties?.[d]));
		const initialRepDates = (data.replacementRequiredDates && data.replacementRequiredDates.length ? data.replacementRequiredDates : data.replacementRequired ? nonOffDates : nonOffDates).filter((d) => !isOffDuty(data.dateDuties?.[d]));
		setCoverage({
			replacementRequired: Boolean(data.replacementRequired) && initialRepDates.length > 0,
			replacementRequiredDates: initialRepDates,
			replacementEmployeeId: data.replacementEmployee?.employeeId || "",
			assignActingSIC: Boolean(data.actingSICEmployee?.employeeId),
			actingSICEmployeeId: data.actingSICEmployee?.employeeId || ""
		});
		setReviewDates(initialRepDates);
		return data;
	};
	(0, import_react.useEffect)(() => {
		load().catch((error) => setNotice({
			severity: "error",
			text: error.response?.data?.detail || "Training details could not be loaded."
		})).finally(() => setLoading(false));
	}, [requestId]);
	const loadCandidates = async () => {
		if (candidates.length || candidateLoading) return;
		setCandidateLoading(true);
		try {
			const { data } = await api.get(`/training-assign/replacement-candidates/${requestId}`);
			setCandidates(data.candidates || []);
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Replacement candidates could not be loaded."
			});
		} finally {
			setCandidateLoading(false);
		}
	};
	const act = async (action) => {
		if (busy) return;
		setBusy(true);
		setNotice(null);
		try {
			if (action === "off") await api.post(`/training-assign/request-adjacent-off/${requestId}`, off);
			else {
				const repDates = coverage.replacementRequired ? coverage.replacementRequiredDates || [] : [];
				await api.post(`/training-assign/${action}`, {
					ids: [requestId],
					reason: reason.trim() || "Not approved",
					replacementDecisions: [{
						id: requestId,
						...coverage,
						replacementRequired: repDates.length > 0 || Boolean(coverage.replacementRequired),
						replacementRequiredDates: repDates,
						actingSICEmployeeId: coverage.assignActingSIC ? coverage.actingSICEmployeeId : ""
					}]
				});
			}
			setRejecting(false);
			const updated = await load();
			setNotice({
				severity: "success",
				text: action === "off" ? "OFF request submitted for approval." : action === "reject" ? "Request rejected." : updated.status === "Approved" ? "Final approval complete. Calendar updated." : `Approved and forwarded to ${updated.currentApproverName || "the next approver"}.`
			});
			window.dispatchEvent(new Event("crew-workflows-changed"));
			localStorage.setItem("crew-workflows-changed", String(Date.now()));
			onChanged?.();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || error.message || "The request could not be saved. Refresh to check its current status."
			});
		} finally {
			setBusy(false);
		}
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
		sx: {
			p: 5,
			textAlign: "center"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
	});
	const adjacent = record?.workflowKind === "Adjacent OFF";
	const selector = (field, label) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
		select: true,
		fullWidth: true,
		size: "small",
		label,
		value: coverage[field],
		disabled: busy || candidateLoading,
		onChange: (event) => setCoverage((current) => ({
			...current,
			[field]: event.target.value
		})),
		slotProps: { select: { onOpen: loadCandidates } },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
				value: "",
				children: "Select employee"
			}),
			coverage[field] && !candidates.some((candidate) => candidate.employeeId === coverage[field]) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
				value: coverage[field],
				children: record.replacementEmployee?.employeeId === coverage[field] ? record.replacementEmployee.name : record.actingSICEmployee?.name || coverage[field]
			}),
			candidates.map((candidate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
				value: candidate.employeeId,
				disabled: candidate.hasConflict,
				children: [
					candidate.name,
					" (",
					candidate.employeeId,
					") · ",
					candidate.dutySummary,
					candidate.hasConflict ? " · Unavailable" : ""
				]
			}, candidate.employeeId))
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
		spacing: 2,
		children: [notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
			severity: notice.severity,
			children: notice.text
		}), record && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: { fontWeight: 900 },
					variant: "h6",
					children: record.employeeName || record.employeeId
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, { children: record.trainingName }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					color: "text.secondary",
					children: [
						record.startDate,
						" to ",
						record.endDate,
						" · ",
						record.trainingLocation || "Location not specified"
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				sx: { flexWrap: "wrap" },
				direction: "row",
				spacing: 1,
				useFlexGap: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					label: record.status,
					color: record.status === "Approved" ? "success" : "default"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { label: adjacent ? "OFF request" : "Training" })]
			}),
			adjacent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
				severity: "info",
				children: ["Requested OFF: ", [record.adjacentOff?.before && "day before training", record.adjacentOff?.after && "day after training"].filter(Boolean).join(" and ")]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
				spacing: .5,
				children: (record.approvalChain || []).map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					variant: "body2",
					color: step.status === "Approved" ? "success.main" : "text.secondary",
					children: [
						index + 1,
						". ",
						step.name,
						" · ",
						step.level,
						" · ",
						step.status,
						record.currentApproverId === step.employeeId && record.status === "Pending Approval" ? " (current stage)" : ""
					]
				}, `${step.employeeId}-${index}`))
			}),
			!record.canApprove && ["Pending Approval", "Nominated"].includes(record.status) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
				severity: "info",
				children: [
					"Awaiting ",
					record.currentApproverName || "the assigned approver",
					". Approval is available to the officer responsible for this stage."
				]
			}),
			record.replacementEmployee?.name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, { children: ["Replacement: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: record.replacementEmployee.name })] }),
			record.actingSICEmployee?.name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, { children: ["Acting SIC: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: record.actingSICEmployee.name })] }),
			record.canApprove && record.isShiftEmployee && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				spacing: 1,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
						label: "Replacement required",
						control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							disabled: busy,
							checked: coverage.replacementRequired,
							onChange: (event) => {
								setCoverage((current) => ({
									...current,
									replacementRequired: event.target.checked
								}));
								if (event.target.checked) loadCandidates();
							}
						})
					}),
					coverage.replacementRequired && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							p: 1.2,
							bgcolor: "#F8FAFC",
							borderRadius: 2,
							border: "1px solid #E2E8F0"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							justifyContent: "space-between",
							alignItems: "center",
							sx: { mb: .8 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11.5,
									fontWeight: 800,
									color: "#1E293B"
								},
								children: "Select Dates Requiring Replacement:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										onClick: () => setCoverage((c) => ({
											...c,
											replacementRequiredDates: [...record.dates || [record.startDate]]
										})),
										sx: {
											fontSize: 11,
											p: 0,
											textTransform: "none",
											minWidth: 0,
											fontWeight: 750
										},
										children: "Select All"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 11,
											color: "#94A3B8"
										},
										children: "|"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										onClick: () => setCoverage((c) => ({
											...c,
											replacementRequiredDates: []
										})),
										sx: {
											fontSize: 11,
											p: 0,
											textTransform: "none",
											minWidth: 0,
											fontWeight: 750
										},
										children: "Clear All"
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
							spacing: .4,
							children: (record.dates || [record.startDate]).map((d) => {
								const isChecked = (coverage.replacementRequiredDates || []).includes(d);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
									control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										size: "small",
										checked: isChecked,
										onChange: (e) => {
											const chk = e.target.checked;
											setCoverage((curr) => ({
												...curr,
												replacementRequiredDates: chk ? [...curr.replacementRequiredDates || [], d] : (curr.replacementRequiredDates || []).filter((x) => x !== d)
											}));
										}
									}),
									label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 11.5,
											color: isChecked ? "#0F172A" : "#64748B",
											fontWeight: isChecked ? 800 : 500
										},
										children: [
											d,
											" ",
											isChecked ? "· Replacement Required" : "· No Cover Needed"
										]
									})
								}, d);
							})
						})]
					}),
					coverage.replacementRequired && selector("replacementEmployeeId", "Replacement employee (Optional)"),
					record.isGroupSIC && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
						label: "Assign Acting SIC",
						control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							disabled: busy,
							checked: coverage.assignActingSIC,
							onChange: (event) => {
								setCoverage((current) => ({
									...current,
									assignActingSIC: event.target.checked
								}));
								if (event.target.checked) loadCandidates();
							}
						})
					}),
					coverage.assignActingSIC && selector("actingSICEmployeeId", "Acting SIC"),
					candidateLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						variant: "body2",
						children: "Loading candidates…"
					})
				]
			}),
			record.canApprove && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [rejecting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				fullWidth: true,
				label: "Reason for rejection",
				multiline: true,
				minRows: 2,
				value: reason,
				onChange: (event) => setReason(event.target.value),
				disabled: busy
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						disabled: busy || coverage.assignActingSIC && !coverage.actingSICEmployeeId,
						onClick: () => act("approve"),
						children: busy ? "Saving…" : "Approve"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						color: "error",
						variant: "outlined",
						disabled: busy,
						onClick: () => rejecting ? act("reject") : setRejecting(true),
						children: rejecting ? "Confirm rejection" : "Reject"
					}),
					rejecting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: busy,
						onClick: () => setRejecting(false),
						children: "Cancel"
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NominationEditor, {
				record,
				proposedStartDate,
				onChanged: async () => {
					await load();
					onChanged?.();
				}
			}, `${record.id}-${record.revision}`),
			(record.changeHistory || []).map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
				variant: "caption",
				color: "text.secondary",
				children: [
					entry.action,
					" by ",
					entry.by,
					" on ",
					new Date(entry.on).toLocaleString(),
					": ",
					entry.reason
				]
			}, index)),
			record.canManageReplacement && onReplacement && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outlined",
				onClick: onReplacement,
				children: record.replacementEmployee?.employeeId ? "Change replacement" : "Assign replacement"
			}),
			record.canManageReplacement && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					mt: 1,
					p: 1.5,
					borderRadius: 2,
					bgcolor: "#F8FAFC",
					border: "1px dashed #CBD5E1"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						sm: "row"
					},
					justifyContent: "space-between",
					alignItems: { sm: "center" },
					spacing: 1,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 13,
							fontWeight: 900,
							color: "#1E293B"
						},
						children: "Training Replacement Requirement"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 11,
							color: "#64748B"
						},
						children: record.replacementEmployee?.name ? `Cover assigned: ${record.replacementEmployee.name} (${record.replacementEmployee.employeeId})` : record.replacementRequired ? "Marked as Replacement Required" : "No replacement required for this training"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: .8,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: record.replacementEmployee?.name ? `Cover: ${record.replacementEmployee.name}` : record.replacementRequired ? "Replacement Required" : "No Replacement",
							color: record.replacementEmployee?.name ? "success" : record.replacementRequired ? "warning" : "default",
							sx: { fontWeight: 800 }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: "outlined",
							disabled: busy,
							onClick: () => {
								const allDates = record.dates || [record.startDate];
								setReviewDates(record.replacementRequiredDates?.length ? record.replacementRequiredDates : record.replacementRequired ? allDates : []);
								setReviewDialogOpen(true);
							},
							sx: {
								textTransform: "none",
								fontWeight: 800,
								fontSize: 11
							},
							children: "Review / Change Dates"
						})]
					})]
				})
			}),
			!adjacent && record.beforeAfterSummary && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					p: 1.5,
					borderRadius: 2,
					bgcolor: "#F0FDF4",
					border: "1px solid #BBF7D0"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 12.5,
						fontWeight: 900,
						color: "#065F46",
						mb: .8
					},
					children: "Travel OFF & Replacement (Before / After Training)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
					spacing: .6,
					children: ["before", "after"].map((side) => {
						const info = record.beforeAfterSummary?.[side];
						if (!info) return null;
						const repName = info.replacementEmployee?.name ? `${info.replacementEmployee.name} (${info.replacementEmployee.employeeId || ""})` : info.replacementRequired ? "Replacement Required (Pending)" : "No Replacement";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								sm: "row"
							},
							justifyContent: "space-between",
							alignItems: { sm: "center" },
							spacing: .5,
							sx: {
								p: .8,
								bgcolor: "#FFFFFF",
								borderRadius: 1.5,
								border: "1px solid #DCFCE7"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									fontSize: 12,
									fontWeight: 800,
									color: "#0F172A"
								},
								children: [
									side === "before" ? "Day Before" : "Day After",
									" (",
									info.date,
									") · Duty: ",
									info.duty
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: .8,
								alignItems: "center",
								flexWrap: "wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: `OFF: ${info.offStatus}`,
									color: info.offStatus === "Approved" ? "success" : info.offRequested ? "warning" : "default",
									sx: {
										height: 20,
										fontSize: 11,
										fontWeight: 750
									}
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: `Replacement: ${repName}`,
									color: info.replacementEmployee?.name ? "success" : info.replacementRequired ? "warning" : "default",
									variant: "outlined",
									sx: {
										height: 20,
										fontSize: 11,
										fontWeight: 750
									}
								})]
							})]
						}, side);
					})
				})]
			}),
			record.adjacentOffRequest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
				severity: "info",
				children: [
					"OFF request: ",
					record.adjacentOffRequest.status,
					record.adjacentOffRequest.currentApproverName ? ` · awaiting ${record.adjacentOffRequest.currentApproverName}` : ""
				]
			}),
			record.canRequestAdjacentOff && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: { fontWeight: 800 },
					children: "Request OFF beside this training"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
						label: "Day before",
						control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							disabled: busy,
							checked: off.before,
							onChange: (event) => setOff((current) => ({
								...current,
								before: event.target.checked
							}))
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
						label: "Day after",
						control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							disabled: busy,
							checked: off.after,
							onChange: (event) => setOff((current) => ({
								...current,
								after: event.target.checked
							}))
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outlined",
					disabled: busy || !off.before && !off.after,
					onClick: () => act("off"),
					children: "Request OFF"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: reviewDialogOpen,
				onClose: () => !busy && setReviewDialogOpen(false),
				fullWidth: true,
				maxWidth: "xs",
				slotProps: { paper: { sx: { borderRadius: 3 } } },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							fontWeight: 900,
							fontSize: 15
						},
						children: ["Training Replacement Dates", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 11.5,
								color: "#64748B",
								mt: .3
							},
							children: [
								record.employeeName,
								" · ",
								record.trainingName,
								" (",
								record.startDate,
								" to ",
								record.endDate,
								")"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						dividers: true,
						sx: { py: 1.5 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								justifyContent: "space-between",
								alignItems: "center",
								sx: { mb: 1 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										fontWeight: 800,
										color: "#1E293B"
									},
									children: "Select Dates Requiring Replacement Cover:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											onClick: () => setReviewDates((record.dates || [record.startDate]).filter((d) => !isOffDuty(record.dateDuties?.[d]))),
											sx: {
												fontSize: 11,
												p: 0,
												textTransform: "none",
												minWidth: 0,
												fontWeight: 750
											},
											children: "Select All Working"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11,
												color: "#94A3B8"
											},
											children: "|"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											onClick: () => setReviewDates([]),
											sx: {
												fontSize: 11,
												p: 0,
												textTransform: "none",
												minWidth: 0,
												fontWeight: 750
											},
											children: "Clear All"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
								spacing: .6,
								children: (record.dates || [record.startDate]).map((d) => {
									const duty = record.dateDuties?.[d] || "";
									const isOff = isOffDuty(duty);
									const isChecked = !isOff && reviewDates.includes(d);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
										control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											size: "small",
											disabled: isOff,
											checked: isChecked,
											onChange: (e) => {
												if (isOff) return;
												const chk = e.target.checked;
												setReviewDates((curr) => chk ? [...curr, d] : curr.filter((x) => x !== d));
											}
										}),
										label: isOff ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 12,
												fontWeight: 500,
												color: "#94A3B8",
												fontStyle: "italic"
											},
											children: [
												d,
												" · ",
												duty || "OFF",
												" (Rest day · No replacement required)"
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 12,
												fontWeight: isChecked ? 800 : 500,
												color: isChecked ? "#0F172A" : "#64748B"
											},
											children: [
												d,
												" ",
												duty ? `· ${duty} Shift` : "",
												" ",
												isChecked ? "· Replacement Required" : "· Cover Not Needed"
											]
										})
									}, d);
								})
							}),
							reviewDates.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "info",
								sx: {
									mt: 1.5,
									py: .2,
									fontSize: 11
								},
								children: "No dates selected. If saved, replacement will not be required for this training."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: {
							px: 2.5,
							pb: 2
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: busy,
							onClick: () => setReviewDialogOpen(false),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							disabled: busy,
							onClick: async () => {
								setBusy(true);
								try {
									await api.put(`/training-assign/set-replacement-required/${requestId}`, {
										replacementRequiredDates: reviewDates,
										replacementRequired: reviewDates.length > 0
									});
									await load();
									setNotice({
										severity: "success",
										text: `Updated replacement requirement: ${reviewDates.length} date(s) marked for cover.`
									});
									setReviewDialogOpen(false);
									onChanged?.();
								} catch (e) {
									setNotice({
										severity: "error",
										text: e.response?.data?.detail || "Could not update training replacement requirement."
									});
								} finally {
									setBusy(false);
								}
							},
							sx: { fontWeight: 800 },
							children: busy ? "Saving..." : "Save Dates"
						})]
					})
				]
			})
		] })]
	});
}
// src/components/crew/NominationMatrix.jsx
var tone = (items) => {
	const groups = new Set(items.map((i) => i.status === "Approved" ? "Approved" : [
		"Rejected",
		"Cancelled",
		"Withdrawn"
	].includes(i.status) ? "Closed" : "Pending"));
	if (groups.size > 1) return {
		bg: "#E0E7FF",
		color: "#4338CA",
		label: "Mixed"
	};
	if (groups.has("Approved")) return {
		bg: "#DCFCE7",
		color: "#166534",
		label: "Approved"
	};
	if (groups.has("Pending")) return {
		bg: "#FEF3C7",
		color: "#92400E",
		label: "Pending"
	};
	return {
		bg: "#F1F5F9",
		color: "#64748B",
		label: "Closed"
	};
};
function NominationMatrix({ matrix, search = "", onManage, showTarget = false }) {
	const [programmeSearch, setProgrammeSearch] = (0, import_react.useState)("");
	const [employeeSearch, setEmployeeSearch] = (0, import_react.useState)("");
	const [sort, setSort] = (0, import_react.useState)("name");
	const [selection, setSelection] = (0, import_react.useState)(null);
	const people = (0, import_react.useMemo)(() => {
		const pageQuery = search.trim().toLowerCase();
		const nameQuery = employeeSearch.trim().toLowerCase();
		return matrix.employees.filter((e) => {
			const allFields = `${e.employeeName} ${e.employeeId} ${e.designation} ${e.groupName}`.toLowerCase();
			const employeeName = String(e.employeeName || "").toLowerCase();
			return allFields.includes(pageQuery) && employeeName.includes(nameQuery);
		}).sort((a, b) => sort === "days" ? b.approvedDays - a.approvedDays : sort === "pending" ? b.pending - a.pending : a.employeeName.localeCompare(b.employeeName));
	}, [
		matrix,
		search,
		employeeSearch,
		sort
	]);
	const programmes = matrix.programmes.filter((p) => p.toLowerCase().includes(programmeSearch.toLowerCase()));
	const totals = people.reduce((a, e) => ({
		nominations: a.nominations + e.total,
		approved: a.approved + e.approved,
		pending: a.pending + e.pending,
		days: a.days + e.approvedDays
	}), {
		nominations: 0,
		approved: 0,
		pending: 0,
		days: 0
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: {
				display: "grid",
				gridTemplateColumns: {
					xs: "repeat(2,1fr)",
					md: "repeat(5,1fr)"
				},
				gap: 1,
				mb: 2
			},
			children: [
				[
					"People",
					people.length,
					"#0F172A"
				],
				[
					"Nominations",
					totals.nominations,
					"#4338CA"
				],
				[
					"Approved",
					totals.approved,
					"#166534"
				],
				[
					"Awaiting decision",
					totals.pending,
					"#B45309"
				],
				[
					"Approved days",
					totals.days,
					"#0369A1"
				]
			].map(([label, value, color]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					p: 1.5,
					borderRadius: 2,
					border: "1px solid #E2E8F0",
					background: "#FFFFFF"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 11,
						fontWeight: 700
					},
					color: "text.secondary",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 27,
						fontWeight: 850
					},
					color,
					children: value
				})]
			}, label))
		}),
		!!matrix.zeroNominationUpcomingNames.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
			severity: "warning",
			sx: {
				mb: 1.5,
				py: 0
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [matrix.zeroNominationUpcomingNames.length, " upcoming programme(s) without nominations."] }),
				" ",
				matrix.zeroNominationUpcomingNames.slice(0, 3).join(" · ")
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
			direction: {
				xs: "column",
				sm: "row"
			},
			sx: {
				mb: 1.5,
				gap: 1.5,
				justifyContent: "space-between"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				sx: {
					gap: 1,
					flexWrap: "wrap",
					alignItems: "center"
				},
				direction: "row",
				children: [[
					["Approved", "#DCFCE7"],
					["Pending", "#FEF3C7"],
					["Closed", "#F1F5F9"],
					["Mixed", "#E0E7FF"]
				].map(([label, bg]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					size: "small",
					label,
					sx: {
						bgcolor: bg,
						fontWeight: 700
					}
				}, label)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					variant: "caption",
					color: "text.secondary",
					children: "Select a cell for all nomination details"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				sx: {
					gap: 1,
					flexWrap: "wrap"
				},
				direction: "row",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						size: "small",
						label: "Search employee name",
						value: employeeSearch,
						onChange: (e) => setEmployeeSearch(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						size: "small",
						label: "Find programme",
						value: programmeSearch,
						onChange: (e) => setProgrammeSearch(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
						select: true,
						size: "small",
						label: "Sort people",
						value: sort,
						onChange: (e) => setSort(e.target.value),
						sx: { minWidth: 165 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "name",
								children: "Name A–Z"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "days",
								children: "Most training days"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "pending",
								children: "Most pending"
							})
						]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: {
				border: "1px solid #E2E8F0",
				borderRadius: 2,
				overflow: "auto",
				maxHeight: "calc(100vh - 410px)",
				minHeight: 260
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
				stickyHeader: true,
				size: "small",
				"aria-label": "Training nomination matrix",
				sx: {
					"& td, & th": { borderRight: "1px solid #F1F5F9" },
					"& th": { background: "#F8FAFC" }
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						sx: {
							minWidth: 235,
							position: "sticky",
							left: 0,
							zIndex: 4,
							fontWeight: 850
						},
						children: "Employee / training progress"
					}),
					programmes.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						align: "center",
						sx: {
							minWidth: 130,
							maxWidth: 180
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							title: `${p}${matrix.programmeDetails[p]?.startDate ? ` · ${matrix.programmeDetails[p].startDate}` : ""}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									fontWeight: 800,
									display: "-webkit-box",
									WebkitLineClamp: 2,
									WebkitBoxOrient: "vertical",
									overflow: "hidden",
									color: matrix.zeroNominationUpcomingNames.includes(p) ? "#B45309" : "#334155"
								},
								children: p
							})
						})
					}, p)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						align: "right",
						sx: { fontWeight: 850 },
						children: "Total"
					})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [people.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
					hover: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							sx: {
								position: "sticky",
								left: 0,
								zIndex: 2,
								background: "white"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								sx: {
									justifyContent: "space-between",
									gap: 1
								},
								direction: "row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontWeight: 800,
										fontSize: 12
									},
									children: e.employeeName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: { fontSize: 10 },
									color: "text.secondary",
									children: [
										e.employeeId,
										" · ",
										e.groupName
									]
								})] }), showTarget ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									title: "Approved training days against the 7-day target",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontWeight: 800,
											fontSize: 11
										},
										color: e.approvedDays >= 7 ? "#15803D" : "#64748B",
										children: [e.approvedDays, "/7d"]
									})
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									title: "Approved training days across all financial years",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontWeight: 800,
											fontSize: 11
										},
										color: "#64748B",
										children: [e.approvedDays, "d"]
									})
								})]
							}), showTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinearProgress, {
								"aria-label": `${e.employeeName}: ${e.approvedDays} of 7 training days`,
								variant: "determinate",
								value: Math.min(100, e.approvedDays / 7 * 100),
								sx: {
									mt: .8,
									height: 3,
									borderRadius: 3,
									bgcolor: "#EEF2FF",
									"& .MuiLinearProgress-bar": { bgcolor: e.approvedDays >= 7 ? "#16A34A" : "#6366F1" }
								}
							})]
						}),
						programmes.map((p) => {
							const items = e.cells[p] || [];
							const t = tone(items);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "center",
								sx: { p: .6 },
								children: items.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									fullWidth: true,
									size: "small",
									"aria-label": `${e.employeeName}, ${p}: ${items.length} nominations. Open details`,
									onClick: () => setSelection({
										employee: e,
										programme: p,
										items
									}),
									sx: {
										bgcolor: t.bg,
										color: t.color,
										minWidth: 60,
										borderRadius: 1.5,
										textTransform: "none",
										fontSize: 11,
										fontWeight: 800,
										"&:hover": {
											bgcolor: t.bg,
											outline: `1px solid ${t.color}`
										}
									},
									children: [
										items.length,
										" · ",
										t.label
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									color: "#CBD5E1",
									"aria-label": "No nomination",
									children: "—"
								})
							}, p);
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: "right",
							sx: { fontWeight: 850 },
							children: e.total
						})
					]
				}, e.employeeId)), !people.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
					colSpan: programmes.length + 2,
					align: "center",
					sx: { py: 7 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: { fontWeight: 750 },
						children: "No matching nominations"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						variant: "body2",
						color: "text.secondary",
						children: "Try another employee, year or status."
					})]
				}) })] })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
			variant: "caption",
			color: "text.secondary",
			sx: {
				display: "block",
				mt: 1
			},
			children: [
				people.length,
				" people · ",
				programmes.length,
				" programmes · Summary and day totals cover all programmes for the matching employees."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: Boolean(selection),
			onClose: () => setSelection(null),
			fullWidth: true,
			maxWidth: "sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				sx: {
					justifyContent: "space-between",
					alignItems: "center"
				},
				direction: "row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: { fontWeight: 850 },
					children: selection?.employee.employeeName
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					"aria-label": "Close nomination details",
					onClick: () => setSelection(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				variant: "body2",
				color: "text.secondary",
				children: selection?.programme
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
				sx: { gap: 1.5 },
				children: selection?.items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						p: 2,
						borderRadius: 2,
						border: "1px solid #E2E8F0"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: item.status || "Unknown",
							sx: { bgcolor: tone([item]).bg }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								mt: 1,
								fontSize: 13
							},
							children: [item.startDate || item.trainingDate || item.financialYear || "Historical nomination", item.endDate ? ` — ${item.endDate}` : ""]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: { fontSize: 12 },
							color: "text.secondary",
							children: [item.trainingDays ? `${item.trainingDays} days · ` : "", item.approvalProgress || "No further approval details"]
						}),
						onManage && item.id && !item.historicalImport && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							onClick: () => {
								setSelection(null);
								onManage(item);
							},
							children: "Open / manage nomination"
						})
					]
				}, item.id || i))
			}) })]
		})
	] });
}
// src/crewLegacy/TrainingHolidayMaster.jsx
var TrainingHolidayMaster_exports = /* @__PURE__ */ __exportAll({ default: () => TrainingHolidayMaster });
function TrainingHolidayMaster({ embeddedReport = false, reportView = "matrix", reportRefresh = 0, embeddedRequest = false, onRequestSubmitted, embeddedApproval = false, initialApprovalId = "", onApprovalChanged, initialEmployeeId = "", initialEmployeeName = "" } = {}) {
	const { user } = useAuth();
	const trainingAccess = user?.permissions?.crew_training || {};
	const canViewTrainingPage = Boolean(trainingAccess.view);
	const canManageTraining = Boolean(trainingAccess.write);
	const canManageTrainingPrograms = Boolean(trainingAccess.approve);
	const isTrainingHR = Boolean(trainingAccess.approve);
	const canManageSportsEvents = Boolean(trainingAccess.approve || user?.permissions?.crew_leave?.approve || String(user?.role || "").toLowerCase() === "admin");
	const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
	const generateYears = () => {
		let years = [];
		for (let i = currentYear - 2; i <= currentYear + 5; i++) years.push(i);
		return years;
	};
	const generateFY = () => {
		let list = [];
		for (let i = currentYear - 2; i <= currentYear + 5; i++) list.push(`${i}-${(i + 1).toString().slice(2)}`);
		return list;
	};
	const years = generateYears();
	const financialYears = generateFY();
	const [reviewNomination, setReviewNomination] = (0, import_react.useState)(null);
	const draggedNomination = (0, import_react.useRef)(null);
	const [holidayOpen, setHolidayOpen] = (0, import_react.useState)(true);
	const [trainingOpen, setTrainingOpen] = (0, import_react.useState)(true);
	const [assignOpen, setAssignOpen] = (0, import_react.useState)(true);
	const [selectedYear, setSelectedYear] = (0, import_react.useState)(currentYear);
	const [selectedFY, setSelectedFY] = (0, import_react.useState)(financialYears[2]);
	const [holidayList, setHolidayList] = (0, import_react.useState)([]);
	const [trainingList, setTrainingList] = (0, import_react.useState)([]);
	const [editingTrainingId, setEditingTrainingId] = (0, import_react.useState)("");
	const [holiday, setHoliday] = (0, import_react.useState)({
		date: "",
		holidayName: "",
		holidayNameHindi: ""
	});
	const [training, setTraining] = (0, import_react.useState)({
		trainingName: "",
		trainingNameHindi: "",
		location: "",
		startDate: "",
		endDate: ""
	});
	const [holidayDate, setHolidayDate] = (0, import_react.useState)(null);
	const emptyProgrammeForm = {
		trainingName: "",
		trainingNameHindi: "",
		location: "",
		startDate: "",
		endDate: ""
	};
	const [programmeEditor, setProgrammeEditor] = (0, import_react.useState)(null);
	const [programmeForm, setProgrammeForm] = (0, import_react.useState)(emptyProgrammeForm);
	const [programmeBusy, setProgrammeBusy] = (0, import_react.useState)(false);
	const [programmeError, setProgrammeError] = (0, import_react.useState)("");
	const emptySportsForm = {
		name: "",
		venue: "",
		startDate: "",
		endDate: "",
		description: ""
	};
	const [sportsEditor, setSportsEditor] = (0, import_react.useState)(null);
	const [sportsForm, setSportsForm] = (0, import_react.useState)(emptySportsForm);
	const [sportsBusy, setSportsBusy] = (0, import_react.useState)(false);
	const [sportsError, setSportsError] = (0, import_react.useState)("");
	const [selectedTraining, setSelectedTraining] = (0, import_react.useState)("");
	const [assignCalendarMonth, setAssignCalendarMonth] = (0, import_react.useState)(() => (/* @__PURE__ */ new Date()).toISOString().slice(0, 7));
	const [requestedTraining, setRequestedTraining] = (0, import_react.useState)("");
	const [requestSaving, setRequestSaving] = (0, import_react.useState)(false);
	const [calendarOpen, setCalendarOpen] = (0, import_react.useState)(false);
	const [calendarData, setCalendarData] = (0, import_react.useState)({});
	const [calendarDates, setCalendarDates] = (0, import_react.useState)([]);
	const [trainingDenials, setTrainingDenials] = (0, import_react.useState)([]);
	const [denialDialog, setDenialDialog] = (0, import_react.useState)(null);
	const [denialReason, setDenialReason] = (0, import_react.useState)("");
	const [denialFile, setDenialFile] = (0, import_react.useState)(null);
	const [denialSaving, setDenialSaving] = (0, import_react.useState)(false);
	const [selectedEmployees, setSelectedEmployees] = (0, import_react.useState)([]);
	const [employeeTypeFilter, setEmployeeTypeFilter] = (0, import_react.useState)("All");
	const [departmentFilter, setDepartmentFilter] = (0, import_react.useState)("All");
	const [delegationOpen, setDelegationOpen] = (0, import_react.useState)(false);
	const [delegationRows, setDelegationRows] = (0, import_react.useState)([]);
	const [delegationLoading, setDelegationLoading] = (0, import_react.useState)(false);
	const [canAssignTraining, setCanAssignTraining] = (0, import_react.useState)(Boolean(trainingAccess.write || trainingAccess.approve));
	const [canDelegateTraining, setCanDelegateTraining] = (0, import_react.useState)(false);
	const [pendingList, setPendingList] = (0, import_react.useState)([]);
	const [selectedRows, setSelectedRows] = (0, import_react.useState)([]);
	const [replacementChoices, setReplacementChoices] = (0, import_react.useState)({});
	const [replacementCandidates, setReplacementCandidates] = (0, import_react.useState)({});
	const [candidateLoading, setCandidateLoading] = (0, import_react.useState)({});
	const [expandedApprovalId, setExpandedApprovalId] = (0, import_react.useState)(() => initialApprovalId || new URLSearchParams(window.location.search).get("requestId") || "");
	const [history, setHistory] = (0, import_react.useState)([]);
	const historyRequest = (0, import_react.useRef)(0);
	const [historyBusy, setHistoryBusy] = (0, import_react.useState)(false);
	const [historyError, setHistoryError] = (0, import_react.useState)("");
	const [historyFY, setHistoryFY] = (0, import_react.useState)("");
	const [historyEmployee, setHistoryEmployee] = (0, import_react.useState)("");
	const [historyView, setHistoryView] = (0, import_react.useState)(reportView);
	(0, import_react.useEffect)(() => {
		if (embeddedReport) setHistoryView(reportView);
	}, [embeddedReport, reportView]);
	const [matrixStatus, setMatrixStatus] = (0, import_react.useState)("All");
	const [matrixTrainingList, setMatrixTrainingList] = (0, import_react.useState)([]);
	const [myApprovedTraining, setMyApprovedTraining] = (0, import_react.useState)([]);
	const [myOffChoices, setMyOffChoices] = (0, import_react.useState)({});
	const [notice, setNotice] = (0, import_react.useState)(null);
	const calendarHolidayMap = (0, import_react.useMemo)(() => {
		const result = {};
		Object.values(calendarData).forEach((employees) => (employees || []).forEach((employee) => Object.entries(employee.duties || {}).forEach(([date, duty]) => {
			if (duty?.isHoliday) result[date] = duty.holidayName || "Holiday";
		})));
		return result;
	}, [calendarData]);
	const requestedSection = new URLSearchParams(window.location.search).get("section");
	const [activeSection, setActiveSection] = (0, import_react.useState)(() => embeddedReport ? "history" : embeddedRequest ? "request" : embeddedApproval ? "pending" : requestedSection || (canAssignTraining ? "assign" : canViewTrainingPage ? "request" : "pending"));
	const [requestPopupOpen, setRequestPopupOpen] = (0, import_react.useState)(() => !embeddedRequest && !embeddedApproval && requestedSection === "request");
	(0, import_react.useEffect)(() => {
		if (!embeddedReport && !embeddedRequest && !embeddedApproval && !requestedSection && canAssignTraining) setActiveSection("assign");
	}, [
		canAssignTraining,
		embeddedApproval,
		embeddedRequest,
		requestedSection
	]);
	const selectedApprovalDetail = pendingList.find((row) => row.id === expandedApprovalId);
	const fetchHoliday = async () => {
		try {
			const res = await api.get(`/Training_holiday/holiday/${selectedYear}`);
			setHolidayList(res.data || []);
		} catch (err) {
			console.error(err);
		}
	};
	(0, import_react.useEffect)(() => {
		if (canViewTrainingPage && !embeddedReport) fetchHoliday();
	}, [selectedYear, canViewTrainingPage]);
	const saveHoliday = async () => {
		try {
			await api.post(`/Training_holiday/holiday`, {
				...holiday,
				year: selectedYear
			});
			setHoliday({
				date: "",
				holidayName: "",
				holidayNameHindi: ""
			});
			fetchHoliday();
			window.dispatchEvent(new Event("crew-holidays-changed"));
		} catch (err) {
			console.error(err);
		}
	};
	const fetchTraining = async () => {
		try {
			const res = await api.get(`/Training_holiday/training/${selectedFY}`);
			setTrainingList(res.data || []);
		} catch (err) {
			console.error(err);
		}
	};
	(0, import_react.useEffect)(() => {
		if (!embeddedReport && (canViewTrainingPage || embeddedRequest)) fetchTraining();
	}, [
		selectedFY,
		canViewTrainingPage,
		embeddedRequest
	]);
	const saveTraining = async () => {
		try {
			const payload = {
				...training,
				financialYear: selectedFY
			};
			if (editingTrainingId) await api.put(`/Training_holiday/training/${editingTrainingId}`, payload);
			else await api.post(`/Training_holiday/training`, payload);
			setTraining({
				trainingName: "",
				trainingNameHindi: "",
				location: "",
				startDate: "",
				endDate: ""
			});
			setEditingTrainingId("");
			setNotice({
				severity: "success",
				text: editingTrainingId ? "Training dates and location updated." : "Training programme added."
			});
			fetchTraining();
		} catch (err) {
			console.error(err);
		}
	};
	const editTraining = (item) => {
		setTraining({
			trainingName: item.trainingName || "",
			trainingNameHindi: item.trainingNameHindi || "",
			location: item.location || "",
			startDate: item.startDate || "",
			endDate: item.endDate || ""
		});
		setEditingTrainingId(item.id);
	};
	const cancelTrainingEdit = () => {
		setEditingTrainingId("");
		setTraining({
			trainingName: "",
			trainingNameHindi: "",
			location: "",
			startDate: "",
			endDate: ""
		});
	};
	const openProgrammeEditor = (item, defaultDate = "") => {
		setProgrammeError("");
		setProgrammeForm(item ? {
			trainingName: item.trainingName || "",
			trainingNameHindi: item.trainingNameHindi || "",
			location: item.location || "",
			startDate: item.startDate || defaultDate || "",
			endDate: item.endDate || defaultDate || item.startDate || ""
		} : {
			...emptyProgrammeForm,
			startDate: defaultDate,
			endDate: defaultDate
		});
		setProgrammeEditor(item ? {
			mode: "edit",
			id: item.id,
			title: item.trainingName || "Training programme"
		} : {
			mode: "create",
			id: "",
			title: "New training programme"
		});
	};
	const saveProgramme = async () => {
		if (programmeBusy) return;
		setProgrammeError("");
		if (!programmeForm.trainingName.trim()) {
			setProgrammeError("Training name is required.");
			return;
		}
		if (!programmeForm.startDate || !programmeForm.endDate || programmeForm.endDate < programmeForm.startDate) {
			setProgrammeError("Provide valid start and end dates (end must not be before start).");
			return;
		}
		setProgrammeBusy(true);
		try {
			const payload = {
				...programmeForm,
				financialYear: selectedFY
			};
			if (programmeEditor?.mode === "edit") await api.put(`/Training_holiday/training/${programmeEditor.id}`, payload);
			else await api.post(`/Training_holiday/training`, {
				...payload,
				status: "Scheduled"
			});
			setNotice({
				severity: "success",
				text: programmeEditor?.mode === "edit" ? "Training programme updated." : "Training programme added."
			});
			setProgrammeEditor(null);
			setProgrammeForm(emptyProgrammeForm);
			await fetchTraining();
		} catch (err) {
			setProgrammeError(err?.response?.data?.detail || err?.message || "The programme could not be saved.");
		} finally {
			setProgrammeBusy(false);
		}
	};
	const deleteProgramme = async () => {
		if (programmeBusy || programmeEditor?.mode !== "edit") return;
		if (!window.confirm(`Delete the training programme "${programmeForm.trainingName}"? Existing nominations are not removed automatically.`)) return;
		setProgrammeBusy(true);
		setProgrammeError("");
		try {
			await api.delete(`/Training_holiday/training/${programmeEditor.id}`);
			setNotice({
				severity: "success",
				text: "Training programme deleted."
			});
			setProgrammeEditor(null);
			setProgrammeForm(emptyProgrammeForm);
			if (trainingList.find((entry) => entry.id === programmeEditor.id)?.trainingName === selectedTraining) setSelectedTraining("");
			await fetchTraining();
		} catch (err) {
			setProgrammeError(err?.response?.data?.detail || err?.message || "The programme could not be deleted.");
		} finally {
			setProgrammeBusy(false);
		}
	};
	const editProgrammeFromCard = (item, event) => {
		event?.stopPropagation?.();
		openProgrammeEditor(item);
	};
	const openSportsEditor = (defaultDate = "") => {
		setSportsError("");
		setSportsForm({
			name: "",
			venue: "",
			startDate: defaultDate,
			endDate: defaultDate,
			description: ""
		});
		setSportsEditor({ defaultDate: defaultDate || "" });
	};
	const saveSportsEvent = async () => {
		if (sportsBusy) return;
		setSportsError("");
		if (!sportsForm.name.trim()) {
			setSportsError("Sports event name is required.");
			return;
		}
		if (!sportsForm.startDate || !sportsForm.endDate || sportsForm.endDate < sportsForm.startDate) {
			setSportsError("Provide valid start and end dates (end must not be before start).");
			return;
		}
		setSportsBusy(true);
		try {
			await api.post("/sports/events", sportsForm);
			setNotice({
				severity: "success",
				text: "Sports event added to the calendar. Employees can now apply against it."
			});
			setSportsEditor(null);
			setSportsForm(emptySportsForm);
		} catch (err) {
			setSportsError(err?.response?.data?.detail || err?.message || "The sports event could not be saved.");
		} finally {
			setSportsBusy(false);
		}
	};
	const generateDates = (start, end) => {
		let list = [];
		let s = new Date(start);
		let e = new Date(end);
		s.setDate(s.getDate() - 1);
		e.setDate(e.getDate() + 1);
		while (s <= e) {
			list.push(s.toISOString().split("T")[0]);
			s.setDate(s.getDate() + 1);
		}
		return list;
	};
	const fetchCalendarDuty = async (trainingName, fallbackStartDate = "", fallbackEndDate = "", openDialog = true) => {
		const trainingObj = trainingList.find((t) => t.trainingName === trainingName) || (fallbackStartDate ? {
			trainingName,
			startDate: fallbackStartDate,
			endDate: fallbackEndDate || fallbackStartDate
		} : null);
		if (!trainingObj) return;
		const res = await api.get(`/training-assign/calendar/${trainingObj.startDate}/${trainingObj.endDate}`);
		setCalendarData(res.data);
		setCalendarDates(generateDates(trainingObj.startDate, trainingObj.endDate));
		setSelectedEmployees([]);
		try {
			const dRes = await api.get("/training-assign/denials", { params: { trainingName } });
			setTrainingDenials(Array.isArray(dRes.data) ? dRes.data : []);
		} catch {
			setTrainingDenials([]);
		}
		setEmployeeTypeFilter("All");
		setDepartmentFilter("All");
		if (openDialog) setCalendarOpen(true);
	};
	const openDenialDialog = (emp) => {
		setDenialDialog(emp);
		setDenialReason("");
		setDenialFile(null);
	};
	const submitTrainingDenial = async () => {
		if (!denialDialog || !denialReason.trim()) {
			setNotice({
				severity: "warning",
				text: "Please enter the denial reason."
			});
			return;
		}
		const trainingObj = trainingList.find((t) => t.trainingName === selectedTraining) || {};
		setDenialSaving(true);
		try {
			const fd = new FormData();
			fd.append("employeeId", denialDialog.employeeId);
			fd.append("trainingName", selectedTraining);
			fd.append("trainingId", trainingObj.id || trainingObj._id || "");
			fd.append("startDate", trainingObj.startDate || calendarDates[0] || "");
			fd.append("endDate", trainingObj.endDate || calendarDates[calendarDates.length - 1] || "");
			fd.append("financialYear", selectedFY || "");
			fd.append("reason", denialReason.trim());
			if (denialFile) fd.append("file", denialFile);
			await api.post("/training-assign/denial", fd, { headers: { "Content-Type": "multipart/form-data" } });
			setNotice({
				severity: "success",
				text: `Training denial registered for ${denialDialog.name || denialDialog.employeeId}.`
			});
			setDenialDialog(null);
			const dRes = await api.get("/training-assign/denials", { params: { trainingName: selectedTraining } });
			setTrainingDenials(Array.isArray(dRes.data) ? dRes.data : []);
		} catch (err) {
			setNotice({
				severity: "error",
				text: err?.response?.data?.detail || "Could not register training denial."
			});
		} finally {
			setDenialSaving(false);
		}
	};
	const openDenialProof = async (denialId) => {
		try {
			const res = await api.get(`/training-assign/denials/proof/${denialId}`, { responseType: "blob" });
			const blobUrl = URL.createObjectURL(res.data);
			window.open(blobUrl, "_blank", "noopener,noreferrer");
		} catch (err) {
			setNotice({
				severity: "error",
				text: err?.response?.data?.detail || "Could not open supporting document."
			});
		}
	};
	const removeTrainingDenial = async (denialId) => {
		if (!window.confirm("Remove this training denial record?")) return;
		try {
			await api.delete(`/training-assign/denials/${denialId}`);
			setTrainingDenials((prev) => prev.filter((d) => d.id !== denialId));
			setNotice({
				severity: "success",
				text: "Training denial record removed."
			});
		} catch (err) {
			setNotice({
				severity: "error",
				text: err?.response?.data?.detail || "Could not remove denial record."
			});
		}
	};
	const nominateTraining = async () => {
		try {
			const trainingObj = trainingList.find((t) => t.trainingName === selectedTraining);
			await api.post("/training-assign/nominate", {
				date: trainingObj.startDate,
				startDate: trainingObj.startDate,
				endDate: trainingObj.endDate,
				trainingName: selectedTraining,
				trainingLocation: trainingObj.location || "",
				requestType: "Assigned",
				employees: selectedEmployees
			});
			setCalendarOpen(false);
			setSelectedEmployees([]);
			setNotice({
				severity: "success",
				text: "Training nomination sent directly to HR for final approval."
			});
			fetchPending();
			fetchHistory();
		} catch (err) {
			setNotice({
				severity: "error",
				text: err?.response?.data?.detail || err?.message || "Training nomination could not be saved."
			});
		}
	};
	const openTrainingDelegation = async () => {
		setDelegationOpen(true);
		setDelegationLoading(true);
		try {
			const res = await api.get("/training-assign/delegation");
			setDelegationRows(res.data || []);
		} catch (err) {
			setNotice({
				severity: "error",
				text: err?.response?.data?.detail || "Delegation list could not be loaded."
			});
		} finally {
			setDelegationLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (!canViewTrainingPage || embeddedReport) return;
		api.get("/training-assign/nomination-access").then((res) => {
			setCanAssignTraining(Boolean(res.data?.canAssign));
			setCanDelegateTraining(Boolean(res.data?.canDelegate));
		}).catch(() => {});
	}, [canViewTrainingPage]);
	const toggleTrainingDelegation = async (row) => {
		try {
			await api.post("/training-assign/delegation", {
				employeeId: row.employeeId,
				enabled: !row.delegated
			});
			setDelegationRows((current) => current.map((item) => item.employeeId === row.employeeId ? {
				...item,
				delegated: !row.delegated,
				hasNominationWrite: !row.delegated || item.hasNominationWrite
			} : item));
			setNotice({
				severity: "success",
				text: !row.delegated ? `Nomination power delegated to ${row.name}.` : `Delegation withdrawn from ${row.name}.`
			});
		} catch (err) {
			setNotice({
				severity: "error",
				text: err?.response?.data?.detail || "Delegation could not be updated."
			});
		}
	};
	const requestOwnTraining = async () => {
		const trainingObj = trainingList.find((item) => item.trainingName === requestedTraining);
		const actorId = String(user?.employeeId || user?.userId || "").trim();
		const targetId = initialEmployeeId || actorId;
		if (!trainingObj || !targetId || requestSaving) return;
		setRequestSaving(true);
		try {
			await api.post("/training-assign/nominate", {
				date: trainingObj.startDate,
				startDate: trainingObj.startDate,
				endDate: trainingObj.endDate,
				trainingName: trainingObj.trainingName,
				trainingLocation: trainingObj.location || "",
				requestType: targetId === actorId ? "Self Request" : "Assigned",
				employees: [targetId]
			});
			setRequestedTraining("");
			setNotice({
				severity: "success",
				text: "Training request submitted for approval."
			});
			await Promise.all([fetchPending(), fetchHistory()]);
			onRequestSubmitted?.();
		} catch (err) {
			setNotice({
				severity: "error",
				text: err?.response?.data?.detail || err?.message || "Training request could not be submitted."
			});
		} finally {
			setRequestSaving(false);
		}
	};
	const trainingLineColor = (value) => {
		const palette = [
			"#7C3AED",
			"#DB2777",
			"#0284C7",
			"#EA580C",
			"#0F766E",
			"#4F46E5",
			"#B45309"
		];
		const textValue = String(value || "Training");
		return palette[Array.from(textValue).reduce((total, char) => total * 31 + char.charCodeAt(0) >>> 0, 0) % palette.length];
	};
	const activeTrainingProgrammes = (0, import_react.useMemo)(() => (trainingList || []).filter((item) => ![
		"inactive",
		"cancelled",
		"deleted"
	].includes(String(item.status || "").toLowerCase())).filter((item) => item.startDate && (item.endDate || item.startDate)), [trainingList]);
	const assignCalendarDays = (0, import_react.useMemo)(() => {
		const [year, month] = assignCalendarMonth.split("-").map(Number);
		if (!year || !month) return [];
		const firstDay = new Date(year, month - 1, 1);
		const gridStart = new Date(year, month - 1, 1 - firstDay.getDay());
		return Array.from({ length: 42 }, (_, index) => {
			const date = new Date(gridStart);
			date.setDate(gridStart.getDate() + index);
			const dateValue = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
			return {
				date: dateValue,
				day: date.getDate(),
				currentMonth: date.getMonth() === month - 1,
				today: dateValue === (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
				programmes: activeTrainingProgrammes.filter((item) => dateValue >= item.startDate && dateValue <= (item.endDate || item.startDate))
			};
		});
	}, [activeTrainingProgrammes, assignCalendarMonth]);
	const selectedTrainingProgramme = (0, import_react.useMemo)(() => (trainingList || []).find((item) => item.trainingName === selectedTraining) || null, [trainingList, selectedTraining]);
	(0, import_react.useEffect)(() => {
		if (selectedTrainingProgramme && canAssignTraining) fetchCalendarDuty(selectedTrainingProgramme.trainingName, selectedTrainingProgramme.startDate, selectedTrainingProgramme.endDate, false);
	}, [selectedTrainingProgramme?.trainingName, canAssignTraining]);
	const nominatedEmployeesByDate = (0, import_react.useMemo)(() => {
		const result = {};
		Object.values(calendarData).forEach((employees) => (employees || []).forEach((employee) => Object.entries(employee.duties || {}).forEach(([date, duty]) => {
			(duty?.trainingLines || []).forEach((line) => {
				if (!selectedTraining || line.trainingName !== selectedTraining) return;
				result[date] ||= [];
				if (!result[date].some((item) => item.employeeId === employee.employeeId && item.id === line.id)) result[date].push({
					employeeId: employee.employeeId,
					name: employee.name,
					id: line.id,
					status: line.status,
					canEdit: line.canEdit,
					startDate: line.startDate,
					endDate: line.endDate
				});
			});
		})));
		return result;
	}, [calendarData, selectedTraining]);
	const nominatedEmployeesForSelectedTraining = (0, import_react.useMemo)(() => {
		const result = [];
		Object.values(nominatedEmployeesByDate).flat().forEach((person) => {
			if (!result.some((item) => item.employeeId === person.employeeId && item.id === person.id)) result.push(person);
		});
		return result;
	}, [nominatedEmployeesByDate]);
	const availableDepartments = (0, import_react.useMemo)(() => Array.from(new Set(Object.values(calendarData).flat().map((employee) => employee.organization).filter(Boolean))).sort(), [calendarData]);
	const moveAssignCalendarMonth = (offset) => {
		const [year, month] = assignCalendarMonth.split("-").map(Number);
		const next = new Date(year, month - 1 + offset, 1);
		setAssignCalendarMonth(`${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}`);
	};
	const assignCalendarMonthLabel = (0, import_react.useMemo)(() => {
		const [year, month] = assignCalendarMonth.split("-").map(Number);
		return new Intl.DateTimeFormat("en-IN", {
			month: "long",
			year: "numeric"
		}).format(new Date(year, month - 1, 1));
	}, [assignCalendarMonth]);
	const fetchPending = async () => {
		try {
			const fetchedRows = (await api.get("/training-assign/pending")).data || [];
			const rows = embeddedApproval && initialApprovalId ? fetchedRows.filter((row) => row.id === initialApprovalId) : fetchedRows;
			setPendingList(rows);
			if (embeddedApproval) setSelectedRows(rows.length === 1 && rows[0].canApprove ? [rows[0].id] : []);
			setReplacementChoices((current) => {
				const next = {};
				rows.forEach((row) => {
					next[row.id] = current[row.id] || {
						replacementRequired: Boolean(row.replacementRequired),
						replacementEmployeeId: row.replacementEmployee?.employeeId || "",
						assignActingSIC: Boolean(row.actingSICEmployee?.employeeId),
						actingSICEmployeeId: row.actingSICEmployee?.employeeId || ""
					};
				});
				return next;
			});
		} catch (err) {
			console.error(err);
		}
	};
	(0, import_react.useEffect)(() => {
		if (!embeddedReport) fetchPending();
	}, [embeddedReport]);
	const loadReplacementCandidates = async (row) => {
		if (replacementCandidates[row.id] || candidateLoading[row.id]) return;
		setCandidateLoading((current) => ({
			...current,
			[row.id]: true
		}));
		try {
			const res = await api.get(`/training-assign/replacement-candidates/${row.id}`);
			setReplacementCandidates((current) => ({
				...current,
				[row.id]: res.data?.candidates || []
			}));
		} catch (err) {
			setNotice({
				severity: "error",
				text: err?.response?.data?.detail || "Replacement candidates could not be loaded."
			});
		} finally {
			setCandidateLoading((current) => ({
				...current,
				[row.id]: false
			}));
		}
	};
	const updateReplacementChoice = (row, field, value) => {
		setReplacementChoices((current) => ({
			...current,
			[row.id]: {
				replacementRequired: false,
				replacementEmployeeId: "",
				assignActingSIC: false,
				actingSICEmployeeId: "",
				...current[row.id] || {},
				[field]: value
			}
		}));
	};
	const approveTraining = async () => {
		try {
			await api.post("/training-assign/approve", {
				ids: selectedRows,
				replacementDecisions: selectedRows.map((id) => ({
					id,
					...replacementChoices[id] || {}
				}))
			});
			setSelectedRows([]);
			setNotice({
				severity: "success",
				text: "Selected request approved and forwarded to the next stage, or completed if this was the final stage."
			});
			await Promise.all([fetchPending(), fetchHistory()]);
			onApprovalChanged?.();
		} catch (err) {
			setNotice({
				severity: "error",
				text: err?.response?.data?.detail || err?.message || "Training approval could not be completed."
			});
		}
	};
	const rejectTraining = async () => {
		const reason = window.prompt("Reason for rejecting the selected training request(s):", "");
		if (reason === null) return;
		try {
			await api.post("/training-assign/reject", {
				ids: selectedRows,
				reason: reason.trim() || "Not approved"
			});
			setSelectedRows([]);
			setNotice({
				severity: "success",
				text: "Selected training request(s) rejected."
			});
			await Promise.all([fetchPending(), fetchHistory()]);
			onApprovalChanged?.();
		} catch (err) {
			setNotice({
				severity: "error",
				text: err?.response?.data?.detail || err?.message || "Training rejection could not be completed."
			});
		}
	};
	const fetchHistory = async () => {
		const request = ++historyRequest.current;
		setHistoryBusy(true);
		setHistoryError("");
		try {
			const [res, programmeRes] = await Promise.all([api.get("/training-assign/history", { params: { financialYear: historyFY } }), historyFY ? api.get(`/Training_holiday/training/${historyFY}`) : Promise.resolve({ data: [] })]);
			if (request !== historyRequest.current) return;
			setHistory(res.data || []);
			setMatrixTrainingList(programmeRes.data || []);
		} catch (error) {
			if (request === historyRequest.current) setHistoryError(error.response?.data?.detail || "Unable to load nomination history");
		} finally {
			if (request === historyRequest.current) setHistoryBusy(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (canViewTrainingPage) fetchHistory();
	}, [
		historyFY,
		selectedFY,
		canViewTrainingPage,
		reportRefresh
	]);
	const visibleHistory = history.filter((row) => `${row.employeeName || ""} ${row.employeeId || ""} ${row.groupName || ""}`.toLowerCase().includes(historyEmployee.toLowerCase()));
	const trainingHistory = (0, import_react.useMemo)(() => (history || []).filter((row) => (row.workflowKind || "Training") === "Training"), [history]);
	const matrixStatuses = (0, import_react.useMemo)(() => Array.from(new Set(trainingHistory.map((row) => row.status).filter(Boolean))).sort(), [trainingHistory]);
	const nominationMatrix = (0, import_react.useMemo)(() => {
		const rows = matrixStatus === "All" ? trainingHistory : trainingHistory.filter((row) => row.status === matrixStatus);
		const nominatedProgrammeNames = new Set(trainingHistory.map((row) => row.trainingName || "Unnamed training"));
		const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
		const zeroNominationUpcoming = matrixTrainingList.filter((programme) => {
			const name = programme.trainingName || "Unnamed training";
			return Boolean(programme.startDate && programme.startDate >= today && !nominatedProgrammeNames.has(name));
		}).sort((a, b) => String(a.startDate || "").localeCompare(String(b.startDate || "")) || String(a.trainingName || "").localeCompare(String(b.trainingName || "")));
		const zeroNominationUpcomingNames = Array.from(new Set(zeroNominationUpcoming.map((programme) => programme.trainingName || "Unnamed training")));
		const zeroNominationUpcomingSet = new Set(zeroNominationUpcomingNames);
		const nominatedProgrammes = Array.from(new Set(rows.map((row) => row.trainingName || "Unnamed training"))).filter((name) => !zeroNominationUpcomingSet.has(name)).sort((a, b) => a.localeCompare(b));
		const programmes = [...zeroNominationUpcomingNames, ...nominatedProgrammes];
		const programmeDetails = Object.fromEntries(matrixTrainingList.map((programme) => [programme.trainingName || "Unnamed training", programme]));
		const employees = /* @__PURE__ */ new Map();
		const duration = (row) => {
			const importedDays = Number(row.trainingDays || 0);
			if (importedDays > 0) return importedDays;
			const start = /* @__PURE__ */ new Date(`${row.startDate || row.trainingDate}T00:00:00Z`);
			const end = /* @__PURE__ */ new Date(`${row.endDate || row.startDate || row.trainingDate}T00:00:00Z`);
			if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
			return Math.max(1, Math.floor((end - start) / 864e5) + 1);
		};
		rows.forEach((row) => {
			const employeeKey = row.employeeId || row.employeeName || "Unknown employee";
			if (!employees.has(employeeKey)) employees.set(employeeKey, {
				employeeId: row.employeeId || "-",
				employeeName: row.employeeName || row.employeeId || "Unknown employee",
				designation: row.employeeDesignation || "-",
				employeeType: row.employeeType || "-",
				groupName: row.groupName || "-",
				cells: {},
				total: 0,
				approved: 0,
				pending: 0,
				rejected: 0,
				approvedDays: 0
			});
			const employee = employees.get(employeeKey);
			const programme = row.trainingName || "Unnamed training";
			employee.cells[programme] = [...employee.cells[programme] || [], row];
			employee.total += 1;
			if (row.status === "Approved") {
				employee.approved += 1;
				employee.approvedDays += duration(row);
			} else if (["Rejected", "Cancelled"].includes(row.status)) employee.rejected += 1;
			else employee.pending += 1;
		});
		return {
			programmes,
			programmeDetails,
			zeroNominationUpcomingNames,
			employees: Array.from(employees.values()).sort((a, b) => a.employeeName.localeCompare(b.employeeName)),
			nominationCount: rows.length,
			approvedCount: rows.filter((row) => row.status === "Approved").length
		};
	}, [
		trainingHistory,
		matrixStatus,
		matrixTrainingList
	]);
	const exportNominationMatrix = () => {
		const csvCell = (value) => `"${String(value ?? "").replace(/"/g, "\"\"")}"`;
		const lines = [[
			"Employee ID",
			"Employee Name",
			"Designation",
			"Employee Type",
			"Group",
			...nominationMatrix.programmes,
			"Total Nominations",
			"Approved",
			"Pending",
			"Rejected / Cancelled",
			"Approved Training Days"
		].map(csvCell).join(",")];
		nominationMatrix.employees.forEach((employee) => {
			const programmeCells = nominationMatrix.programmes.map((programme) => (employee.cells[programme] || []).map((item) => {
				const period = item.startDate === item.endDate || !item.endDate ? item.startDate || item.trainingDate || item.financialYear || "FY only" : `${item.startDate} to ${item.endDate}`;
				return `${item.status} (${period})`;
			}).join("; "));
			lines.push([
				employee.employeeId,
				employee.employeeName,
				employee.designation,
				employee.employeeType,
				employee.groupName,
				...programmeCells,
				employee.total,
				employee.approved,
				employee.pending,
				employee.rejected,
				employee.approvedDays
			].map(csvCell).join(","));
		});
		const blob = new Blob([`\uFEFF${lines.join("\r\n")}`], { type: "text/csv;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `training_nomination_matrix_${historyFY || "all"}.csv`;
		document.body.appendChild(link);
		link.click();
		link.remove();
		URL.revokeObjectURL(url);
	};
	const fetchMyApprovedTraining = async () => {
		try {
			const res = await api.get("/training-assign/my-approved");
			setMyApprovedTraining(res.data || []);
		} catch (err) {
			console.error(err);
		}
	};
	(0, import_react.useEffect)(() => {
		if (!embeddedReport) fetchMyApprovedTraining();
	}, [embeddedReport]);
	const requestAdjacentOff = async (row) => {
		const choice = myOffChoices[row.id] || {
			before: false,
			after: false
		};
		try {
			await api.post(`/training-assign/request-adjacent-off/${row.id}`, choice);
			setNotice({
				severity: "success",
				text: "Adjacent OFF request sent through your reporting hierarchy."
			});
			setMyOffChoices((current) => ({
				...current,
				[row.id]: {
					before: false,
					after: false
				}
			}));
			await Promise.all([fetchMyApprovedTraining(), fetchPending()]);
		} catch (err) {
			setNotice({
				severity: "error",
				text: err?.response?.data?.detail || err?.message || "Adjacent OFF request could not be submitted."
			});
		}
	};
	const trainingSectionMeta = {
		holiday: {
			title: "Holiday event master",
			subtitle: "Create and maintain the published holiday calendar.",
			accent: "#6D28D9"
		},
		training: {
			title: "Training event master",
			subtitle: "Create and maintain programmes available for nomination.",
			accent: "#0F766E"
		},
		request: {
			title: "Apply for training",
			subtitle: "Request an available programme through your configured approval route.",
			accent: "#7C3AED"
		},
		assign: {
			title: "Assign training",
			subtitle: "Nominate an eligible employee for an available programme.",
			accent: "#17876D"
		},
		mytraining: {
			title: "My approved training",
			subtitle: "Review approved programmes and request an adjacent roster OFF where applicable.",
			accent: "#047857"
		},
		pending: {
			title: isTrainingHR ? "Training final approval" : "Training approval inbox",
			subtitle: isTrainingHR ? "Complete HR review for nominations across departments." : "Review nominations currently assigned to you.",
			accent: "#D97706",
			count: pendingList.length
		},
		history: {
			title: "Training nomination history",
			subtitle: "Review nomination records and the training coverage matrix.",
			accent: "#4338CA"
		}
	};
	const currentTrainingSection = trainingSectionMeta[activeSection] || trainingSectionMeta.request;
	const renderRequestForm = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			p: 3,
			borderRadius: 3,
			border: "1px solid #DDD6FE",
			background: "linear-gradient(135deg,#FFFFFF,#F5F3FF)"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				variant: "h6",
				sx: {
					fontWeight: 900,
					color: "#5B21B6"
				},
				children: "Request an available training"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
				variant: "body2",
				color: "text.secondary",
				sx: {
					mt: .5,
					mb: 2.5
				},
				children: [
					"For ",
					initialEmployeeName || user?.name || "you",
					initialEmployeeId ? ` (${initialEmployeeId})` : "",
					". Programme dates apply. Your request follows the configured approval route."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
				container: true,
				spacing: 2,
				alignItems: "center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
					item: true,
					xs: 12,
					md: 7,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						select: true,
						fullWidth: true,
						label: "Training programme",
						value: requestedTraining,
						onChange: (event) => setRequestedTraining(event.target.value),
						children: trainingList.filter((item) => ![
							"inactive",
							"cancelled",
							"deleted"
						].includes(String(item.status || "").toLowerCase()) && (!item.endDate || item.endDate >= (/* @__PURE__ */ new Date()).toISOString().slice(0, 10))).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
							value: item.trainingName,
							children: [
								item.trainingName,
								" · ",
								item.startDate,
								" to ",
								item.endDate,
								item.location ? ` · ${item.location}` : ""
							]
						}, item.id))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
					item: true,
					xs: 12,
					md: 3,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						fullWidth: true,
						variant: "contained",
						disabled: !requestedTraining || requestSaving,
						onClick: requestOwnTraining,
						sx: {
							height: 56,
							borderRadius: 2,
							background: "#6D28D9",
							fontWeight: 900,
							"&:hover": { background: "#5B21B6" }
						},
						children: requestSaving ? "Submitting…" : "Submit request"
					})
				})]
			})
		]
	});
	if (!embeddedReport && !embeddedRequest && !embeddedApproval && requestedSection === "history") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		replace: true,
		to: "/crew/reports?tab=training-matrix"
	});
	if (embeddedReport && !canViewTrainingPage) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
		severity: "info",
		children: "Training report access is restricted for your account."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			p: embeddedReport || embeddedRequest || embeddedApproval ? 0 : activeSection === "history" ? 1.5 : 3,
			background: embeddedReport || embeddedRequest || embeddedApproval ? "transparent" : "#f4f6fb",
			minHeight: embeddedRequest || embeddedApproval || activeSection === "history" ? 0 : "100vh"
		},
		children: [
			!embeddedReport && !embeddedRequest && !embeddedApproval && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: { mb: 2 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkflowHeader, {
					title: currentTrainingSection.title,
					subtitle: currentTrainingSection.subtitle,
					accent: currentTrainingSection.accent,
					count: currentTrainingSection.count
				})
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: notice.severity,
				onClose: () => setNotice(null),
				sx: { mb: 2 },
				children: notice.text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "holiday",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "training-workspace-holiday",
					sx: { scrollMarginTop: 110 },
					children: canViewTrainingPage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Accordion, {
						defaultExpanded: true,
						sx: {
							borderRadius: 3,
							boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
							overflow: "hidden",
							mb: 4
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionSummary, {
							expandIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpandMore_default, {}),
							sx: {
								background: "linear-gradient(90deg,#4f6df5,#6f86ff)",
								color: "white",
								px: 3
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "h6",
								fontWeight: 600,
								children: "Holiday Master"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionDetails, {
							sx: { backgroundColor: "#f8f9fc" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								elevation: 0,
								sx: {
									p: 3,
									borderRadius: 2,
									backgroundColor: "white"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
									container: true,
									spacing: 2,
									alignItems: "center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
											item: true,
											xs: 2,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												select: true,
												label: "Year",
												disabled: !canManageTraining,
												fullWidth: true,
												value: selectedYear,
												onChange: (e) => setSelectedYear(e.target.value),
												children: years.map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
													value: y,
													children: y
												}, y))
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
											item: true,
											xs: 3,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												type: "date",
												disabled: !canManageTraining,
												fullWidth: true,
												value: holiday.date,
												onChange: (e) => setHoliday({
													...holiday,
													date: e.target.value
												})
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
											item: true,
											xs: 3,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												label: "Holiday Name",
												disabled: !canManageTraining,
												fullWidth: true,
												value: holiday.holidayName,
												onChange: (e) => setHoliday({
													...holiday,
													holidayName: e.target.value
												})
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
											item: true,
											xs: 3,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												label: "Hindi Name",
												disabled: !canManageTraining,
												fullWidth: true,
												value: holiday.holidayNameHindi,
												onChange: (e) => setHoliday({
													...holiday,
													holidayNameHindi: e.target.value
												})
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
											item: true,
											xs: 1,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "contained",
												disabled: !canManageTraining,
												fullWidth: true,
												sx: {
													height: 56,
													fontWeight: 600,
													borderRadius: 2
												},
												onClick: saveHoliday,
												children: "ADD"
											})
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									sx: { mt: 4 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										sx: { backgroundColor: "#eef1ff" },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontWeight: 600 },
												children: "Date"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontWeight: 600 },
												children: "Name"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontWeight: 600 },
												children: "Hindi"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: holidayList.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										hover: true,
										sx: { "&:nth-of-type(odd)": { backgroundColor: "#fafbff" } },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: h.date }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: h.holidayName }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: h.holidayNameHindi })
										]
									}, h.id)) })]
								})]
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "training",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "training-workspace-training",
					sx: { scrollMarginTop: 110 },
					children: canViewTrainingPage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Accordion, {
						defaultExpanded: true,
						sx: {
							borderRadius: 3,
							boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
							overflow: "hidden",
							mb: 4
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionSummary, {
							expandIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpandMore_default, {}),
							sx: {
								background: "linear-gradient(90deg,#0ea5e9,#38bdf8)",
								color: "white",
								px: 3
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "h6",
								fontWeight: 600,
								children: "Training Master"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionDetails, {
							sx: { backgroundColor: "#f8fbff" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								elevation: 0,
								sx: {
									p: 3,
									borderRadius: 2
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
									container: true,
									spacing: 2,
									alignItems: "center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
											item: true,
											xs: 12,
											md: 2.5,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												select: true,
												label: "Financial Year",
												fullWidth: true,
												value: selectedFY,
												onChange: (e) => setSelectedFY(e.target.value),
												children: financialYears.map((fy) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
													value: fy,
													children: fy
												}, fy))
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
											item: true,
											xs: 3,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												label: "Training",
												disabled: !canManageTrainingPrograms,
												fullWidth: true,
												value: training.trainingName,
												onChange: (e) => setTraining({
													...training,
													trainingName: e.target.value
												})
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
											item: true,
											xs: 12,
											md: 2.5,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												label: "Location",
												disabled: !canManageTrainingPrograms,
												fullWidth: true,
												value: training.location,
												onChange: (e) => setTraining({
													...training,
													location: e.target.value
												})
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
											item: true,
											xs: 6,
											md: 1.5,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												type: "date",
												label: "Start date",
												InputLabelProps: { shrink: true },
												disabled: !canManageTrainingPrograms,
												fullWidth: true,
												value: training.startDate,
												onChange: (e) => setTraining({
													...training,
													startDate: e.target.value
												})
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
											item: true,
											xs: 6,
											md: 1.5,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												type: "date",
												label: "End date",
												InputLabelProps: { shrink: true },
												disabled: !canManageTrainingPrograms,
												fullWidth: true,
												value: training.endDate,
												onChange: (e) => setTraining({
													...training,
													endDate: e.target.value
												})
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
											item: true,
											xs: 12,
											md: 1,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "contained",
												disabled: !canManageTrainingPrograms,
												fullWidth: true,
												sx: {
													height: 56,
													borderRadius: 2,
													fontWeight: 600
												},
												onClick: saveTraining,
												children: editingTrainingId ? "UPDATE" : "ADD"
											}), editingTrainingId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												fullWidth: true,
												sx: { mt: .5 },
												onClick: cancelTrainingEdit,
												children: "Cancel"
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									sx: { mt: 4 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										sx: { backgroundColor: "#e0f2fe" },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontWeight: 600 },
												children: "Training"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontWeight: 600 },
												children: "Location"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontWeight: 600 },
												children: "Start"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontWeight: 600 },
												children: "End"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontWeight: 600 },
												children: "Action"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: trainingList.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										hover: true,
										sx: {
											backgroundColor: (t.unmatchedEmployees || []).length ? "#FFF1F2" : void 0,
											"&:nth-of-type(odd)": { backgroundColor: (t.unmatchedEmployees || []).length ? "#FFE4E6" : "#f9fcff" }
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 13,
													fontWeight: 750
												},
												children: t.trainingName
											}), (t.unmatchedEmployees || []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
												title: `Employee not found: ${t.unmatchedEmployees.map((item) => item.name || item.employeeName || item).join(", ")}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: `${t.unmatchedEmployees.length} employee assignment(s) pending`,
													sx: {
														mt: .6,
														height: 22,
														background: "#DC2626",
														color: "#FFF",
														fontSize: 10,
														fontWeight: 900
													}
												})
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: t.location || "-" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: t.startDate || (t.historicalImport ? t.financialYear || "FY only" : "-") }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: t.endDate || (t.durationDays ? `${t.durationDays} day(s)` : "-") }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "outlined",
												disabled: !canManageTrainingPrograms,
												onClick: () => editTraining(t),
												children: "Edit dates/location"
											}) })
										]
									}, t.id)) })]
								})]
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "request",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "training-workspace-request",
					sx: { scrollMarginTop: 110 },
					children: embeddedRequest ? renderRequestForm() : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						elevation: 0,
						sx: {
							p: 3,
							mb: 4,
							borderRadius: 3,
							border: "1px solid #DDD6FE",
							background: "linear-gradient(135deg,#FFFFFF,#F5F3FF)",
							display: "grid",
							gap: 1.5
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "h6",
								sx: {
									fontWeight: 900,
									color: "#5B21B6"
								},
								children: "Apply for training"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "body2",
								color: "text.secondary",
								children: "Open the training request popup — the same minimal flow used from the duty calendar."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
								direction: "row",
								spacing: 1,
								useFlexGap: true,
								flexWrap: "wrap",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "contained",
									onClick: () => setRequestPopupOpen(true),
									sx: {
										textTransform: "none",
										fontWeight: 900,
										background: "#6D28D9",
										"&:hover": { background: "#5B21B6" }
									},
									children: "Apply for training"
								})
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "assign",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "training-workspace-assign",
					sx: { scrollMarginTop: 110 },
					children: canAssignTraining && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						elevation: 0,
						sx: {
							mb: 4,
							borderRadius: 3,
							border: "1px solid #D9E7F5",
							overflow: "hidden",
							boxShadow: "0 12px 34px rgba(15,23,42,.08)"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								px: {
									xs: 2,
									md: 2.5
								},
								py: 2,
								color: "#FFFFFF",
								background: "linear-gradient(105deg,#064E3B 0%,#0F766E 62%,#10B981 100%)",
								display: "flex",
								justifyContent: "space-between",
								alignItems: {
									xs: "flex-start",
									md: "center"
								},
								gap: 2,
								flexDirection: {
									xs: "column",
									md: "row"
								}
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "flex",
									alignItems: "center",
									gap: 1.2
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										width: 42,
										height: 42,
										borderRadius: 2.5,
										display: "grid",
										placeItems: "center",
										background: "rgba(255,255,255,.15)"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 22 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 19,
										fontWeight: 950
									},
									children: "Training calendar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11.5,
										color: "rgba(255,255,255,.82)"
									},
									children: "Select a programme directly from its date to assign employees, edit it, or add sports & nominations."
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								alignItems: "center",
								flexWrap: "wrap",
								children: [
									canManageTrainingPrograms && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "contained",
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 16 }),
										onClick: () => openProgrammeEditor(null, (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)),
										sx: {
											background: "#FFFFFF",
											color: "#0F766E",
											textTransform: "none",
											fontWeight: 900,
											"&:hover": { background: "rgba(255,255,255,.9)" }
										},
										children: "Add programme"
									}),
									canManageSportsEvents && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outlined",
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Medal, { size: 16 }),
										onClick: () => openSportsEditor((/* @__PURE__ */ new Date()).toISOString().slice(0, 10)),
										sx: {
											color: "#FFF",
											borderColor: "rgba(255,255,255,.72)",
											textTransform: "none",
											fontWeight: 850,
											"&:hover": {
												borderColor: "#FFF",
												background: "rgba(255,255,255,.08)"
											}
										},
										children: "Add sports"
									}),
									canAssignTraining && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outlined",
										onClick: () => window.location.assign("/crew/reports?tab=training-matrix"),
										sx: {
											color: "#FFF",
											borderColor: "rgba(255,255,255,.72)",
											textTransform: "none",
											fontWeight: 850,
											"&:hover": {
												borderColor: "#FFF",
												background: "rgba(255,255,255,.08)"
											}
										},
										children: "Employee matrix"
									}),
									canDelegateTraining && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outlined",
										onClick: openTrainingDelegation,
										sx: {
											color: "#FFF",
											borderColor: "rgba(255,255,255,.72)",
											textTransform: "none",
											fontWeight: 850,
											"&:hover": {
												borderColor: "#FFF",
												background: "rgba(255,255,255,.08)"
											}
										},
										children: "Delegate power"
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "grid",
								gridTemplateColumns: {
									xs: "1fr",
									lg: "minmax(0,1fr) 285px"
								},
								minHeight: 650
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									p: {
										xs: 1.25,
										md: 2
									},
									minWidth: 0
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										mb: 1.5,
										display: "flex",
										alignItems: "center",
										justifyContent: "space-between",
										gap: 1,
										flexWrap: "wrap"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: .6,
										alignItems: "center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
												size: "small",
												onClick: () => moveAssignCalendarMonth(-1),
												sx: {
													border: "1px solid #CBD5E1",
													borderRadius: 2
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 18 })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													minWidth: 165,
													textAlign: "center",
													fontSize: 16,
													fontWeight: 950,
													color: "#0F172A"
												},
												children: assignCalendarMonthLabel
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
												size: "small",
												onClick: () => moveAssignCalendarMonth(1),
												sx: {
													border: "1px solid #CBD5E1",
													borderRadius: 2
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 18 })
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: 1,
										alignItems: "center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											type: "month",
											value: assignCalendarMonth,
											onChange: (event) => setAssignCalendarMonth(event.target.value),
											sx: {
												width: 155,
												"& .MuiOutlinedInput-root": { height: 38 }
											}
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "outlined",
											onClick: () => setAssignCalendarMonth((/* @__PURE__ */ new Date()).toISOString().slice(0, 7)),
											sx: {
												height: 38,
												textTransform: "none",
												fontWeight: 850
											},
											children: "Today"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "grid",
										gridTemplateColumns: "repeat(7,minmax(0,1fr))",
										borderTop: "1px solid #D9E2EC",
										borderLeft: "1px solid #D9E2EC",
										borderRadius: 2,
										overflow: "hidden"
									},
									children: [[
										"Sun",
										"Mon",
										"Tue",
										"Wed",
										"Thu",
										"Fri",
										"Sat"
									].map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											py: .8,
											borderRight: "1px solid #D9E2EC",
											borderBottom: "1px solid #D9E2EC",
											background: "#F1F5F9",
											textAlign: "center",
											color: "#475569",
											fontSize: 10.5,
											fontWeight: 950,
											textTransform: "uppercase",
											letterSpacing: .5
										},
										children: day
									}, day)), assignCalendarDays.map((day) => {
										const overflow = day.programmes.length > 3;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												position: "relative",
												minHeight: {
													xs: 94,
													md: 116
												},
												p: .7,
												borderRight: "1px solid #D9E2EC",
												borderBottom: "1px solid #D9E2EC",
												background: day.today ? "#EFF6FF" : day.currentMonth ? "#FFFFFF" : "#F8FAFC",
												opacity: day.currentMonth ? 1 : .58,
												overflow: "hidden",
												"&:hover .day-quick-add": { opacity: 1 }
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													mb: .45,
													display: "flex",
													justifyContent: "space-between",
													alignItems: "center"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
													sx: {
														width: 24,
														height: 24,
														borderRadius: "50%",
														display: "grid",
														placeItems: "center",
														background: day.today ? "#2563EB" : "transparent",
														color: day.today ? "#FFF" : "#334155",
														fontSize: 11,
														fontWeight: 950
													},
													children: day.day
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
													direction: "row",
													spacing: .3,
													alignItems: "center",
													children: [
														day.programmes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																fontSize: 8.5,
																color: "#64748B",
																fontWeight: 850
															},
															children: day.programmes.length
														}),
														canManageSportsEvents && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
															title: "Add sports event",
															arrow: true,
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
																className: "day-quick-add",
																size: "small",
																onClick: () => openSportsEditor(day.date),
																sx: {
																	opacity: 0,
																	p: .2,
																	transition: "opacity .12s ease",
																	color: "#6D28D9"
																},
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Medal, { size: 13 })
															})
														}),
														canManageTrainingPrograms && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
															title: "Add training programme",
															arrow: true,
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
																className: "day-quick-add",
																size: "small",
																onClick: () => openProgrammeEditor(null, day.date),
																sx: {
																	opacity: 0,
																	p: .2,
																	transition: "opacity .12s ease",
																	color: "#0F766E"
																},
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 13 })
															})
														})
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												spacing: .4,
												children: [day.programmes.slice(0, 3).map((item) => {
													const selected = selectedTraining === item.trainingName;
													const color = trainingLineColor(item.trainingName);
													const nomineeNames = selected ? (nominatedEmployeesByDate[day.date] || []).map((person) => person.name).filter(Boolean) : [];
													return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
														title: `${item.trainingName} · ${item.location || "Location not specified"} · ${item.startDate} to ${item.endDate || item.startDate}${canManageTrainingPrograms ? " · Click the pencil to edit" : ""}`,
														arrow: true,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
															sx: { position: "relative" },
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
																component: "button",
																type: "button",
																onClick: () => setSelectedTraining(item.trainingName),
																sx: {
																	width: "100%",
																	p: .55,
																	pr: canManageTrainingPrograms ? 2.4 : .55,
																	border: selected ? `2px solid ${color}` : `1px solid ${color}33`,
																	borderLeft: `4px solid ${color}`,
																	borderRadius: 1.2,
																	background: selected ? `${color}18` : `${color}0D`,
																	color: "#172033",
																	textAlign: "left",
																	cursor: "pointer",
																	overflow: "hidden",
																	"&:hover": {
																		background: `${color}20`,
																		transform: "translateY(-1px)"
																	},
																	transition: "all .12s ease"
																},
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																		sx: {
																			fontSize: 9.5,
																			fontWeight: 950,
																			lineHeight: 1.15,
																			overflow: "hidden",
																			textOverflow: "ellipsis",
																			whiteSpace: "nowrap"
																		},
																		children: item.trainingName
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																		sx: {
																			mt: .2,
																			fontSize: 8.2,
																			color: "#64748B",
																			fontWeight: 750,
																			overflow: "hidden",
																			textOverflow: "ellipsis",
																			whiteSpace: "nowrap"
																		},
																		children: item.location || "Place not specified"
																	}),
																	selected && nomineeNames.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
																		sx: {
																			mt: .35,
																			fontSize: 8,
																			color: "#047857",
																			fontWeight: 900,
																			overflow: "hidden",
																			textOverflow: "ellipsis",
																			whiteSpace: "nowrap"
																		},
																		children: [
																			nomineeNames.length,
																			" nominated · ",
																			nomineeNames.slice(0, 2).join(", "),
																			nomineeNames.length > 2 ? "…" : ""
																		]
																	})
																]
															}), canManageTrainingPrograms && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
																size: "small",
																onClick: (event) => editProgrammeFromCard(item, event),
																sx: {
																	position: "absolute",
																	top: 2,
																	right: 2,
																	p: .25,
																	color,
																	background: "rgba(255,255,255,.75)",
																	"&:hover": { background: "#FFFFFF" }
																},
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 11 })
															})]
														})
													}, `${day.date}-${item.id || item.trainingName}`);
												}), overflow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														pl: .5,
														fontSize: 8.5,
														color: "#475569",
														fontWeight: 900
													},
													children: [
														"+",
														day.programmes.length - 3,
														" more"
													]
												})]
											})]
										}, day.date);
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									p: 2,
									borderLeft: { lg: "1px solid #D9E2EC" },
									borderTop: {
										xs: "1px solid #D9E2EC",
										lg: 0
									},
									background: "linear-gradient(180deg,#F8FAFC,#FFFFFF)"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 12,
											fontWeight: 950,
											color: "#334155",
											textTransform: "uppercase",
											letterSpacing: .5
										},
										children: "Selected training"
									}),
									selectedTrainingProgramme ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
										variant: "outlined",
										sx: {
											mt: 1.2,
											p: 1.6,
											borderRadius: 2.5,
											borderColor: `${trainingLineColor(selectedTrainingProgramme.trainingName)}55`,
											borderTop: `5px solid ${trainingLineColor(selectedTrainingProgramme.trainingName)}`
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 15,
													fontWeight: 950,
													color: "#0F172A",
													lineHeight: 1.25
												},
												children: selectedTrainingProgramme.trainingName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												spacing: .8,
												sx: { mt: 1.3 },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
													direction: "row",
													spacing: .8,
													alignItems: "flex-start",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
														size: 15,
														color: "#64748B"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														sx: {
															fontSize: 11.5,
															fontWeight: 800,
															color: "#475569"
														},
														children: [
															selectedTrainingProgramme.startDate,
															" to ",
															selectedTrainingProgramme.endDate || selectedTrainingProgramme.startDate
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
													direction: "row",
													spacing: .8,
													alignItems: "flex-start",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
														size: 15,
														color: "#64748B"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 11.5,
															fontWeight: 800,
															color: "#475569"
														},
														children: selectedTrainingProgramme.location || "Place not specified"
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												fullWidth: true,
												variant: "contained",
												startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 16 }),
												onClick: () => fetchCalendarDuty(selectedTrainingProgramme.trainingName, selectedTrainingProgramme.startDate, selectedTrainingProgramme.endDate),
												sx: {
													mt: 1.7,
													py: 1,
													textTransform: "none",
													fontWeight: 950,
													borderRadius: 2,
													background: "#0F766E",
													"&:hover": { background: "#065F46" }
												},
												children: "Assign employees"
											}),
											canManageTrainingPrograms && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												fullWidth: true,
												variant: "outlined",
												startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 15 }),
												onClick: () => openProgrammeEditor(selectedTrainingProgramme),
												sx: {
													mt: 1,
													textTransform: "none",
													fontWeight: 850
												},
												children: "Edit training details"
											})
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											mt: 1.2,
											p: 2.2,
											border: "1px dashed #94A3B8",
											borderRadius: 2.5,
											textAlign: "center",
											color: "#64748B"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 30 }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													mt: .8,
													fontSize: 12,
													fontWeight: 900
												},
												children: "Select a training on the calendar"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													mt: .4,
													fontSize: 10.5
												},
												children: "Training name and place are displayed directly against the scheduled dates."
											})
										]
									}),
									selectedTrainingProgramme && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											mt: 2.1,
											mb: .8,
											fontSize: 11,
											fontWeight: 950,
											color: "#475569",
											textTransform: "uppercase",
											letterSpacing: .45
										},
										children: [
											"Nominated employees (",
											nominatedEmployeesForSelectedTraining.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										spacing: .6,
										sx: {
											maxHeight: 220,
											overflowY: "auto",
											pr: .3
										},
										children: [nominatedEmployeesForSelectedTraining.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												p: .85,
												display: "flex",
												alignItems: "center",
												gap: .7,
												border: "1px solid #DCE6E2",
												borderRadius: 1.6,
												background: "#FFF"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													minWidth: 0,
													flex: 1
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													noWrap: true,
													sx: {
														fontSize: 10.5,
														fontWeight: 950,
														color: "#1E293B"
													},
													children: person.name || person.employeeId
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													noWrap: true,
													sx: {
														fontSize: 8.7,
														color: "#64748B"
													},
													children: [
														person.employeeId,
														" · ",
														person.status || "Nominated"
													]
												})]
											}), person.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "outlined",
												onClick: () => setReviewNomination({
													id: person.id,
													startDate: person.startDate
												}),
												sx: {
													minWidth: 0,
													px: .8,
													textTransform: "none",
													fontSize: 9,
													fontWeight: 900
												},
												children: person.canEdit ? "Change / remove" : "View"
											})]
										}, `${person.employeeId}-${person.id || "nomination"}`)), !nominatedEmployeesForSelectedTraining.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
											sx: {
												p: 1.4,
												textAlign: "center",
												border: "1px dashed #CBD5E1",
												borderRadius: 1.6
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 10,
													color: "#94A3B8",
													fontWeight: 750
												},
												children: "No employee nominated yet."
											})
										})]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											mt: 2.2,
											mb: .8,
											fontSize: 11,
											fontWeight: 950,
											color: "#475569",
											textTransform: "uppercase",
											letterSpacing: .45
										},
										children: "Programmes this month"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										spacing: .7,
										sx: {
											maxHeight: 285,
											overflowY: "auto",
											pr: .3
										},
										children: [activeTrainingProgrammes.filter((item) => item.startDate <= `${assignCalendarMonth}-31` && (item.endDate || item.startDate) >= `${assignCalendarMonth}-01`).sort((a, b) => String(a.startDate).localeCompare(String(b.startDate))).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											component: "button",
											type: "button",
											onClick: () => setSelectedTraining(item.trainingName),
											sx: {
												p: 1,
												width: "100%",
												border: "1px solid #E2E8F0",
												borderLeft: `4px solid ${trainingLineColor(item.trainingName)}`,
												borderRadius: 1.5,
												background: selectedTraining === item.trainingName ? "#ECFDF5" : "#FFF",
												textAlign: "left",
												cursor: "pointer"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 10.5,
													fontWeight: 950,
													color: "#1E293B"
												},
												children: item.trainingName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: {
													mt: .15,
													fontSize: 9.2,
													color: "#64748B",
													fontWeight: 750
												},
												children: [
													item.startDate,
													" · ",
													item.location || "Place not specified"
												]
											})]
										}, item.id || item.trainingName)), !activeTrainingProgrammes.some((item) => item.startDate <= `${assignCalendarMonth}-31` && (item.endDate || item.startDate) >= `${assignCalendarMonth}-01`) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												py: 2,
												textAlign: "center",
												fontSize: 11,
												color: "#94A3B8",
												fontWeight: 750
											},
											children: "No training scheduled this month."
										})]
									})
								]
							})]
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: delegationOpen,
				onClose: () => setDelegationOpen(false),
				maxWidth: "sm",
				fullWidth: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: { fontWeight: 900 },
						children: "Delegate training nomination power"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						dividers: true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: "info",
							sx: { mb: 2 },
							children: "Only your mapped subordinates are listed. A delegated employee can nominate people within the same reporting department. HR remains the only approving authority."
						}), delegationLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								display: "grid",
								placeItems: "center",
								py: 5
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 1,
							children: [delegationRows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								color: "text.secondary",
								align: "center",
								sx: { py: 3 },
								children: "No mapped subordinate is available for delegation."
							}), delegationRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								variant: "outlined",
								sx: {
									p: 1.4,
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									gap: 2,
									borderRadius: 2
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: { fontWeight: 900 },
									children: row.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									variant: "caption",
									color: "text.secondary",
									children: [
										row.employeeId,
										" · ",
										row.designation || "Designation not set"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									color: row.delegated ? "error" : "primary",
									variant: row.delegated ? "outlined" : "contained",
									onClick: () => toggleTrainingDelegation(row),
									children: row.delegated ? "Withdraw" : "Delegate"
								})]
							}, row.employeeId))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setDelegationOpen(false),
						children: "Close"
					}) })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(programmeEditor),
				onClose: () => {
					if (!programmeBusy) {
						setProgrammeEditor(null);
						setProgrammeError("");
					}
				},
				maxWidth: "sm",
				fullWidth: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						fontWeight: 900,
						display: "flex",
						alignItems: "center",
						gap: 1
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 18 }), programmeEditor?.mode === "edit" ? "Edit training programme" : "Add training programme"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 2,
						sx: { pt: .5 },
						children: [
							programmeError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "error",
								onClose: () => setProgrammeError(""),
								children: programmeError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								size: "small",
								label: "Training name",
								value: programmeForm.trainingName,
								disabled: programmeBusy,
								onChange: (e) => setProgrammeForm((v) => ({
									...v,
									trainingName: e.target.value
								})),
								slotProps: { htmlInput: { maxLength: 200 } }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								size: "small",
								label: "Location / venue",
								value: programmeForm.location,
								disabled: programmeBusy,
								onChange: (e) => setProgrammeForm((v) => ({
									...v,
									location: e.target.value
								})),
								slotProps: { htmlInput: { maxLength: 300 } }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: {
									xs: "column",
									sm: "row"
								},
								spacing: 2,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									fullWidth: true,
									size: "small",
									type: "date",
									label: "Start date",
									InputLabelProps: { shrink: true },
									value: programmeForm.startDate,
									disabled: programmeBusy,
									onChange: (e) => setProgrammeForm((v) => ({
										...v,
										startDate: e.target.value
									}))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									fullWidth: true,
									size: "small",
									type: "date",
									label: "End date",
									InputLabelProps: { shrink: true },
									inputProps: { min: programmeForm.startDate },
									value: programmeForm.endDate,
									disabled: programmeBusy,
									onChange: (e) => setProgrammeForm((v) => ({
										...v,
										endDate: e.target.value
									}))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
								severity: "info",
								sx: { py: 0 },
								children: [
									"Programme dates drive the calendar blocks. Editing the name, location or dates updates what every nominate view shows for this financial year (",
									selectedFY,
									")."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "contained",
										disabled: programmeBusy,
										onClick: saveProgramme,
										children: programmeBusy ? "Saving…" : programmeEditor?.mode === "edit" ? "Save changes" : "Add programme"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										disabled: programmeBusy,
										onClick: () => setProgrammeEditor(null),
										children: "Cancel"
									}),
									programmeEditor?.mode === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										color: "error",
										variant: "outlined",
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 15 }),
										disabled: programmeBusy,
										onClick: deleteProgramme,
										sx: { ml: "auto" },
										children: "Delete"
									})
								]
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(sportsEditor),
				onClose: () => {
					if (!sportsBusy) {
						setSportsEditor(null);
						setSportsError("");
					}
				},
				maxWidth: "sm",
				fullWidth: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						fontWeight: 900,
						display: "flex",
						alignItems: "center",
						gap: 1
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Medal, { size: 18 }), "Add sports event"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 2,
						sx: { pt: .5 },
						children: [
							sportsError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "error",
								onClose: () => setSportsError(""),
								children: sportsError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "info",
								sx: { py: 0 },
								children: "Sports events are published to the sports workflow. Employees can then apply against this event; approved applications appear on the duty calendar."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								size: "small",
								label: "Event name",
								value: sportsForm.name,
								disabled: sportsBusy,
								onChange: (e) => setSportsForm((v) => ({
									...v,
									name: e.target.value
								}))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: {
									xs: "column",
									sm: "row"
								},
								spacing: 2,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									fullWidth: true,
									size: "small",
									type: "date",
									label: "From",
									InputLabelProps: { shrink: true },
									value: sportsForm.startDate,
									disabled: sportsBusy,
									onChange: (e) => setSportsForm((v) => ({
										...v,
										startDate: e.target.value
									}))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									fullWidth: true,
									size: "small",
									type: "date",
									label: "To",
									InputLabelProps: { shrink: true },
									inputProps: { min: sportsForm.startDate },
									value: sportsForm.endDate,
									disabled: sportsBusy,
									onChange: (e) => setSportsForm((v) => ({
										...v,
										endDate: e.target.value
									}))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								size: "small",
								label: "Venue",
								value: sportsForm.venue,
								disabled: sportsBusy,
								onChange: (e) => setSportsForm((v) => ({
									...v,
									venue: e.target.value
								}))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								size: "small",
								label: "Description",
								multiline: true,
								minRows: 2,
								value: sportsForm.description,
								disabled: sportsBusy,
								onChange: (e) => setSportsForm((v) => ({
									...v,
									description: e.target.value
								}))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "contained",
									disabled: sportsBusy,
									onClick: saveSportsEvent,
									children: sportsBusy ? "Saving…" : "Add event"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									disabled: sportsBusy,
									onClick: () => setSportsEditor(null),
									children: "Cancel"
								})]
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(reviewNomination),
				onClose: () => setReviewNomination(null),
				fullWidth: true,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Manage training nomination" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						children: reviewNomination && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrainingCalendarReview, {
							requestId: reviewNomination.id,
							proposedStartDate: reviewNomination.startDate,
							onChanged: () => {
								if (!embeddedReport) fetchPending();
								fetchHistory();
								if (selectedTraining) fetchCalendarDuty(selectedTraining, "", "", false);
							}
						}, `${reviewNomination.id}-${reviewNomination.startDate || ""}`)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setReviewNomination(null),
						children: "Close"
					}) })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: calendarOpen,
				maxWidth: "xl",
				fullWidth: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: { pb: 1 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "caption",
								color: "text.secondary",
								children: "Click a nomination to manage it. Drag an editable nomination along the same employee row to propose new dates; confirm before saving."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 20,
									fontWeight: 900
								},
								children: "Select shift or non-shift employees"
							}),
							(() => {
								const item = trainingList.find((entry) => entry.trainingName === selectedTraining);
								return item ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									variant: "body2",
									color: "text.secondary",
									children: [
										item.trainingName,
										" · ",
										item.startDate,
										" to ",
										item.endDate,
										" · ",
										item.location || "Location not specified"
									]
								}) : null;
							})()
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "flex",
								gap: 1,
								mb: 2,
								position: "sticky",
								top: 0,
								zIndex: 5,
								py: 1,
								background: "#FFFFFF"
							},
							children: [
								[
									"All",
									"Shift",
									"Non-shift"
								].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "small",
									variant: employeeTypeFilter === value ? "contained" : "outlined",
									onClick: () => setEmployeeTypeFilter(value),
									children: [value, " employees"]
								}, value)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
									select: true,
									size: "small",
									label: "Department",
									value: departmentFilter,
									onChange: (event) => setDepartmentFilter(event.target.value),
									sx: { minWidth: 210 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: "All",
										children: "All departments"
									}), availableDepartments.map((department) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: department,
										children: department
									}, department))]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									alignItems: "center",
									sx: { ml: 1 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: "Holiday",
										sx: {
											background: "#E9D5FF",
											color: "#6B21A8",
											border: "1px solid #A855F7",
											fontWeight: 900
										}
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										variant: "caption",
										children: "Full block: non-shift · H marker: shift duty continues"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									sx: { ml: "auto" },
									color: "primary",
									label: `${selectedEmployees.length} selected`
								})
							]
						}),
						Object.keys(calendarData).filter((group) => calendarData[group].some((emp) => (employeeTypeFilter === "All" || emp.employeeType === employeeTypeFilter) && (departmentFilter === "All" || emp.organization === departmentFilter))).map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: { mb: 4 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								variant: "h6",
								sx: {
									display: "flex",
									alignItems: "center",
									gap: 1
								},
								children: [group, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: `${calendarData[group].length} employees`
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								size: "small",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Name / designation" }),
									calendarDates.map((date) => {
										const item = trainingList.find((entry) => entry.trainingName === selectedTraining);
										const highlighted = Boolean(item && date >= item.startDate && date <= item.endDate);
										const holidayName = calendarHolidayMap[date];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
											title: holidayName || void 0,
											align: "center",
											sx: {
												background: holidayName ? "#F3E8FF" : highlighted ? "#D1FAE5" : void 0,
												color: holidayName ? "#6B21A8" : highlighted ? "#065F46" : void 0,
												fontWeight: highlighted || holidayName ? 900 : 600,
												borderBottom: holidayName ? "3px solid #A855F7" : void 0
											},
											children: [date, holidayName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "caption",
												sx: {
													display: "block",
													fontWeight: 900
												},
												children: "Holiday"
											})]
										}, date);
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Select" })
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: calendarData[group].filter((emp) => (employeeTypeFilter === "All" || emp.employeeType === employeeTypeFilter) && (departmentFilter === "All" || emp.organization === departmentFilter)).map((emp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									hover: true,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: { fontWeight: 800 },
												children: emp.name || emp.employeeId
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "caption",
												color: "text.secondary",
												children: [
													emp.designation || "Designation not set",
													" · ",
													emp.employeeId
												]
											}),
											(() => {
												const days = Number(emp.financialYearTrainingDays || 0);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													sx: {
														mt: .7,
														fontWeight: 900,
														background: days < 5 ? "#FFEDD5" : "#FEF9C3",
														color: days < 5 ? "#C2410C" : "#854D0E"
													},
													label: `${days} / 7 training days this FY`
												});
											})()
										] }),
										calendarDates.map((date) => {
											const duty = emp.duties?.[date];
											const shift = duty?.shift || "-";
											const trainingObj = trainingList.find((entry) => entry.trainingName === selectedTraining);
											const isTrainingDate = Boolean(trainingObj && date >= trainingObj.startDate && date <= trainingObj.endDate);
											const hasLeave = Boolean(duty?.leaveStatus && ![
												"Rejected",
												"Cancelled",
												"Withdrawn"
											].includes(duty.leaveStatus));
											const isHoliday = Boolean(duty?.isHoliday);
											const isNonShiftHoliday = isHoliday && emp.employeeType === "Non-shift";
											const trainingLines = [...duty?.trainingLines || []];
											if (isTrainingDate) trainingLines.push({
												id: "proposed",
												trainingName: selectedTraining,
												status: "Proposed"
											});
											const uniqueTrainingLines = trainingLines.filter((line, index, list) => list.findIndex((item) => `${item.id}:${item.trainingName}` === `${line.id}:${line.trainingName}`) === index);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
												onDragOver: (event) => {
													if (draggedNomination.current?.employeeId === emp.employeeId) event.preventDefault();
												},
												onDrop: (event) => {
													event.preventDefault();
													const dragged = draggedNomination.current;
													draggedNomination.current = null;
													if (dragged?.employeeId === emp.employeeId) setReviewNomination({
														id: dragged.id,
														startDate: date
													});
												},
												align: "center",
												sx: {
													position: "relative",
													backgroundColor: isNonShiftHoliday ? "#E9D5FF" : hasLeave ? "#FFF1F2" : shift === "Morning" ? "#E3F2FD" : shift === "Evening" ? "#FFF3E0" : shift === "Night" ? "#E8F5E9" : shift === "OFF" ? "#FFEBEE" : "#fff",
													borderTop: isTrainingDate ? "3px solid #0F766E" : void 0,
													borderLeft: isHoliday ? "4px solid #A855F7" : void 0,
													minWidth: 118
												},
												children: [
													isHoliday && !isNonShiftHoliday && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
														title: `${duty.holidayName || "Holiday"} · shift duty continues`,
														arrow: true,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
															sx: {
																position: "absolute",
																top: 3,
																right: 3,
																width: 16,
																height: 16,
																borderRadius: "50%",
																display: "grid",
																placeItems: "center",
																background: "#9333EA",
																color: "#FFF",
																fontSize: 8,
																fontWeight: 950
															},
															children: "H"
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: { fontWeight: shift === "Training" ? 900 : 500 },
														children: isNonShiftHoliday ? "Holiday" : shift
													}),
													isNonShiftHoliday && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														variant: "caption",
														title: duty.holidayName,
														sx: {
															display: "block",
															color: "#6B21A8",
															fontWeight: 900
														},
														children: duty.holidayName
													}),
													uniqueTrainingLines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
														title: `${line.trainingName} · ${line.status || "Training"}`,
														arrow: true,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
															component: line.id === "proposed" ? "div" : "button",
															type: line.id === "proposed" ? void 0 : "button",
															draggable: Boolean(line.canEdit),
															onDragStart: (event) => {
																if (!line.canEdit) return;
																draggedNomination.current = {
																	id: line.id,
																	employeeId: emp.employeeId
																};
																event.dataTransfer.setData("text/plain", line.id);
																event.dataTransfer.effectAllowed = "move";
															},
															onDragEnd: () => {
																draggedNomination.current = null;
															},
															onClick: () => {
																if (line.id !== "proposed") setReviewNomination({ id: line.id });
															},
															sx: {
																border: 0,
																cursor: line.canEdit ? "grab" : "pointer",
																width: "100%",
																mt: .45,
																px: .65,
																py: .3,
																borderRadius: 1,
																color: "#FFFFFF",
																background: trainingLineColor(line.trainingName),
																fontSize: 9,
																fontWeight: 900,
																lineHeight: 1.2,
																whiteSpace: "normal"
															},
															children: line.status === "Proposed" ? "Selected training" : `${line.trainingName} - ${line.status}`
														})
													}, `${line.id}-${line.trainingName}`)),
													uniqueTrainingLines.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: `${uniqueTrainingLines.length} training overlap`,
														sx: {
															mt: .5,
															height: 19,
															background: "#FEE2E2",
															color: "#991B1B",
															fontSize: 9,
															fontWeight: 950
														}
													}),
													hasLeave && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														variant: "caption",
														sx: {
															display: "block",
															color: "#DC2626",
															fontWeight: 900
														},
														children: ["Leave: ", duty.stationLeaveOnly ? "Station Leave" : `${duty.leaveType || duty.leaveStatus}${duty.stationLeave ? " + Station Leave" : ""}`]
													}),
													duty?.trainingName && uniqueTrainingLines.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														variant: "caption",
														sx: {
															display: "block",
															maxWidth: 130,
															overflow: "hidden",
															textOverflow: "ellipsis",
															whiteSpace: "nowrap",
															color: "#6A1B9A"
														},
														children: duty.trainingName
													})
												]
											}, date);
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												display: "flex",
												alignItems: "center",
												gap: .8,
												flexWrap: "wrap"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
												checked: selectedEmployees.includes(emp.employeeId),
												onChange: (e) => {
													if (e.target.checked) setSelectedEmployees([...selectedEmployees, emp.employeeId]);
													else setSelectedEmployees(selectedEmployees.filter((id) => id !== emp.employeeId));
												}
											}), (() => {
												const existingDenial = trainingDenials.find((d) => d.employeeId === emp.employeeId);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													variant: "outlined",
													color: "error",
													onClick: () => openDenialDialog(emp),
													sx: {
														textTransform: "none",
														fontSize: 10.5,
														fontWeight: 800,
														py: .25,
														px: .9,
														minWidth: 0,
														borderRadius: 1.5
													},
													children: existingDenial ? "Deny Again" : "Deny / Proof"
												}), existingDenial && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
													title: `Denied: ${existingDenial.reason}${existingDenial.proofFile ? ` · Proof: ${existingDenial.proofFile.name}` : ""}`,
													arrow: true,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														color: "error",
														variant: "outlined",
														label: "Denied",
														sx: {
															height: 20,
															fontSize: 10,
															fontWeight: 800
														}
													})
												})] });
											})()]
										}) })
									]
								}, emp.employeeId)) })]
							})]
						}, group)),
						trainingDenials.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
							variant: "outlined",
							sx: {
								mt: 2.5,
								p: 1.8,
								borderRadius: 2,
								borderColor: "#FCA5A5",
								background: "#FEF2F2"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									fontWeight: 900,
									fontSize: 13,
									color: "#991B1B",
									mb: 1
								},
								children: [
									"Registered Training Denials & Supporting Proofs (",
									trainingDenials.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								size: "small",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Employee" }) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Reason" }) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Supporting Doc (Image / PDF)" }) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Recorded By" }) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Action" })
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: trainingDenials.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
										sx: { fontWeight: 800 },
										children: [
											d.employeeName || d.employeeId,
											" (",
											d.employeeId,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: d.reason }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: d.proofFile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "small",
										variant: "outlined",
										onClick: () => openDenialProof(d.id),
										sx: {
											textTransform: "none",
											fontSize: 11,
											fontWeight: 800
										},
										children: [
											"View ",
											d.proofFile.isImage ? "Image" : "PDF",
											" (",
											d.proofFile.name,
											")"
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										variant: "caption",
										color: "text.secondary",
										children: "No file attached"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											fontSize: 11.5,
											color: "#475569"
										},
										children: d.recordedByName || d.recordedBy || "-"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											color: "error",
											onClick: () => removeTrainingDenial(d.id),
											sx: {
												textTransform: "none",
												fontSize: 11,
												fontWeight: 800
											},
											children: "Remove"
										})
									})
								] }, d.id)) })]
							})]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setCalendarOpen(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						onClick: nominateTraining,
						disabled: !canAssignTraining || selectedEmployees.length === 0,
						children: "Nominate Selected"
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(denialDialog),
				onClose: () => !denialSaving && setDenialDialog(null),
				maxWidth: "sm",
				fullWidth: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: {
							fontWeight: 900,
							color: "#991B1B"
						},
						children: "Register Training Denial & Supporting Proof"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						children: denialDialog && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 2,
							sx: { mt: .5 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
									severity: "info",
									sx: { py: .5 },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: denialDialog.name || denialDialog.employeeId }),
										" (",
										denialDialog.employeeId,
										") · ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: selectedTraining })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "Denial Reason",
									placeholder: "Enter reason why employee is denying / unable to attend training...",
									multiline: true,
									minRows: 2,
									fullWidth: true,
									required: true,
									value: denialReason,
									onChange: (e) => setDenialReason(e.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 12,
											fontWeight: 800,
											mb: .7,
											color: "#334155"
										},
										children: "Attach Supporting Document (Image or PDF proof)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/*,.pdf,application/pdf",
										onChange: (e) => setDenialFile(e.target.files?.[0] || null)
									}),
									denialFile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										variant: "caption",
										sx: {
											display: "block",
											mt: .6,
											color: "#047857",
											fontWeight: 700
										},
										children: [
											"Selected: ",
											denialFile.name,
											" (",
											Math.round(denialFile.size / 1024),
											" KB)"
										]
									})
								] })
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setDenialDialog(null),
						disabled: denialSaving,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						color: "error",
						onClick: submitTrainingDenial,
						disabled: denialSaving || !denialReason.trim(),
						children: denialSaving ? "Saving..." : "Register Denial"
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "mytraining",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "training-workspace-mytraining",
					sx: { scrollMarginTop: 110 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Accordion, {
						defaultExpanded: true,
						sx: {
							borderRadius: 3,
							boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
							overflow: "hidden",
							mt: 4
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionSummary, {
							expandIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpandMore_default, {}),
							sx: {
								background: "linear-gradient(90deg,#047857,#10B981)",
								color: "white",
								px: 3
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "h6",
								fontWeight: 700,
								children: "My Approved Training"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionDetails, {
							sx: {
								background: "#F0FDF4",
								p: 3
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "info",
								sx: { mb: 2 },
								children: "The day before and/or after can be requested only after training approval. The request follows your reporting hierarchy separately."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								size: "small",
								sx: {
									background: "#FFFFFF",
									borderRadius: 2,
									overflow: "hidden"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									sx: { background: "#DCFCE7" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 800 },
											children: "Training"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 800 },
											children: "Period / location"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 800 },
											children: "Adjacent OFF approval"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 800 },
											children: "Action"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: myApprovedTraining.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									colSpan: 4,
									align: "center",
									children: "No approved training is available."
								}) }) : myApprovedTraining.map((row) => {
									const request = row.adjacentOffRequest;
									const choice = myOffChoices[row.id] || {
										before: false,
										after: false
									};
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										hover: true,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: { fontWeight: 900 },
												children: row.trainingName
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: { fontWeight: 700 },
												children: [
													row.startDate,
													" to ",
													row.endDate
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "caption",
												color: "text.secondary",
												children: row.trainingLocation || "Location not specified"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: request ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												color: request.status === "Approved" ? "success" : request.status === "Rejected" ? "error" : "warning",
												label: request.status
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "caption",
												sx: {
													display: "block",
													mt: .5,
													fontWeight: 800
												},
												children: ["OFF: ", [request.adjacentOff?.before && "before", request.adjacentOff?.after && "after"].filter(Boolean).join(" & ")]
											})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												color: "text.secondary",
												children: "Not requested"
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { minWidth: 260 },
												children: (!request || request.status === "Rejected") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
													sx: {
														display: "flex",
														alignItems: "center",
														gap: 1,
														flexWrap: "wrap"
													},
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															size: "small",
															variant: choice.before ? "contained" : "outlined",
															onClick: () => setMyOffChoices((current) => ({
																...current,
																[row.id]: {
																	before: !choice.before,
																	after: choice.after
																}
															})),
															children: "Day before"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															size: "small",
															variant: choice.after ? "contained" : "outlined",
															onClick: () => setMyOffChoices((current) => ({
																...current,
																[row.id]: {
																	before: choice.before,
																	after: !choice.after
																}
															})),
															children: "Day after"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															size: "small",
															color: "success",
															variant: "contained",
															disabled: !choice.before && !choice.after,
															onClick: () => requestAdjacentOff(row),
															children: "Submit"
														})
													]
												})
											})
										]
									}, row.id);
								}) })]
							})]
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "pending",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "training-workspace-pending",
					sx: { scrollMarginTop: 110 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Accordion, {
						defaultExpanded: true,
						sx: {
							borderRadius: 3,
							boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
							overflow: "hidden",
							mt: 4
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionSummary, {
							expandIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpandMore_default, {}),
							sx: {
								background: "linear-gradient(90deg,#f59e0b,#fbbf24)",
								color: "white",
								px: 3
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "h6",
								fontWeight: 600,
								children: "Nominated Employees (Pending)"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionDetails, {
							sx: { background: "#fffaf0" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								elevation: 0,
								sx: {
									p: 3,
									borderRadius: 2
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
										size: "small",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											sx: { background: "#fff3cd" },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 600 },
													children: "Training"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 600 },
													children: "Period"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 600 },
													children: "Employee"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 600 },
													children: "Training days"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 600 },
													children: "Status"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 600 },
													children: "Approval route"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														fontWeight: 600,
														minWidth: 300
													},
													children: "Replacement / Acting SIC"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 600 },
													children: "Duty"
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: pendingList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											colSpan: 9,
											align: "center",
											children: "No pending nominations"
										}) }) : pendingList.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											hover: true,
											sx: { "&:nth-of-type(odd)": { background: "#fffbf2" } },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													checked: selectedRows.includes(row.id),
													disabled: !row.canApprove,
													onChange: (e) => {
														if (e.target.checked) setSelectedRows([...selectedRows, row.id]);
														else setSelectedRows(selectedRows.filter((id) => id !== row.id));
													}
												}) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: { fontWeight: 800 },
														children: row.trainingName
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														variant: "caption",
														color: "text.secondary",
														children: row.trainingLocation || "Location not specified"
													}),
													row.workflowKind === "Adjacent OFF" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														color: "success",
														variant: "outlined",
														sx: {
															display: "flex",
															width: "fit-content",
															mt: .5,
															fontWeight: 900
														},
														label: "Adjacent OFF request"
													}),
													(row.adjacentOff?.before || row.adjacentOff?.after) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														variant: "caption",
														sx: {
															display: "block",
															color: "#047857",
															fontWeight: 800
														},
														children: ["OFF: ", [row.adjacentOff?.before && "before", row.adjacentOff?.after && "after"].filter(Boolean).join(" & ")]
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [row.startDate, row.endDate && row.endDate !== row.startDate ? ` to ${row.endDate}` : ""] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: { fontWeight: 800 },
														children: row.employeeName || row.employeeId
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														variant: "caption",
														color: "text.secondary",
														children: row.employeeDesignation || row.employeeId
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														variant: "caption",
														sx: {
															display: "block",
															mt: .35,
															color: row.requestType === "Self Request" ? "#6D28D9" : "#03624C",
															fontWeight: 850
														},
														children: [row.requestType || "Assigned", row.nominatedBy?.name ? ` by ${row.nominatedBy.name}` : ""]
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													size: "small",
													variant: "text",
													sx: {
														px: 0,
														fontWeight: 900
													},
													onClick: () => setExpandedApprovalId(expandedApprovalId === row.id ? "" : row.id),
													children: [row.financialYearTrainingDays || 0, " / 7 days"]
												}) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.status }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 12,
														fontWeight: 800
													},
													children: row.isHRFinalApproval ? "Awaiting authorized HR approver" : row.currentApproverName ? `Awaiting ${row.currentApproverName}` : "Hierarchy completed"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													variant: "caption",
													color: "text.secondary",
													children: [
														row.currentApproverLevel || "Final approval",
														" · ",
														row.approvalProgress
													]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														verticalAlign: "top",
														minWidth: 300
													},
													children: row.workflowKind === "Adjacent OFF" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
														severity: "info",
														sx: { py: 0 },
														children: "No replacement or Acting SIC change is required for this OFF approval."
													}) : row.isShiftEmployee ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
														sx: {
															display: "grid",
															gap: 1
														},
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
																variant: "caption",
																sx: {
																	fontWeight: 800,
																	color: "#03624C"
																},
																children: [row.groupName || "Shift group", row.isGroupSIC ? " · SIC going to training" : ""]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
																sx: {
																	display: "flex",
																	alignItems: "center",
																	gap: .5
																},
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
																	size: "small",
																	checked: Boolean(replacementChoices[row.id]?.replacementRequired),
																	onChange: (e) => {
																		updateReplacementChoice(row, "replacementRequired", e.target.checked);
																		if (e.target.checked) loadReplacementCandidates(row);
																	}
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																	sx: {
																		fontSize: 12,
																		fontWeight: 800
																	},
																	children: "Replacement duty required"
																})]
															}),
															replacementChoices[row.id]?.replacementRequired && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
																select: true,
																size: "small",
																fullWidth: true,
																label: "Replacement employee",
																value: replacementChoices[row.id]?.replacementEmployeeId || "",
																onChange: (e) => updateReplacementChoice(row, "replacementEmployeeId", e.target.value),
																SelectProps: { onOpen: () => loadReplacementCandidates(row) },
																children: [
																	candidateLoading[row.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
																		disabled: true,
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
																			size: 15,
																			sx: { mr: 1 }
																		}), "Loading employees…"]
																	}),
																	row.replacementEmployee?.employeeId && !(replacementCandidates[row.id] || []).some((item) => item.employeeId === row.replacementEmployee.employeeId) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
																		value: row.replacementEmployee.employeeId,
																		children: [
																			row.replacementEmployee.name,
																			" (",
																			row.replacementEmployee.employeeId,
																			")"
																		]
																	}),
																	(replacementCandidates[row.id] || []).map((candidate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
																		value: candidate.employeeId,
																		sx: {
																			display: "block",
																			whiteSpace: "normal"
																		},
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
																			sx: {
																				fontSize: 12,
																				fontWeight: 800
																			},
																			children: [
																				candidate.name,
																				" (",
																				candidate.employeeId,
																				")"
																			]
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
																			variant: "caption",
																			color: candidate.hasConflict ? "error" : "text.secondary",
																			children: [
																				candidate.source,
																				candidate.groupName ? ` · ${candidate.groupName}` : "",
																				" · ",
																				candidate.dutySummary,
																				candidate.hasConflict ? " · Leave/training conflict" : ""
																			]
																		})]
																	}, candidate.employeeId))
																]
															}),
															row.isGroupSIC && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
																sx: {
																	display: "flex",
																	alignItems: "center",
																	gap: .5
																},
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
																	size: "small",
																	checked: Boolean(replacementChoices[row.id]?.actingSICEmployeeId),
																	onChange: (e) => {
																		updateReplacementChoice(row, "assignActingSIC", e.target.checked);
																		if (!e.target.checked) updateReplacementChoice(row, "actingSICEmployeeId", "");
																		else loadReplacementCandidates(row);
																	}
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																	sx: {
																		fontSize: 12,
																		fontWeight: 800
																	},
																	children: "Assign Acting SIC"
																})]
															}), replacementChoices[row.id]?.assignActingSIC && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
																select: true,
																size: "small",
																fullWidth: true,
																label: "Acting SIC employee",
																value: replacementChoices[row.id]?.actingSICEmployeeId || "",
																onChange: (e) => updateReplacementChoice(row, "actingSICEmployeeId", e.target.value),
																SelectProps: { onOpen: () => loadReplacementCandidates(row) },
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
																		value: "",
																		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Select Acting SIC" })
																	}),
																	row.actingSICEmployee?.employeeId && !(replacementCandidates[row.id] || []).some((item) => item.employeeId === row.actingSICEmployee.employeeId) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
																		value: row.actingSICEmployee.employeeId,
																		children: [
																			row.actingSICEmployee.name,
																			" (",
																			row.actingSICEmployee.employeeId,
																			")"
																		]
																	}),
																	(replacementCandidates[row.id] || []).map((candidate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
																		value: candidate.employeeId,
																		sx: {
																			display: "block",
																			whiteSpace: "normal"
																		},
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
																			sx: {
																				fontSize: 12,
																				fontWeight: 800
																			},
																			children: [
																				candidate.name,
																				" (",
																				candidate.employeeId,
																				")"
																			]
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
																			variant: "caption",
																			color: candidate.hasConflict ? "error" : "text.secondary",
																			children: [
																				candidate.source,
																				candidate.groupName ? ` · ${candidate.groupName}` : "",
																				" · ",
																				candidate.dutySummary
																			]
																		})]
																	}, candidate.employeeId))
																]
															})] })
														]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														variant: "caption",
														color: "text.secondary",
														children: "Non-shift employee"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "outlined",
													size: "small",
													sx: { borderRadius: 2 },
													onClick: () => fetchCalendarDuty(row.trainingName, row.startDate, row.endDate),
													children: "View Duty"
												}) })
											]
										}, row.id)) })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
										open: Boolean(selectedApprovalDetail),
										onClose: () => setExpandedApprovalId(""),
										maxWidth: "md",
										fullWidth: true,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
												sx: {
													fontWeight: 900,
													color: "#4C1D95"
												},
												children: "Training details & approval hierarchy"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
												dividers: true,
												children: selectedApprovalDetail && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
													sx: {
														display: "grid",
														gap: 1.25
													},
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
															sx: { fontWeight: 900 },
															children: [
																selectedApprovalDetail.employeeName || selectedApprovalDetail.employeeId,
																" · ",
																selectedApprovalDetail.financialYearTrainingDays || 0,
																" / 7 training days"
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															variant: "caption",
															color: "text.secondary",
															children: selectedApprovalDetail.financialYear || "Current financial year"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
															sx: {
																display: "grid",
																gap: .55
															},
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	fontSize: 12,
																	fontWeight: 900
																},
																children: "Approved training details"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
																direction: "row",
																spacing: .6,
																useFlexGap: true,
																flexWrap: "wrap",
																children: [(selectedApprovalDetail.financialYearTrainingHistory || []).map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
																	size: "small",
																	label: `${item.trainingName} · ${item.startDate}${item.endDate && item.endDate !== item.startDate ? ` to ${item.endDate}` : ""} · ${item.days} day(s)`,
																	sx: {
																		background: "#F3E8FF",
																		color: "#6B21A8",
																		fontWeight: 800
																	}
																}, `${item.trainingName}-${index}`)), !(selectedApprovalDetail.financialYearTrainingHistory || []).length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																	variant: "caption",
																	color: "text.secondary",
																	children: "No approved training in this financial year."
																})]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
															sx: {
																display: "grid",
																gap: .55
															},
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	fontSize: 12,
																	fontWeight: 900
																},
																children: "Approval hierarchy"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
																direction: "row",
																spacing: .6,
																useFlexGap: true,
																flexWrap: "wrap",
																alignItems: "center",
																children: (selectedApprovalDetail.approvalChain || []).map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
																	size: "small",
																	label: `${step.level || "Approver"}: ${step.name || step.employeeId}`,
																	sx: {
																		background: step.status === "Approved" ? "#DCFCE7" : "#FFEDD5",
																		color: step.status === "Approved" ? "#166534" : "#C2410C",
																		border: `1px solid ${step.status === "Approved" ? "#86EFAC" : "#FDBA74"}`,
																		fontWeight: 850
																	}
																}), index < (selectedApprovalDetail.approvalChain || []).length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																	sx: {
																		fontWeight: 900,
																		color: "#94A3B8"
																	},
																	children: "→"
																})] }, `${step.employeeId}-${index}`))
															})]
														})
													]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												onClick: () => setExpandedApprovalId(""),
												children: "Close"
											}) })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											mt: 3,
											display: "flex",
											gap: 2
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "contained",
											color: "success",
											sx: {
												borderRadius: 2,
												fontWeight: 600
											},
											onClick: approveTraining,
											disabled: !selectedRows.length || selectedRows.some((id) => {
												const choice = replacementChoices[id] || {};
												return choice.replacementRequired && !choice.replacementEmployeeId || choice.assignActingSIC && !choice.actingSICEmployeeId;
											}),
											children: selectedRows.length && selectedRows.every((id) => pendingList.find((row) => row.id === id)?.isHRFinalApproval) ? "HR Final Approve" : "Approve & Forward"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outlined",
											color: "error",
											sx: {
												borderRadius: 2,
												fontWeight: 700
											},
											onClick: rejectTraining,
											disabled: !selectedRows.length,
											children: "Reject Selected"
										})]
									})
								]
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "history",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "training-workspace-history",
					sx: { scrollMarginTop: 110 },
					children: canViewTrainingPage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						elevation: 0,
						sx: {
							p: {
								xs: 1,
								md: 2
							},
							borderRadius: 2
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "flex",
									justifyContent: "space-between",
									alignItems: "center",
									gap: 2,
									flexWrap: "wrap",
									mb: 2.5
								},
								children: [!embeddedReport && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "flex",
										gap: 1,
										p: .6,
										borderRadius: 2,
										background: "#EEF2FF"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: historyView === "history" ? "contained" : "text",
										onClick: () => setHistoryView("history"),
										sx: {
											fontWeight: 850,
											textTransform: "none"
										},
										children: "Nomination History"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: historyView === "matrix" ? "contained" : "text",
										onClick: () => setHistoryView("matrix"),
										sx: {
											fontWeight: 850,
											textTransform: "none"
										},
										children: "Training Nomination Matrix"
									})]
								}), historyView === "matrix" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outlined",
									onClick: exportNominationMatrix,
									disabled: !nominationMatrix.employees.length,
									sx: {
										fontWeight: 850,
										textTransform: "none"
									},
									children: "Export full matrix CSV"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "flex",
									gap: 1.5,
									flexWrap: "wrap",
									mb: 2
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
										size: "small",
										select: true,
										label: "Financial Year",
										value: historyFY,
										onChange: (e) => setHistoryFY(e.target.value),
										sx: { minWidth: 200 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "",
											children: "All"
										}), financialYears.map((fy) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: fy,
											children: fy
										}, fy))]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										size: "small",
										label: "Search name, ID or group",
										value: historyEmployee,
										onChange: (e) => setHistoryEmployee(e.target.value),
										sx: { minWidth: 200 }
									}),
									historyView === "matrix" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
										size: "small",
										select: true,
										label: "Nomination Status",
										value: matrixStatus,
										onChange: (e) => setMatrixStatus(e.target.value),
										sx: { minWidth: 210 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "All",
											children: "All statuses"
										}), matrixStatuses.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: status,
											children: status
										}, status))]
									})
								]
							}),
							historyError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "error",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: fetchHistory,
									children: "Retry"
								}),
								children: historyError
							}) : historyBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									p: 6,
									textAlign: "center"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 28 })
							}) : historyView === "history" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								size: "small",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									sx: { background: "#eef2ff" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 600 },
											children: "Training"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 600 },
											children: "Date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 600 },
											children: "Employee"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 600 },
											children: "Status"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 600 },
											children: "Approval progress"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: visibleHistory.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									colSpan: 5,
									align: "center",
									children: "No history found"
								}) }) : visibleHistory.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									hover: true,
									sx: { "&:nth-of-type(odd)": { background: "#fafbff" } },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.trainingName }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [row.trainingDate || row.startDate || row.financialYear, row.endDate && row.endDate !== row.startDate ? ` to ${row.endDate}` : ""] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
											row.employeeName || row.employeeId,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "caption",
												children: row.employeeId
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.status }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [row.approvalProgress || "-", !row.historicalImport && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											onClick: () => setReviewNomination({ id: row.id }),
											children: "Manage nomination"
										})] })
									]
								}, row.id)) })]
							}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NominationMatrix, {
								onManage: (item) => setReviewNomination({ id: item.id }),
								matrix: nominationMatrix,
								search: historyEmployee,
								showTarget: Boolean(historyFY)
							}) })
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: !embeddedRequest && !embeddedApproval && requestPopupOpen,
				onClose: () => setRequestPopupOpen(false),
				fullWidth: true,
				maxWidth: "md",
				PaperProps: { sx: {
					maxHeight: "92dvh",
					borderRadius: 3
				} },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						px: {
							xs: 1.5,
							md: 2.5
						},
						py: 1.3,
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: 1,
						borderBottom: "1px solid #E2E8F0"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							color: "#0F172A",
							fontSize: 17,
							fontWeight: 950
						},
						children: "Apply for training"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: .1,
							color: "#64748B",
							fontSize: 10.5
						},
						children: "Select an available programme and submit through your approval route."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setRequestPopupOpen(false),
						size: "small",
						sx: {
							textTransform: "none",
							fontWeight: 850
						},
						children: "Close"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					sx: {
						p: {
							xs: 1.2,
							md: 2
						},
						background: "#F8FAFC"
					},
					children: renderRequestForm()
				})]
			})
		]
	});
}
export { TrainingHolidayMaster_exports as n, TrainingCalendarReview as r, TrainingHolidayMaster as t };
