import { C as FileText, En as composeClasses, Fn as clsx, Gt as createSimplePaletteValueFilter, H as require_dayjs_min, Jn as __toESM, Jt as Paper, Kn as __exportAll, Nn as generateUtilityClasses, Nt as Chip, P as AlertTriangle, Pn as generateUtilityClass, Q as Select, R as api, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, _n as useDefaultProps, bn as capitalize_default, bt as ButtonGroupButtonContext, c as Zap, ct as InputLabel, dt as FormControl, ft as DialogTitle, g as RefreshCw, ht as Dialog, j as Calendar, mt as DialogActions, pt as DialogContent, ut as FormControlLabel, vn as memoTheme, xn as styled, xt as ButtonGroupContext, y as Mail, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as getValidReactChildren } from "./getValidReactChildren-CR9TUavm.js";
import { t as Divider } from "./Divider-CxcBsH4A.js";
import { t as TableContainer } from "./TableContainer-CGXtb2DT.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { t as Grid } from "./Grid-BMhnBgjb.js";
import { t as Switch } from "./Switch-5KtoXvbI.js";
import { t as Tooltip } from "./Tooltip-DEgxCZ9V.js";
import { n as Radio, t as RadioGroup } from "./RadioGroup-CFnaJ311.js";
import { n as Tab, t as Tabs } from "./Tabs-8KoQEttD.js";
import { n as Card, t as Clock } from "./clock-CqMKOJlD.js";
import { t as Users } from "./users-B1f1gJvY.js";
import { t as CheckCircle2 } from "./check-circle-2-Dp2fX_gS.js";
import { n as ArrowDown, t as ArrowUp } from "./arrow-up-BE0P9Jn6.js";
import { t as Play } from "./play-DGKMFUyf.js";
import { t as Shield } from "./shield-DWsnBOQ5.js";
import { t as Sparkles } from "./sparkles-CLwXdRlI.js";
// node_modules/@mui/material/ButtonGroup/buttonGroupClasses.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function getButtonGroupUtilityClass(slot) {
	return generateUtilityClass("MuiButtonGroup", slot);
}
var buttonGroupClasses = generateUtilityClasses("MuiButtonGroup", [
	"root",
	"contained",
	"outlined",
	"text",
	"disableElevation",
	"disabled",
	"firstButton",
	"fullWidth",
	"horizontal",
	"vertical",
	"colorPrimary",
	"colorSecondary",
	"grouped",
	"lastButton",
	"middleButton"
]);
// node_modules/@mui/material/ButtonGroup/ButtonGroup.mjs
var import_jsx_runtime = require_jsx_runtime();
var overridesResolver = (props, styles) => {
	const { ownerState } = props;
	return [
		{ [`& .${buttonGroupClasses.grouped}`]: styles.grouped },
		{ [`& .${buttonGroupClasses.firstButton}`]: styles.firstButton },
		{ [`& .${buttonGroupClasses.lastButton}`]: styles.lastButton },
		{ [`& .${buttonGroupClasses.middleButton}`]: styles.middleButton },
		styles.root,
		styles[ownerState.variant],
		ownerState.disableElevation === true && styles.disableElevation,
		ownerState.fullWidth && styles.fullWidth,
		ownerState.orientation === "vertical" && styles.vertical
	];
};
var useUtilityClasses = (ownerState) => {
	const { classes, color, disabled, disableElevation, fullWidth, orientation, variant } = ownerState;
	const slots = {
		root: [
			"root",
			variant,
			orientation,
			fullWidth && "fullWidth",
			disableElevation && "disableElevation",
			`color${capitalize_default(color)}`
		],
		grouped: ["grouped", disabled && "disabled"],
		firstButton: ["firstButton"],
		lastButton: ["lastButton"],
		middleButton: ["middleButton"]
	};
	return composeClasses(slots, getButtonGroupUtilityClass, classes);
};
var ButtonGroupRoot = styled("div", {
	name: "MuiButtonGroup",
	slot: "Root",
	overridesResolver
})(memoTheme(({ theme }) => ({
	display: "inline-flex",
	borderRadius: (theme.vars || theme).shape.borderRadius,
	variants: [
		{
			props: { variant: "contained" },
			style: {
				boxShadow: (theme.vars || theme).shadows[2],
				[`& .${buttonGroupClasses.grouped}`]: {
					boxShadow: "none",
					"&:hover": { boxShadow: "none" }
				}
			}
		},
		{
			props: { disableElevation: true },
			style: { boxShadow: "none" }
		},
		{
			props: { fullWidth: true },
			style: { width: "100%" }
		},
		{
			props: { orientation: "vertical" },
			style: {
				flexDirection: "column",
				[`& .${buttonGroupClasses.lastButton},& .${buttonGroupClasses.middleButton}`]: {
					borderTopRightRadius: 0,
					borderTopLeftRadius: 0
				},
				[`& .${buttonGroupClasses.firstButton},& .${buttonGroupClasses.middleButton}`]: {
					borderBottomRightRadius: 0,
					borderBottomLeftRadius: 0
				}
			}
		},
		{
			props: { orientation: "horizontal" },
			style: {
				[`& .${buttonGroupClasses.firstButton},& .${buttonGroupClasses.middleButton}`]: {
					borderTopRightRadius: 0,
					borderBottomRightRadius: 0
				},
				[`& .${buttonGroupClasses.lastButton},& .${buttonGroupClasses.middleButton}`]: {
					borderTopLeftRadius: 0,
					borderBottomLeftRadius: 0
				}
			}
		},
		{
			props: {
				variant: "text",
				orientation: "horizontal"
			},
			style: { [`& .${buttonGroupClasses.firstButton},& .${buttonGroupClasses.middleButton}`]: {
				borderRight: theme.vars ? `1px solid ${theme.alpha(theme.vars.palette.common.onBackground, .23)}` : `1px solid ${theme.palette.mode === "light" ? "rgba(0, 0, 0, 0.23)" : "rgba(255, 255, 255, 0.23)"}`,
				[`&.${buttonGroupClasses.disabled}`]: { borderRight: `1px solid ${(theme.vars || theme).palette.action.disabled}` }
			} }
		},
		{
			props: {
				variant: "text",
				orientation: "vertical"
			},
			style: { [`& .${buttonGroupClasses.firstButton},& .${buttonGroupClasses.middleButton}`]: {
				borderBottom: theme.vars ? `1px solid ${theme.alpha(theme.vars.palette.common.onBackground, .23)}` : `1px solid ${theme.palette.mode === "light" ? "rgba(0, 0, 0, 0.23)" : "rgba(255, 255, 255, 0.23)"}`,
				[`&.${buttonGroupClasses.disabled}`]: { borderBottom: `1px solid ${(theme.vars || theme).palette.action.disabled}` }
			} }
		},
		...Object.entries(theme.palette).filter(createSimplePaletteValueFilter()).flatMap(([color]) => [{
			props: {
				variant: "text",
				color
			},
			style: { [`& .${buttonGroupClasses.firstButton},& .${buttonGroupClasses.middleButton}`]: { borderColor: theme.alpha((theme.vars || theme).palette[color].main, .5) } }
		}]),
		{
			props: {
				variant: "outlined",
				orientation: "horizontal"
			},
			style: {
				[`& .${buttonGroupClasses.firstButton},& .${buttonGroupClasses.middleButton}`]: {
					borderRightColor: "transparent",
					"&:hover": { borderRightColor: "currentColor" }
				},
				[`& .${buttonGroupClasses.lastButton},& .${buttonGroupClasses.middleButton}`]: { marginLeft: -1 }
			}
		},
		{
			props: {
				variant: "outlined",
				orientation: "vertical"
			},
			style: {
				[`& .${buttonGroupClasses.firstButton},& .${buttonGroupClasses.middleButton}`]: {
					borderBottomColor: "transparent",
					"&:hover": { borderBottomColor: "currentColor" }
				},
				[`& .${buttonGroupClasses.lastButton},& .${buttonGroupClasses.middleButton}`]: { marginTop: -1 }
			}
		},
		{
			props: {
				variant: "contained",
				orientation: "horizontal"
			},
			style: { [`& .${buttonGroupClasses.firstButton},& .${buttonGroupClasses.middleButton}`]: {
				borderRight: `1px solid ${(theme.vars || theme).palette.grey[400]}`,
				[`&.${buttonGroupClasses.disabled}`]: { borderRight: `1px solid ${(theme.vars || theme).palette.action.disabled}` }
			} }
		},
		{
			props: {
				variant: "contained",
				orientation: "vertical"
			},
			style: { [`& .${buttonGroupClasses.firstButton},& .${buttonGroupClasses.middleButton}`]: {
				borderBottom: `1px solid ${(theme.vars || theme).palette.grey[400]}`,
				[`&.${buttonGroupClasses.disabled}`]: { borderBottom: `1px solid ${(theme.vars || theme).palette.action.disabled}` }
			} }
		},
		...Object.entries(theme.palette).filter(createSimplePaletteValueFilter(["dark"])).map(([color]) => ({
			props: {
				variant: "contained",
				color
			},
			style: { [`& .${buttonGroupClasses.firstButton},& .${buttonGroupClasses.middleButton}`]: { borderColor: (theme.vars || theme).palette[color].dark } }
		}))
	],
	[`& .${buttonGroupClasses.grouped}`]: { minWidth: 40 }
})));
var ButtonGroup = /*#__PURE__*/ import_react.forwardRef(function ButtonGroup(inProps, ref) {
	const props = useDefaultProps({
		props: inProps,
		name: "MuiButtonGroup"
	});
	const { children, className, color = "primary", component = "div", disabled = false, disableElevation = false, disableFocusRipple = false, disableRipple = false, fullWidth = false, orientation = "horizontal", size = "medium", variant = "outlined", ...other } = props;
	const ownerState = {
		...props,
		color,
		component,
		disabled,
		disableElevation,
		disableFocusRipple,
		disableRipple,
		fullWidth,
		orientation,
		size,
		variant
	};
	const classes = useUtilityClasses(ownerState);
	const context = import_react.useMemo(() => ({
		className: classes.grouped,
		color,
		disabled,
		disableElevation,
		disableFocusRipple,
		disableRipple,
		fullWidth,
		size,
		variant
	}), [
		color,
		disabled,
		disableElevation,
		disableFocusRipple,
		disableRipple,
		fullWidth,
		size,
		variant,
		classes.grouped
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
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ButtonGroupRoot, {
		as: component,
		role: "group",
		className: clsx(classes.root, className),
		ref,
		ownerState,
		...other,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ButtonGroupContext.Provider, {
			value: context,
			children: validChildren.map((child, index) => {
				return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ButtonGroupButtonContext.Provider, {
					value: getButtonPositionClassName(index),
					children: child
				}, index);
			})
		})
	});
});
// src/components/crew/ReplacementRosterPanel.jsx
var ReplacementRosterPanel_exports = /* @__PURE__ */ __exportAll({ default: () => ReplacementRosterPanel });
var import_dayjs_min = /* @__PURE__ */ __toESM(require_dayjs_min(), 1);
var BASE_5_DEPARTMENTS = [
	"System Operation",
	"Market Operation",
	"SCADA",
	"Communication",
	"Contracts"
];
function ReplacementRosterPanel({ onRefreshReplacements }) {
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [config, setConfig] = (0, import_react.useState)(null);
	const [matrixData, setMatrixData] = (0, import_react.useState)([]);
	const [rejections, setRejections] = (0, import_react.useState)([]);
	const [longLeaves, setLongLeaves] = (0, import_react.useState)([]);
	const [selectedMonth, setSelectedMonth] = (0, import_react.useState)((0, import_dayjs_min.default)().format("YYYY-MM"));
	const [activeTab, setActiveTab] = (0, import_react.useState)(0);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [selectedPoolFilter, setSelectedPoolFilter] = (0, import_react.useState)("ALL");
	const [dutySortAsc, setDutySortAsc] = (0, import_react.useState)(true);
	const [cooldownIterations, setCooldownIterations] = (0, import_react.useState)(2);
	const [updatingCooldown, setUpdatingCooldown] = (0, import_react.useState)(false);
	const [selectedDepts, setSelectedDepts] = (0, import_react.useState)(BASE_5_DEPARTMENTS);
	const [savingDepts, setSavingDepts] = (0, import_react.useState)(false);
	const [actionNotice, setActionNotice] = (0, import_react.useState)(null);
	const [allocating, setAllocating] = (0, import_react.useState)(false);
	const [allocationResult, setAllocationResult] = (0, import_react.useState)(null);
	const [allocateModalOpen, setAllocateModalOpen] = (0, import_react.useState)(false);
	const [rejectDialog, setRejectDialog] = (0, import_react.useState)({
		open: false,
		leaveId: "",
		leaveData: null,
		canReject: false,
		roleTitle: "",
		reason: "",
		submitting: false,
		error: ""
	});
	const [auditDialog, setAuditDialog] = (0, import_react.useState)({
		open: false,
		employee: null,
		records: []
	});
	const [resendingMailDate, setResendingMailDate] = (0, import_react.useState)(null);
	const handleResendRevocationMail = async (record) => {
		const eid = auditDialog.employee?.employeeId;
		setResendingMailDate(record.date);
		try {
			const res = await api.post("/replacement/trigger-cancellation-mail", {
				employeeId: eid,
				date: record.date,
				shift: record.duty || record.dutyType || record.assignedDuty || "Shift",
				reason: record.comment || record.reason || record.denialReason || "Duty denied / revoked by Officer"
			});
			alert(res.data?.message || "Revocation notification email sent successfully.");
		} catch (err) {
			alert(err.response?.data?.detail || "Failed to send revocation email.");
		} finally {
			setResendingMailDate(null);
		}
	};
	const [policyDialog, setPolicyDialog] = (0, import_react.useState)({
		open: false,
		group: null,
		policy: "sequential",
		permanentEmployeeId: "",
		submitting: false
	});
	const [savingPool, setSavingPool] = (0, import_react.useState)(false);
	const loadData = (0, import_react.useCallback)(async () => {
		setLoading(true);
		try {
			const [cfgRes, matRes] = await Promise.all([api.get("/replacement/roster/config"), api.get("/replacement/roster/matrix", { params: { month: selectedMonth } })]);
			setConfig(cfgRes.data || null);
			setMatrixData(matRes.data?.matrix || []);
			setCooldownIterations(matRes.data?.denialCooldownIterations || cfgRes.data?.denialCooldownIterations || 2);
			setRejections(matRes.data?.rejections || []);
			setLongLeaves(matRes.data?.longDurationLeaves || []);
		} catch (err) {
			console.error("Error loading replacement roster data:", err);
			setActionNotice({
				severity: "error",
				text: err.response?.data?.detail || "Failed to load replacement roster data."
			});
		} finally {
			setLoading(false);
		}
	}, [selectedMonth]);
	(0, import_react.useEffect)(() => {
		loadData();
	}, [loadData]);
	(0, import_react.useEffect)(() => {
		if (config?.selectedDepartments && Array.isArray(config.selectedDepartments) && config.selectedDepartments.length > 0) setSelectedDepts(config.selectedDepartments);
	}, [config?.selectedDepartments]);
	const handleToggleDepartment = (dept) => {
		setSelectedDepts((prev) => {
			if (prev.includes(dept)) {
				if (prev.length <= 1) return prev;
				return prev.filter((d) => d !== dept);
			} else return [...prev, dept];
		});
	};
	const handleSaveSelectedDepartments = async () => {
		setSavingDepts(true);
		try {
			const res = await api.put("/replacement/roster/config", { selectedDepartments: selectedDepts });
			setConfig(res.data);
			setActionNotice({
				severity: "success",
				text: "Sequential roster candidate pools updated based on selected base departments."
			});
		} catch (err) {
			setActionNotice({
				severity: "error",
				text: err.response?.data?.detail || "Failed to update base departments for sequential roster."
			});
		} finally {
			setSavingDepts(false);
		}
	};
	(0, import_react.useEffect)(() => {
		const params = new URLSearchParams(window.location.search);
		const action = params.get("action");
		const leaveId = params.get("leaveId");
		if (action === "review" && leaveId) openRejectionModal(leaveId);
	}, []);
	const openRejectionModal = async (leaveId) => {
		setRejectDialog({
			open: true,
			leaveId,
			leaveData: null,
			canReject: false,
			roleTitle: "",
			reason: "",
			submitting: false,
			error: ""
		});
		try {
			const res = await api.get(`/replacement/roster/can-reject/${leaveId}`);
			setRejectDialog((prev) => ({
				...prev,
				leaveData: res.data,
				canReject: Boolean(res.data.canReject),
				roleTitle: res.data.roleTitle || ""
			}));
		} catch (err) {
			setRejectDialog((prev) => ({
				...prev,
				error: err.response?.data?.detail || "Unable to check rejection permissions for this leave."
			}));
		}
	};
	const submitRejection = async () => {
		if (!rejectDialog.reason.trim()) {
			setRejectDialog((prev) => ({
				...prev,
				error: "Rejection comment/reason is required."
			}));
			return;
		}
		setRejectDialog((prev) => ({
			...prev,
			submitting: true,
			error: ""
		}));
		try {
			const res = await api.post(`/replacement/roster/reject/${rejectDialog.leaveId}`, { comment: rejectDialog.reason.trim() });
			setActionNotice({
				severity: "success",
				text: `Replacement assignment successfully rejected and released. Counter incremented to ${res.data?.newRejectionCount ?? ""}.`
			});
			setRejectDialog((prev) => ({
				...prev,
				open: false,
				submitting: false
			}));
			loadData();
			if (onRefreshReplacements) onRefreshReplacements();
		} catch (err) {
			setRejectDialog((prev) => ({
				...prev,
				submitting: false,
				error: err.response?.data?.detail || "Failed to reject replacement assignment."
			}));
		}
	};
	const toggleTestMode = async (enabled) => {
		try {
			const res = await api.put("/replacement/roster/config", { testMode: enabled });
			setConfig(res.data);
			setActionNotice({
				severity: "info",
				text: `Replacement roster switched to ${enabled ? "TEST MODE (Simulation)" : "LIVE MODE (Production)"}.`
			});
		} catch (err) {
			setActionNotice({
				severity: "error",
				text: err.response?.data?.detail || "Failed to update test mode."
			});
		}
	};
	const toggleAutoScheduler = async (enabled) => {
		try {
			const res = await api.put("/replacement/roster/config", {
				autoSchedulerEnabled: enabled,
				isPaused: !enabled
			});
			setConfig(res.data);
			setActionNotice({
				severity: enabled ? "success" : "warning",
				text: `Auto sequential replacement scheduler is now ${enabled ? "ACTIVE (Runs daily at 07:00 IST)" : "PAUSED (No automatic duty allocations will be made)"}.`
			});
		} catch (err) {
			setActionNotice({
				severity: "error",
				text: err.response?.data?.detail || "Failed to update auto scheduler state."
			});
		}
	};
	const movePoolItem = (poolKey, index, direction) => {
		if (!config || !config[poolKey]) return;
		const list = [...config[poolKey]];
		const targetIdx = index + direction;
		if (targetIdx < 0 || targetIdx >= list.length) return;
		const temp = list[index];
		list[index] = list[targetIdx];
		list[targetIdx] = temp;
		setConfig((prev) => ({
			...prev,
			[poolKey]: list
		}));
	};
	const savePoolOrder = async (poolKey) => {
		if (!config) return;
		setSavingPool(true);
		try {
			const payload = { [poolKey]: config[poolKey] };
			const res = await api.put("/replacement/roster/config", payload);
			setConfig(res.data);
			setActionNotice({
				severity: "success",
				text: `Pool sequence updated successfully.`
			});
		} catch (err) {
			setActionNotice({
				severity: "error",
				text: err.response?.data?.detail || "Failed to save pool sequence."
			});
		} finally {
			setSavingPool(false);
		}
	};
	const triggerAutoAllocate = async (force = false, testMode = null) => {
		setAllocating(true);
		setAllocationResult(null);
		try {
			const res = await api.post("/replacement/roster/auto-allocate", {
				force,
				test_mode: testMode !== null ? testMode : config?.testMode
			});
			setAllocationResult(res.data);
			setAllocateModalOpen(true);
			loadData();
			if (onRefreshReplacements) onRefreshReplacements();
		} catch (err) {
			setActionNotice({
				severity: "error",
				text: err.response?.data?.detail || "Auto-allocation failed to execute."
			});
		} finally {
			setAllocating(false);
		}
	};
	const [triggeringMail, setTriggeringMail] = (0, import_react.useState)(false);
	const handleTriggerDutyMail = async (employeeId, dutyDate, shift, employeeName) => {
		setTriggeringMail(true);
		try {
			const res = await api.post("/replacement/trigger-duty-mail", {
				employeeId,
				date: dutyDate,
				shift
			});
			setActionNotice({
				severity: "success",
				text: res.data?.message || `Duty notification email sent to ${employeeName || employeeId}.`
			});
			loadData();
		} catch (err) {
			setActionNotice({
				severity: "error",
				text: err.response?.data?.detail || `Failed to trigger email to ${employeeName || employeeId}.`
			});
		} finally {
			setTriggeringMail(false);
		}
	};
	const openPolicyDialog = (group) => {
		setPolicyDialog({
			open: true,
			group,
			policy: group.policy || "sequential",
			permanentEmployeeId: group.permanentEmployeeId || "",
			submitting: false
		});
	};
	const submitPolicy = async () => {
		if (!policyDialog.group) return;
		setPolicyDialog((prev) => ({
			...prev,
			submitting: true
		}));
		try {
			await api.post("/replacement/roster/long-duration-policy", {
				leaveGroupId: policyDialog.group.leaveGroupId,
				policy: policyDialog.policy,
				permanentEmployeeId: policyDialog.policy === "permanent" ? policyDialog.permanentEmployeeId : null
			});
			setActionNotice({
				severity: "success",
				text: `Long duration policy configured as "${policyDialog.policy === "permanent" ? "Permanent Single Replacement" : "Sequential Round-Robin"}" for ${policyDialog.group.employeeName}.`
			});
			setPolicyDialog((prev) => ({
				...prev,
				open: false,
				submitting: false
			}));
			loadData();
		} catch (err) {
			setActionNotice({
				severity: "error",
				text: err.response?.data?.detail || "Failed to set policy."
			});
			setPolicyDialog((prev) => ({
				...prev,
				submitting: false
			}));
		}
	};
	const filteredMatrix = (0, import_react.useMemo)(() => {
		let list = matrixData;
		if (selectedPoolFilter && selectedPoolFilter !== "ALL") list = list.filter((m) => m.poolCategory === selectedPoolFilter || m.pool === selectedPoolFilter);
		if (searchQuery.trim()) {
			const q = searchQuery.toLowerCase();
			list = list.filter((m) => (m.employeeName || "").toLowerCase().includes(q) || (m.employeeId || "").toLowerCase().includes(q) || (m.designation || "").toLowerCase().includes(q));
		}
		return list;
	}, [
		matrixData,
		searchQuery,
		selectedPoolFilter
	]);
	const maxDutiesCount = (0, import_react.useMemo)(() => {
		const counts = filteredMatrix.map((m) => (m.duties || []).length);
		const max = counts.length > 0 ? Math.max(...counts) : 0;
		return Math.max(5, max);
	}, [filteredMatrix]);
	const sicPoolCount = (0, import_react.useMemo)(() => {
		if (config?.sicPool && config.sicPool.length > 0) return config.sicPool.length;
		return matrixData.filter((m) => m.pool === "SIC" || m.poolCategory === "SIC").length;
	}, [config, matrixData]);
	const shiftEngPoolCount = (0, import_react.useMemo)(() => {
		if (config?.shiftEngineerPool && config.shiftEngineerPool.length > 0) return config.shiftEngineerPool.length;
		return matrixData.filter((m) => m.pool === "Shift Engineer" || m.poolCategory === "Shift Engineer").length;
	}, [config, matrixData]);
	const totalDutiesAssigned = (0, import_react.useMemo)(() => matrixData.reduce((acc, curr) => acc + (curr.totalDuties || 0), 0), [matrixData]);
	const totalRejectionsCount = (0, import_react.useMemo)(() => matrixData.reduce((acc, curr) => acc + (curr.rejectionCount || 0), 0), [matrixData]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			width: "100%",
			mt: 1
		},
		children: [
			actionNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: actionNotice.severity,
				onClose: () => setActionNotice(null),
				sx: {
					mb: 2.5,
					borderRadius: 2
				},
				children: actionNotice.text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 0,
				sx: {
					p: 2.5,
					mb: 3,
					borderRadius: 3,
					background: "linear-gradient(135deg, #0A192F 0%, #0D2D5E 60%, #154580 100%)",
					color: "#FFFFFF",
					boxShadow: "0 10px 30px rgba(10, 25, 47, 0.18)"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
					container: true,
					spacing: 2.5,
					alignItems: "center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						item: true,
						xs: 12,
						md: 7,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1.5,
							alignItems: "center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									p: 1.2,
									borderRadius: 2,
									bgcolor: "rgba(255, 255, 255, 0.12)",
									display: "flex",
									alignItems: "center",
									justifyContent: "center"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
									size: 24,
									color: "#60A5FA"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								alignItems: "center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "h6",
									sx: {
										fontWeight: 800,
										color: "#FFFFFF",
										letterSpacing: "-0.02em"
									},
									children: "Sequential Replacement Rostering & Duty Matrix"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
										size: 13,
										color: "#FFFFFF"
									}),
									label: "D-5 Automation",
									sx: {
										bgcolor: "rgba(59, 130, 246, 0.3)",
										color: "#93C5FD",
										fontWeight: 700,
										border: "1px solid rgba(147, 197, 253, 0.3)"
									}
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "body2",
								sx: {
									color: "rgba(255, 255, 255, 0.75)",
									mt: .3
								},
								children: "Two separate sequential pools (SIC & Shift Engineer). Auto-allocated on D-5. Protected frontend rejection with rejection counters."
							})] })]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						item: true,
						xs: 12,
						md: 5,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								sm: "row"
							},
							spacing: 2,
							justifyContent: "flex-end",
							alignItems: "center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										bgcolor: "rgba(0, 0, 0, 0.25)",
										px: 2,
										py: 1,
										borderRadius: 2.5,
										border: "1px solid rgba(255, 255, 255, 0.12)",
										display: "flex",
										alignItems: "center",
										gap: 1.2
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: { textAlign: "right" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "caption",
											sx: {
												display: "block",
												color: "rgba(255, 255, 255, 0.6)",
												fontWeight: 700
											},
											children: "ROSTER MODE"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "body2",
											sx: {
												fontWeight: 800,
												color: config?.testMode ? "#FCD34D" : "#34D399"
											},
											children: config?.testMode ? "🧪 Test Basis" : "🚀 Live Duty"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: !config?.testMode,
										onChange: (e) => toggleTestMode(!e.target.checked),
										color: "success",
										disabled: loading
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										bgcolor: config?.autoSchedulerEnabled && !config?.isPaused ? "rgba(16, 185, 129, 0.15)" : "rgba(245, 158, 11, 0.15)",
										px: 2,
										py: 1,
										borderRadius: 2.5,
										border: config?.autoSchedulerEnabled && !config?.isPaused ? "1px solid rgba(52, 211, 153, 0.4)" : "1px solid rgba(245, 158, 11, 0.4)",
										display: "flex",
										alignItems: "center",
										gap: 1.2
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: { textAlign: "right" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "caption",
											sx: {
												display: "block",
												color: "rgba(255, 255, 255, 0.7)",
												fontWeight: 700
											},
											children: "AUTO SCHEDULER"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "body2",
											sx: {
												fontWeight: 800,
												color: config?.autoSchedulerEnabled && !config?.isPaused ? "#34D399" : "#FBBF24"
											},
											children: config?.autoSchedulerEnabled && !config?.isPaused ? "▶ Active (07:00)" : "⏸ Paused"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: Boolean(config?.autoSchedulerEnabled && !config?.isPaused),
										onChange: (e) => toggleAutoScheduler(e.target.checked),
										color: "success",
										disabled: loading
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "contained",
									onClick: () => triggerAutoAllocate(false),
									disabled: allocating || loading,
									startIcon: allocating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
										size: 16,
										color: "inherit"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16 }),
									sx: {
										bgcolor: "#2563EB",
										"&:hover": { bgcolor: "#1D4ED8" },
										fontWeight: 800,
										textTransform: "none",
										px: 2.2,
										py: 1.1,
										borderRadius: 2.5,
										boxShadow: "0 4px 14px rgba(37, 99, 235, 0.4)"
									},
									children: allocating ? "Allocating..." : "Run D-5 Allocation"
								})
							]
						})
					})]
				})
			}),
			(!config?.autoSchedulerEnabled || config?.isPaused) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "warning",
				variant: "filled",
				sx: {
					mb: 2.5,
					borderRadius: 2.5,
					bgcolor: "#78350F",
					color: "#FEF3C7",
					boxShadow: "0 2px 10px rgba(0, 0, 0, 0.08)",
					display: "flex",
					alignItems: "center"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					variant: "body2",
					sx: { fontWeight: 800 },
					children: "⏸ Auto Scheduler of Replacement (Sequential) is currently PAUSED"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					variant: "caption",
					sx: {
						color: "#FDE68A",
						display: "block",
						mt: .3
					},
					children: [
						"Automatic sequential duty allocations at 07:00 AM (D-5 notice) are suspended. To activate or test, toggle the switch above or click ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Run D-5 Allocation" }),
						" for manual control."
					]
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
				container: true,
				spacing: 2,
				sx: { mb: 3 },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						item: true,
						xs: 12,
						sm: 6,
						md: 3,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							elevation: 0,
							sx: {
								p: 2,
								borderRadius: 2.5,
								border: "1px solid #E2E8F0",
								bgcolor: "#FFFFFF"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								alignItems: "center",
								spacing: 1.8,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										p: 1.3,
										borderRadius: 2,
										bgcolor: "#EFF6FF",
										color: "#2563EB"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 22 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "caption",
									sx: {
										color: "#64748B",
										fontWeight: 700,
										textTransform: "uppercase"
									},
									children: "SIC Pool Active"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									variant: "h5",
									sx: {
										fontWeight: 800,
										color: "#0F172A"
									},
									children: [sicPoolCount, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										component: "span",
										variant: "caption",
										sx: {
											ml: 1,
											color: "#10B981",
											fontWeight: 700
										},
										children: ["Next: #", (config?.nextSicIndex || 0) % (sicPoolCount || 1) + 1]
									})]
								})] })]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						item: true,
						xs: 12,
						sm: 6,
						md: 3,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							elevation: 0,
							sx: {
								p: 2,
								borderRadius: 2.5,
								border: "1px solid #E2E8F0",
								bgcolor: "#FFFFFF"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								alignItems: "center",
								spacing: 1.8,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										p: 1.3,
										borderRadius: 2,
										bgcolor: "#F0FDF4",
										color: "#16A34A"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { size: 22 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "caption",
									sx: {
										color: "#64748B",
										fontWeight: 700,
										textTransform: "uppercase"
									},
									children: "Shift Engg Pool"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									variant: "h5",
									sx: {
										fontWeight: 800,
										color: "#0F172A"
									},
									children: [shiftEngPoolCount, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										component: "span",
										variant: "caption",
										sx: {
											ml: 1,
											color: "#10B981",
											fontWeight: 700
										},
										children: ["Next: #", (config?.nextShiftEngineerIndex || 0) % (shiftEngPoolCount || 1) + 1]
									})]
								})] })]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						item: true,
						xs: 12,
						sm: 6,
						md: 3,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							elevation: 0,
							sx: {
								p: 2,
								borderRadius: 2.5,
								border: "1px solid #E2E8F0",
								bgcolor: "#FFFFFF"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								alignItems: "center",
								spacing: 1.8,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										p: 1.3,
										borderRadius: 2,
										bgcolor: "#FAF5FF",
										color: "#9333EA"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 22 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									variant: "caption",
									sx: {
										color: "#64748B",
										fontWeight: 700,
										textTransform: "uppercase"
									},
									children: [
										"Duties Allocated (",
										selectedMonth || "All",
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "h5",
									sx: {
										fontWeight: 800,
										color: "#0F172A"
									},
									children: totalDutiesAssigned
								})] })]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						item: true,
						xs: 12,
						sm: 6,
						md: 3,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							elevation: 0,
							sx: {
								p: 2,
								borderRadius: 2.5,
								border: "1px solid #E2E8F0",
								bgcolor: "#FFFFFF"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								alignItems: "center",
								spacing: 1.8,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										p: 1.3,
										borderRadius: 2,
										bgcolor: "#FEF2F2",
										color: "#DC2626"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTriangle, { size: 22 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "caption",
									sx: {
										color: "#64748B",
										fontWeight: 700,
										textTransform: "uppercase"
									},
									children: "Rejections Logged"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "h5",
									sx: {
										fontWeight: 800,
										color: totalRejectionsCount > 0 ? "#DC2626" : "#0F172A"
									},
									children: totalRejectionsCount
								})] })]
							})
						})
					})
				]
			}),
			longLeaves && longLeaves.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 0,
				sx: {
					p: 2,
					mb: 3,
					borderRadius: 2.5,
					border: "1px solid #FED7AA",
					bgcolor: "#FFF7ED"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						sm: "row"
					},
					justifyContent: "space-between",
					alignItems: "center",
					spacing: 2,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1.5,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								p: 1,
								borderRadius: 2,
								bgcolor: "#FDBA74",
								color: "#9A3412"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 20 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							variant: "subtitle2",
							sx: {
								fontWeight: 800,
								color: "#9A3412"
							},
							children: [
								"Long-Duration Leave Detected (",
								longLeaves.length,
								" upcoming block",
								longLeaves.length > 1 ? "s" : "",
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							variant: "caption",
							sx: { color: "#C2410C" },
							children: [
								"Leaves spanning ≥ ",
								config?.longDurationThreshold || 3,
								" consecutive days require Admin decision: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Permanent Replacement" }),
								" (single person throughout) or ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Sequential Round-Robin" }),
								"."
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outlined",
						size: "small",
						onClick: () => setActiveTab(3),
						sx: {
							borderColor: "#EA580C",
							color: "#EA580C",
							fontWeight: 800,
							textTransform: "none",
							borderRadius: 2,
							"&:hover": {
								bgcolor: "#FFEDD5",
								borderColor: "#C2410C"
							}
						},
						children: "Review Long Duration Leaves"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				elevation: 0,
				sx: {
					p: 2,
					mb: 3,
					borderRadius: 2.5,
					border: "1px solid #CBD5E1",
					bgcolor: "#F8FAFC"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						sm: "row"
					},
					justifyContent: "space-between",
					alignItems: {
						xs: "flex-start",
						sm: "center"
					},
					spacing: 1.5,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							variant: "subtitle2",
							sx: {
								fontWeight: 800,
								color: "#1E293B"
							},
							children: "Sequential Roster Included Base Departments:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: `${selectedDepts.length} of 5 Active`,
							color: "primary",
							sx: {
								height: 20,
								fontSize: 11,
								fontWeight: 700
							}
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						variant: "caption",
						sx: {
							color: "#64748B",
							display: "block",
							mt: .3
						},
						children: "Select which of the 5 base departments are included in sequential replacement pools. Employees with 'None' in Duty Type or Category are excluded."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						size: "small",
						disabled: savingDepts || config?.selectedDepartments && config.selectedDepartments.length === selectedDepts.length && config.selectedDepartments.every((d) => selectedDepts.includes(d)),
						onClick: handleSaveSelectedDepartments,
						sx: {
							textTransform: "none",
							fontWeight: 800,
							borderRadius: 2,
							px: 2,
							whiteSpace: "nowrap"
						},
						children: savingDepts ? "Updating Pools..." : "Save Department Selection"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
					direction: "row",
					spacing: 1,
					flexWrap: "wrap",
					sx: {
						mt: 1.5,
						gap: 1
					},
					children: BASE_5_DEPARTMENTS.map((dept) => {
						const isSelected = selectedDepts.includes(dept);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							label: dept,
							clickable: true,
							color: isSelected ? "primary" : "default",
							variant: isSelected ? "filled" : "outlined",
							onClick: () => handleToggleDepartment(dept),
							sx: {
								fontWeight: 700,
								fontSize: 12,
								py: 1.8,
								borderColor: isSelected ? "primary.main" : "#CBD5E1"
							}
						}, dept);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				elevation: 0,
				sx: {
					borderRadius: 3,
					border: "1px solid #E2E8F0",
					overflow: "hidden",
					mb: 3
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
						value: activeTab,
						onChange: (_, val) => setActiveTab(val),
						sx: {
							px: 2,
							borderBottom: "1px solid #E2E8F0",
							bgcolor: "#F8FAFC",
							"& .MuiTab-root": {
								textTransform: "none",
								fontWeight: 700,
								fontSize: "0.92rem",
								py: 2
							}
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 17 }),
								iconPosition: "start",
								label: "Employee Duty & Rejection Matrix"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 17 }),
								iconPosition: "start",
								label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .8,
									alignItems: "center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SIC Pool" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: sicPoolCount,
										sx: {
											height: 20,
											fontSize: 11,
											fontWeight: 800
										}
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { size: 17 }),
								iconPosition: "start",
								label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .8,
									alignItems: "center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Shift Engineer Pool" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: shiftEngPoolCount,
										sx: {
											height: 20,
											fontSize: 11,
											fontWeight: 800
										}
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 17 }),
								iconPosition: "start",
								label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .8,
									alignItems: "center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Long Duration Policies" }), longLeaves.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: longLeaves.length,
										color: "warning",
										sx: {
											height: 20,
											fontSize: 11,
											fontWeight: 800
										}
									})]
								})
							})
						]
					}),
					activeTab === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: { p: 2.5 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: {
									xs: "column",
									md: "row"
								},
								spacing: 2,
								justifyContent: "space-between",
								alignItems: {
									xs: "stretch",
									md: "center"
								},
								sx: { mb: 2.5 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										sm: "row"
									},
									spacing: 1.5,
									alignItems: "center",
									flexWrap: "wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											placeholder: "Search employee by name, ID or role...",
											value: searchQuery,
											onChange: (e) => setSearchQuery(e.target.value),
											sx: { minWidth: 260 }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: .8,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													label: `All (${matrixData.length})`,
													onClick: () => setSelectedPoolFilter("ALL"),
													color: selectedPoolFilter === "ALL" ? "primary" : "default",
													variant: selectedPoolFilter === "ALL" ? "filled" : "outlined",
													size: "small",
													sx: {
														fontWeight: 700,
														cursor: "pointer"
													}
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													label: `SIC (${sicPoolCount})`,
													onClick: () => setSelectedPoolFilter("SIC"),
													color: selectedPoolFilter === "SIC" ? "primary" : "default",
													variant: selectedPoolFilter === "SIC" ? "filled" : "outlined",
													size: "small",
													sx: {
														fontWeight: 700,
														cursor: "pointer"
													}
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													label: `Shift Engg (${shiftEngPoolCount})`,
													onClick: () => setSelectedPoolFilter("Shift Engineer"),
													color: selectedPoolFilter === "Shift Engineer" ? "primary" : "default",
													variant: selectedPoolFilter === "Shift Engineer" ? "filled" : "outlined",
													size: "small",
													sx: {
														fontWeight: 700,
														cursor: "pointer"
													}
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											type: "month",
											label: "Filter Month",
											InputLabelProps: { shrink: true },
											value: selectedMonth,
											onChange: (e) => setSelectedMonth(e.target.value),
											sx: { width: 150 }
										}),
										selectedMonth && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "text",
											onClick: () => setSelectedMonth(""),
											sx: {
												textTransform: "none",
												color: "#64748B",
												fontWeight: 700,
												minWidth: "auto",
												px: 1
											},
											children: "All Months"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									alignItems: "center",
									justifyContent: "flex-end",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
										title: dutySortAsc ? "Showing Duty 1 as earliest duty assigned" : "Showing Duty 1 as most recent duty assigned",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "outlined",
											onClick: () => setDutySortAsc(!dutySortAsc),
											startIcon: dutySortAsc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { size: 14 }),
											sx: {
												textTransform: "none",
												fontWeight: 700,
												borderRadius: 2,
												borderColor: "#CBD5E1",
												color: "#334155",
												fontSize: 12
											},
											children: dutySortAsc ? "Duty 1 = Earliest" : "Duty 1 = Recent"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "contained",
										size: "small",
										onClick: loadData,
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 14 }),
										disabled: loading,
										sx: {
											textTransform: "none",
											fontWeight: 800,
											borderRadius: 2,
											bgcolor: "#2563EB",
											"&:hover": { bgcolor: "#1D4ED8" }
										},
										children: "Refresh Matrix"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
								elevation: 0,
								sx: {
									p: 2,
									mb: 2,
									borderRadius: 2.5,
									bgcolor: "#F8FAFC",
									border: "1px solid #E2E8F0",
									borderLeft: "5px solid #2563EB"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										md: "row"
									},
									justifyContent: "space-between",
									alignItems: {
										xs: "flex-start",
										md: "center"
									},
									spacing: 1.5,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: { flex: 1 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											alignItems: "center",
											spacing: 1,
											sx: { mb: .5 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "subtitle2",
												sx: {
													fontWeight: 800,
													color: "#0F172A",
													display: "flex",
													alignItems: "center",
													gap: .8
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "⚖️" }), " Sequential Allocation Denial & Deferral Policy"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: `Active Policy: ${cooldownIterations} Iterations Cooldown`,
												color: "primary",
												sx: {
													fontWeight: 800,
													height: 22,
													fontSize: 11
												}
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											variant: "body2",
											sx: {
												color: "#475569",
												fontSize: 12.5,
												lineHeight: 1.5
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Open Allocation Rule:" }),
												" When an assigned replacement duty is denied by an employee or their reporting officer, the denial record is logged in this pool and the candidate enters a ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [cooldownIterations, "-iteration cooldown"] }),
												". During the subsequent ",
												cooldownIterations,
												" sequential pool allocations, their name is deferred. Once ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [cooldownIterations, " iterations"] }),
												" have elapsed, their name is automatically re-considered in standard round-robin sequence order."
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										alignItems: "center",
										spacing: 1,
										sx: {
											minWidth: 260,
											justifyContent: "flex-end"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "caption",
											sx: {
												fontWeight: 800,
												color: "#64748B",
												textTransform: "uppercase"
											},
											children: "Re-consider After:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonGroup, {
											size: "small",
											variant: "outlined",
											disabled: updatingCooldown,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: cooldownIterations === 2 ? "contained" : "outlined",
												onClick: () => handleSetCooldown(2),
												sx: {
													fontWeight: 800,
													textTransform: "none",
													fontSize: 12
												},
												children: "2 Iterations"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: cooldownIterations === 3 ? "contained" : "outlined",
												onClick: () => handleSetCooldown(3),
												sx: {
													fontWeight: 800,
													textTransform: "none",
													fontSize: 12
												},
												children: "3 Iterations"
											})]
										})]
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
								sx: {
									border: "1px solid #E2E8F0",
									borderRadius: 2.5,
									maxHeight: 560,
									boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
									overflowX: "auto"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									stickyHeader: true,
									size: "small",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										sx: { "& th": {
											bgcolor: "#F1F5F9",
											fontWeight: 800,
											color: "#334155",
											py: 1.4
										} },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												width: "50",
												align: "center",
												children: "#"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { minWidth: 200 },
												children: "Employee"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { minWidth: 120 },
												children: "Pool"
											}),
											Array.from({ length: maxDutiesCount }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
												align: "center",
												sx: { minWidth: 135 },
												children: ["Duty ", i + 1]
											}, i)),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												align: "center",
												sx: { minWidth: 100 },
												children: "Total Duties"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												align: "center",
												sx: { minWidth: 110 },
												children: "Rejections"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												align: "center",
												sx: { minWidth: 90 },
												children: "Actions"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: filteredMatrix.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										colSpan: maxDutiesCount + 6,
										align: "center",
										sx: {
											py: 6,
											color: "#64748B"
										},
										children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 26 }) : "No replacement duty records found."
									}) }) : filteredMatrix.map((item, idx) => {
										const sortedDuties = [...item.duties || []].sort((a, b) => {
											const da = a.date || "";
											const db = b.date || "";
											return dutySortAsc ? da.localeCompare(db) : db.localeCompare(da);
										});
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											hover: true,
											sx: {
												"&:hover": { bgcolor: "#F8FAFC" },
												"& td": { py: 1 }
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													align: "center",
													sx: {
														fontWeight: 700,
														color: "#64748B",
														fontSize: 12
													},
													children: idx + 1
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														variant: "body2",
														sx: {
															fontWeight: 800,
															color: "#0F172A",
															lineHeight: 1.3
														},
														children: item.employeeName
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														variant: "caption",
														sx: {
															color: "#64748B",
															fontSize: 11,
															display: "block"
														},
														children: [
															item.employeeId,
															" • ",
															item.designation || "Shift Crew"
														]
													}),
													item.isDeferred && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
														title: `Duty denied on ${item.latestDenial?.date || "recent shift"}. Deferral cooldown active: ${item.allocationsSinceDenial || 0} of ${item.denialCooldownIterations || cooldownIterations} sequential allocations completed. Will be automatically re-considered after ${item.deferralRemaining || 1} more allocation(s).`,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															label: `Deferred: ${item.allocationsSinceDenial || 0}/${item.denialCooldownIterations || cooldownIterations} iters (${item.deferralRemaining || 1} left)`,
															sx: {
																mt: .4,
																height: 18,
																fontSize: 9.5,
																fontWeight: 800,
																bgcolor: "#FFFBEB",
																color: "#B45309",
																border: "1px solid #FDE68A"
															}
														})
													}),
													item.hasRecentDenial && !item.isDeferred && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
														title: `Cooldown complete (${item.allocationsSinceDenial || 0} sequential allocations elapsed). Candidate is now eligible for round-robin assignment.`,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															label: `Re-eligible (${item.allocationsSinceDenial || 0}/${item.denialCooldownIterations || cooldownIterations} iters)`,
															sx: {
																mt: .4,
																height: 18,
																fontSize: 9.5,
																fontWeight: 800,
																bgcolor: "#F0FDF4",
																color: "#15803D",
																border: "1px solid #BBF7D0"
															}
														})
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: item.poolCategory || item.pool || "Shift Engineer",
													sx: {
														fontWeight: 700,
														fontSize: 11,
														height: 22,
														bgcolor: (item.poolCategory || item.pool) === "SIC" ? "#EFF6FF" : (item.poolCategory || item.pool) === "SIC & Shift Engineer" ? "#FAF5FF" : "#F0FDF4",
														color: (item.poolCategory || item.pool) === "SIC" ? "#1E40AF" : (item.poolCategory || item.pool) === "SIC & Shift Engineer" ? "#7E22CE" : "#15803D",
														border: "1px solid rgba(0,0,0,0.06)"
													}
												}) }),
												Array.from({ length: maxDutiesCount }).map((_, i) => {
													const duty = sortedDuties[i];
													if (!duty) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														align: "center",
														sx: {
															color: "#CBD5E1",
															fontSize: 14
														},
														children: "—"
													}, i);
													const dutyName = duty.duty || "Shift";
													const isMorning = dutyName.toLowerCase().includes("morn");
													const isEvening = dutyName.toLowerCase().includes("eve");
													const isNight = dutyName.toLowerCase().includes("night");
													const dutyDateStr = (0, import_dayjs_min.default)(duty.date).isValid() ? (0, import_dayjs_min.default)(duty.date).format("DD-MMM-YYYY") : duty.date || "—";
													const replacedName = typeof duty.replacedFor === "object" ? duty.replacedFor?.name : duty.replacedFor;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														align: "center",
														sx: { p: .8 },
														children: duty.isDenied || duty.status === "Denied" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
															sx: {
																p: .8,
																px: 1,
																borderRadius: 1.8,
																bgcolor: "#FFF1F2",
																border: "1px solid #FECDD3",
																boxShadow: "0 1px 3px rgba(225, 29, 72, 0.08)",
																display: "inline-flex",
																flexDirection: "column",
																gap: .35,
																alignItems: "center",
																minWidth: 125
															},
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																	variant: "caption",
																	sx: {
																		fontWeight: 800,
																		color: "#9F1239",
																		fontSize: 11
																	},
																	children: dutyDateStr
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
																	direction: "row",
																	spacing: .4,
																	alignItems: "center",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
																		size: "small",
																		label: `${dutyName} · Denied`,
																		sx: {
																			height: 18,
																			fontSize: 9.5,
																			fontWeight: 900,
																			bgcolor: "#FFE4E6",
																			color: "#BE123C",
																			border: "1px solid #FDA4AF"
																		}
																	}), duty.isSIC && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
																		size: "small",
																		label: "SIC",
																		sx: {
																			height: 16,
																			fontSize: 9,
																			fontWeight: 900,
																			bgcolor: "#FEE2E2",
																			color: "#B91C1C",
																			border: "1px solid #FCA5A5"
																		}
																	})]
																}),
																replacedName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
																	variant: "caption",
																	sx: {
																		color: "#881337",
																		fontSize: 9.5,
																		fontWeight: 600,
																		display: "block",
																		maxWidth: 130,
																		whiteSpace: "nowrap",
																		overflow: "hidden",
																		textOverflow: "ellipsis"
																	},
																	title: `Cover for ${replacedName}`,
																	children: ["For: ", replacedName]
																}),
																duty.denialReason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
																	title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
																		sx: { p: .5 },
																		children: [
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																				variant: "caption",
																				sx: {
																					fontWeight: 800,
																					display: "block"
																				},
																				children: "Denial Reason:"
																			}),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																				variant: "caption",
																				children: duty.denialReason
																			}),
																			duty.deniedBy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
																				variant: "caption",
																				sx: {
																					display: "block",
																					mt: .5,
																					fontStyle: "italic",
																					color: "#CBD5E1"
																				},
																				children: [
																					"Denied by: ",
																					duty.deniedBy,
																					" (",
																					duty.deniedByRole || "Reporting Officer",
																					")"
																				]
																			})
																		]
																	}),
																	arrow: true,
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
																		size: "small",
																		label: "Reason info",
																		variant: "outlined",
																		sx: {
																			height: 16,
																			fontSize: 8.5,
																			fontWeight: 700,
																			color: "#9F1239",
																			borderColor: "#FECDD3",
																			cursor: "pointer"
																		}
																	})
																})
															]
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
															sx: {
																p: .7,
																px: 1,
																borderRadius: 1.8,
																bgcolor: "#FFFFFF",
																border: "1px solid #E2E8F0",
																boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
																display: "inline-flex",
																flexDirection: "column",
																gap: .3,
																alignItems: "center",
																minWidth: 115
															},
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																	variant: "caption",
																	sx: {
																		fontWeight: 800,
																		color: "#1E293B",
																		fontSize: 11
																	},
																	children: dutyDateStr
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
																	direction: "row",
																	spacing: .4,
																	alignItems: "center",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
																			title: `Trigger / Resend Notification Email to ${item.name}`,
																			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
																				size: "small",
																				onClick: (e) => {
																					e.stopPropagation();
																					handleTriggerDutyMail(item.employeeId, duty.date, duty.shift || duty.assignedDuty, item.name);
																				},
																				sx: {
																					p: .2,
																					color: "#2563EB",
																					bgcolor: "#EFF6FF",
																					border: "1px solid #BFDBFE",
																					borderRadius: 1,
																					"&:hover": { bgcolor: "#DBEAFE" }
																				},
																				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 10 })
																			})
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
																			size: "small",
																			label: dutyName,
																			sx: {
																				height: 18,
																				fontSize: 10,
																				fontWeight: 800,
																				bgcolor: isMorning ? "#EFF6FF" : isEvening ? "#FEF3C7" : isNight ? "#EDE9FE" : "#F1F5F9",
																				color: isMorning ? "#1D4ED8" : isEvening ? "#B45309" : isNight ? "#6D28D9" : "#334155",
																				border: "1px solid rgba(0,0,0,0.06)"
																			}
																		}),
																		duty.isSIC && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
																			size: "small",
																			label: "SIC",
																			sx: {
																				height: 16,
																				fontSize: 9,
																				fontWeight: 900,
																				bgcolor: "#FEF2F2",
																				color: "#DC2626",
																				border: "1px solid #FCA5A5"
																			}
																		})
																	]
																}),
																replacedName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
																	variant: "caption",
																	sx: {
																		color: "#64748B",
																		fontSize: 9.5,
																		display: "block",
																		maxWidth: 120,
																		whiteSpace: "nowrap",
																		overflow: "hidden",
																		textOverflow: "ellipsis"
																	},
																	title: `Cover for ${replacedName}`,
																	children: ["For: ", replacedName]
																})
															]
														})
													}, i);
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													align: "center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: item.totalDuties || 0,
														sx: {
															fontWeight: 800,
															fontSize: 12,
															height: 24,
															minWidth: 32,
															bgcolor: item.totalDuties > 0 ? "#DBEAFE" : "#F1F5F9",
															color: item.totalDuties > 0 ? "#1E40AF" : "#64748B"
														}
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													align: "center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
														title: item.rejectionCount > 0 ? "Click to view full rejection audit trail" : "No rejections recorded",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															size: "small",
															variant: item.rejectionCount > 0 ? "contained" : "text",
															color: "error",
															onClick: () => {
																const empRejections = rejections.filter((r) => r.employeeId === item.employeeId);
																setAuditDialog({
																	open: true,
																	employee: item,
																	records: empRejections
																});
															},
															disabled: item.rejectionCount === 0,
															sx: {
																minWidth: 36,
																height: 24,
																fontWeight: 800,
																borderRadius: 1.5,
																textTransform: "none",
																fontSize: 12,
																bgcolor: item.rejectionCount > 0 ? "#DC2626" : void 0
															},
															children: item.rejectionCount || 0
														})
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													align: "center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
														direction: "row",
														spacing: .5,
														justifyContent: "center",
														alignItems: "center",
														children: [item.duties && item.duties.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
															title: `Trigger / Send duty email to ${item.name}`,
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
																size: "small",
																onClick: () => {
																	const d = item.duties.find((x) => !x.isDenied) || item.duties[0];
																	handleTriggerDutyMail(item.employeeId, d?.date, d?.shift || d?.assignedDuty, item.name);
																},
																sx: {
																	color: "#2563EB",
																	bgcolor: "#EFF6FF",
																	border: "1px solid #BFDBFE",
																	borderRadius: 1.5,
																	p: .4,
																	"&:hover": { bgcolor: "#DBEAFE" }
																},
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 13 })
															})
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															size: "small",
															variant: "text",
															onClick: () => {
																const empRejections = rejections.filter((r) => r.employeeId === item.employeeId);
																setAuditDialog({
																	open: true,
																	employee: item,
																	records: empRejections
																});
															},
															sx: {
																textTransform: "none",
																fontWeight: 700,
																fontSize: 11
															},
															children: "History"
														})]
													})
												})
											]
										}, item.employeeId);
									}) })]
								})
							})
						]
					}),
					activeTab === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: { p: 2.5 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							justifyContent: "space-between",
							alignItems: "center",
							sx: { mb: 2 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "subtitle1",
								sx: {
									fontWeight: 800,
									color: "#0F172A"
								},
								children: "Sequential SIC Replacement Pool"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "caption",
								sx: { color: "#64748B" },
								children: "Eligible for SIC coverage. Automatically rotated in sequence on D-5. Pointer advances upon allocation."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								onClick: () => savePoolOrder("sicPool"),
								disabled: savingPool,
								sx: {
									bgcolor: "#2563EB",
									"&:hover": { bgcolor: "#1D4ED8" },
									fontWeight: 800,
									textTransform: "none",
									borderRadius: 2
								},
								children: savingPool ? "Saving..." : "Save SIC Sequence"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
							sx: {
								border: "1px solid #E2E8F0",
								borderRadius: 2
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								size: "small",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									sx: { bgcolor: "#F1F5F9" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											width: "80",
											children: "Order"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Employee Name" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Employee ID" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Designation / Role" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "center",
											children: "Next Pointer"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "center",
											children: "Reorder"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: (config?.sicPool || []).map((emp, idx) => {
									const isNext = (config?.nextSicIndex || 0) % (config?.sicPool?.length || 1) === idx;
									const isDelayed = (config?.delayedCandidateIds?.sic || []).includes(emp.employeeId);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										sx: {
											bgcolor: isDelayed ? "rgba(245, 158, 11, 0.08)" : isNext ? "rgba(59, 130, 246, 0.08)" : "transparent",
											"&:hover": { bgcolor: isDelayed ? "rgba(245, 158, 11, 0.14)" : isNext ? "rgba(59, 130, 246, 0.12)" : "#F8FAFC" }
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
												sx: {
													fontWeight: 800,
													color: "#64748B"
												},
												children: ["#", idx + 1]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "body2",
												sx: {
													fontWeight: 800,
													color: "#0F172A"
												},
												children: emp.employeeName || emp.name
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													color: "#64748B",
													fontFamily: "monospace"
												},
												children: emp.employeeId
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: emp.designation || "SIC Eligible" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												align: "center",
												children: isDelayed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
														size: 12,
														color: "#D97706"
													}),
													label: "TERM DELAYED (ON LEAVE)",
													sx: {
														bgcolor: "#FEF3C7",
														color: "#B45309",
														fontWeight: 800,
														fontSize: 10,
														border: "1px solid #FCD34D"
													}
												}) : isNext ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
														size: 12,
														color: "#FFFFFF"
													}),
													label: "NEXT IN LINE",
													sx: {
														bgcolor: "#2563EB",
														color: "#FFFFFF",
														fontWeight: 800,
														fontSize: 10,
														letterSpacing: ".05em"
													}
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													variant: "caption",
													sx: { color: "#94A3B8" },
													children: "-"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
												align: "center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
													size: "small",
													disabled: idx === 0,
													onClick: () => movePoolItem("sicPool", idx, -1),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { size: 16 })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
													size: "small",
													disabled: idx === (config?.sicPool?.length || 0) - 1,
													onClick: () => movePoolItem("sicPool", idx, 1),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { size: 16 })
												})]
											})
										]
									}, emp.employeeId);
								}) })]
							})
						})]
					}),
					activeTab === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: { p: 2.5 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							justifyContent: "space-between",
							alignItems: "center",
							sx: { mb: 2 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "subtitle1",
								sx: {
									fontWeight: 800,
									color: "#0F172A"
								},
								children: "Sequential Shift Engineer Replacement Pool"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "caption",
								sx: { color: "#64748B" },
								children: "Shift Engineers sequence. Automatically rotated on D-5 for regular shift replacements."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								onClick: () => savePoolOrder("shiftEngineerPool"),
								disabled: savingPool,
								sx: {
									bgcolor: "#16A34A",
									"&:hover": { bgcolor: "#15803D" },
									fontWeight: 800,
									textTransform: "none",
									borderRadius: 2
								},
								children: savingPool ? "Saving..." : "Save Shift Engg Sequence"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
							sx: {
								border: "1px solid #E2E8F0",
								borderRadius: 2
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								size: "small",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									sx: { bgcolor: "#F1F5F9" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											width: "80",
											children: "Order"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Employee Name" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Employee ID" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Designation / Role" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "center",
											children: "Next Pointer"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "center",
											children: "Reorder"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: (config?.shiftEngineerPool || []).map((emp, idx) => {
									const isNext = (config?.nextShiftEngineerIndex || 0) % (config?.shiftEngineerPool?.length || 1) === idx;
									const isDelayed = (config?.delayedCandidateIds?.shiftEngineer || []).includes(emp.employeeId);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										sx: {
											bgcolor: isDelayed ? "rgba(245, 158, 11, 0.08)" : isNext ? "rgba(22, 163, 74, 0.08)" : "transparent",
											"&:hover": { bgcolor: isDelayed ? "rgba(245, 158, 11, 0.14)" : isNext ? "rgba(22, 163, 74, 0.12)" : "#F8FAFC" }
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
												sx: {
													fontWeight: 800,
													color: "#64748B"
												},
												children: ["#", idx + 1]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "body2",
												sx: {
													fontWeight: 800,
													color: "#0F172A"
												},
												children: emp.employeeName || emp.name
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													color: "#64748B",
													fontFamily: "monospace"
												},
												children: emp.employeeId
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: emp.designation || "Shift Engineer" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												align: "center",
												children: isDelayed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
														size: 12,
														color: "#D97706"
													}),
													label: "TERM DELAYED (ON LEAVE)",
													sx: {
														bgcolor: "#FEF3C7",
														color: "#B45309",
														fontWeight: 800,
														fontSize: 10,
														border: "1px solid #FCD34D"
													}
												}) : isNext ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
														size: 12,
														color: "#FFFFFF"
													}),
													label: "NEXT IN LINE",
													sx: {
														bgcolor: "#16A34A",
														color: "#FFFFFF",
														fontWeight: 800,
														fontSize: 10,
														letterSpacing: ".05em"
													}
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													variant: "caption",
													sx: { color: "#94A3B8" },
													children: "-"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
												align: "center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
													size: "small",
													disabled: idx === 0,
													onClick: () => movePoolItem("shiftEngineerPool", idx, -1),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { size: 16 })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
													size: "small",
													disabled: idx === (config?.shiftEngineerPool?.length || 0) - 1,
													onClick: () => movePoolItem("shiftEngineerPool", idx, 1),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { size: 16 })
												})]
											})
										]
									}, emp.employeeId);
								}) })]
							})
						})]
					}),
					activeTab === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: { p: 2.5 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: { mb: 2 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								variant: "subtitle1",
								sx: {
									fontWeight: 800,
									color: "#0F172A"
								},
								children: [
									"Long-Duration Leaves (Block ≥ ",
									config?.longDurationThreshold || 3,
									" Days)"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								variant: "caption",
								sx: { color: "#64748B" },
								children: [
									"For longer leave periods, the system asks Admin whether to assign a ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Permanent Replacement" }),
									" (same employee handles all days) or ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Sequential Replacement" }),
									" (round-robin rotation)."
								]
							})]
						}), longLeaves.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: "success",
							sx: { borderRadius: 2 },
							children: "No unconfigured long-duration leaves currently active."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
							container: true,
							spacing: 2,
							children: longLeaves.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								md: 6,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
									elevation: 0,
									sx: {
										p: 2.5,
										borderRadius: 2.5,
										border: "1px solid #FED7AA",
										bgcolor: "#FFFDF7"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											justifyContent: "space-between",
											alignItems: "flex-start",
											sx: { mb: 1.5 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "subtitle2",
												sx: {
													fontWeight: 800,
													color: "#0F172A"
												},
												children: [
													group.employeeName,
													" (",
													group.employeeId,
													")"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "caption",
												sx: { color: "#64748B" },
												children: [
													group.groupName,
													" • ",
													group.leaveCount,
													" Consecutive Days"
												]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: group.policy === "permanent" ? "Permanent Assigned" : group.policy === "sequential" ? "Sequential Round-Robin" : "Policy Pending",
												color: group.policy ? "success" : "warning",
												sx: {
													fontWeight: 800,
													fontSize: 11
												}
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, { sx: { my: 1.5 } }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: { mb: 2 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "caption",
												sx: {
													color: "#64748B",
													display: "block",
													mb: .5
												},
												children: "Leave Dates:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
												direction: "row",
												spacing: .6,
												flexWrap: "wrap",
												children: (group.dates || []).map((dt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: (0, import_dayjs_min.default)(dt).format("DD MMM"),
													sx: {
														height: 20,
														fontSize: 10,
														mb: .4
													}
												}, dt))
											})]
										}),
										group.policy === "permanent" && group.permanentEmployeeName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
											severity: "info",
											sx: {
												mb: 2,
												py: .5,
												borderRadius: 2
											},
											children: ["Permanent Replacement: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: group.permanentEmployeeName })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "contained",
											size: "small",
											onClick: () => openPolicyDialog(group),
											sx: {
												bgcolor: "#EA580C",
												"&:hover": { bgcolor: "#C2410C" },
												fontWeight: 800,
												textTransform: "none",
												borderRadius: 2
											},
											children: group.policy ? "Change Policy" : "Configure Replacement Policy"
										})
									]
								})
							}, group.leaveGroupId))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: rejectDialog.open,
				onClose: () => setRejectDialog((prev) => ({
					...prev,
					open: false
				})),
				maxWidth: "sm",
				fullWidth: true,
				PaperProps: { sx: {
					borderRadius: 3,
					p: 1
				} },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							fontWeight: 800,
							color: "#0F172A",
							display: "flex",
							alignItems: "center",
							gap: 1
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTriangle, {
							size: 22,
							color: "#DC2626"
						}), "Reject Replacement Assignment"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						dividers: true,
						sx: { py: 2 },
						children: [rejectDialog.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: "error",
							sx: {
								mb: 2,
								borderRadius: 2
							},
							children: rejectDialog.error
						}), rejectDialog.leaveData ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
							rejectDialog.canReject ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
								severity: "success",
								sx: {
									mb: 2.5,
									borderRadius: 2
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									variant: "body2",
									sx: { fontWeight: 700 },
									children: ["Authorized as ", rejectDialog.roleTitle || "Designated Approving Authority"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "caption",
									children: "You have authority to reject this replacement assignment and return it for reallocation."
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
								severity: "warning",
								sx: {
									mb: 2.5,
									borderRadius: 2
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "body2",
									sx: { fontWeight: 700 },
									children: "Rejection Restricted"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "caption",
									children: "Only HOD, Reporting Officer, Intermediary Reporting Officer, or System Administrator can reject replacement assignments."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
								elevation: 0,
								sx: {
									p: 2,
									bgcolor: "#F8FAFC",
									borderRadius: 2,
									border: "1px solid #E2E8F0",
									mb: 2.5
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
									container: true,
									spacing: 1.5,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
											item: true,
											xs: 6,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "caption",
												sx: { color: "#64748B" },
												children: "Leave Applicant"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "body2",
												sx: { fontWeight: 800 },
												children: rejectDialog.leaveData.employeeName
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
											item: true,
											xs: 6,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "caption",
												sx: { color: "#64748B" },
												children: "Duty Date"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "body2",
												sx: { fontWeight: 800 },
												children: [
													(0, import_dayjs_min.default)(rejectDialog.leaveData.date).format("DD MMMM YYYY"),
													" (",
													rejectDialog.leaveData.assignedDuty || "Shift",
													")"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
											item: true,
											xs: 12,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "caption",
												sx: { color: "#64748B" },
												children: "Assigned Replacement Employee"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "body2",
												sx: {
													fontWeight: 800,
													color: "#2563EB"
												},
												children: [
													rejectDialog.leaveData.replacement?.employeeName || "Not Assigned",
													" (",
													rejectDialog.leaveData.replacement?.employeeId || "-",
													")"
												]
											})]
										})
									]
								})
							}),
							rejectDialog.canReject && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								multiline: true,
								rows: 3,
								label: "Rejection Reason / Comments *",
								placeholder: "Specify reason for rejecting this replacement assignment (e.g. employee skill mismatch, urgent assignment elsewhere)...",
								value: rejectDialog.reason,
								onChange: (e) => setRejectDialog((prev) => ({
									...prev,
									reason: e.target.value
								})),
								helperText: "This reason will be logged in the audit trail and the employee's rejection counter will be incremented."
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								display: "flex",
								justifyContent: "center",
								py: 4
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 30 })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: {
							px: 3,
							py: 2
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setRejectDialog((prev) => ({
								...prev,
								open: false
							})),
							sx: {
								textTransform: "none",
								fontWeight: 700,
								color: "#64748B"
							},
							children: "Cancel"
						}), rejectDialog.canReject && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							color: "error",
							onClick: submitRejection,
							disabled: rejectDialog.submitting || !rejectDialog.reason.trim(),
							sx: {
								fontWeight: 800,
								textTransform: "none",
								borderRadius: 2,
								px: 2.5
							},
							children: rejectDialog.submitting ? "Rejecting..." : "Confirm Rejection"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: auditDialog.open,
				onClose: () => setAuditDialog({
					open: false,
					employee: null,
					records: []
				}),
				maxWidth: "md",
				fullWidth: true,
				PaperProps: { sx: { borderRadius: 3 } },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							fontWeight: 800,
							color: "#0F172A"
						},
						children: [
							"Rejection Audit Trail • ",
							auditDialog.employee?.employeeName,
							" (",
							auditDialog.employee?.employeeId,
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						dividers: true,
						sx: { py: 2 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: { mb: 2 },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								variant: "body2",
								sx: { color: "#64748B" },
								children: ["Total Recorded Rejections: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: auditDialog.records.length })]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
							sx: {
								border: "1px solid #E2E8F0",
								borderRadius: 2
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								size: "small",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									sx: { bgcolor: "#F1F5F9" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Date" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Duty" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Rejected By" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Role" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Reason / Comment" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Timestamp" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											children: "Action"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: auditDialog.records.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									colSpan: 7,
									align: "center",
									sx: {
										py: 3,
										color: "#64748B"
									},
									children: "No rejection records found for this employee."
								}) }) : auditDialog.records.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 700 },
										children: (0, import_dayjs_min.default)(r.date).format("DD MMM YYYY")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.duty || r.dutyType || r.assignedDuty || "Shift" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 700 },
										children: r.rejectedByName || r.rejectedBy || r.deniedBy || "Officer"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: r.rejectedByRole || r.deniedByRole || "Approver",
										sx: {
											height: 20,
											fontSize: 10
										}
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { color: "#334155" },
										children: r.comment || r.reason || r.denialReason || "-"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											color: "#64748B",
											fontSize: 11
										},
										children: r.timestamp ? (0, import_dayjs_min.default)(r.timestamp).format("DD MMM YYYY, HH:mm") : "-"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "outlined",
											color: "secondary",
											disabled: resendingMailDate === r.date,
											onClick: () => handleResendRevocationMail(r),
											sx: {
												textTransform: "none",
												fontSize: "0.72rem",
												py: .2,
												px: .8,
												fontWeight: 700
											},
											children: resendingMailDate === r.date ? "Sending..." : "Resend Revocation Mail"
										})
									})
								] }, i)) })]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, {
						sx: {
							px: 3,
							py: 1.5
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setAuditDialog({
								open: false,
								employee: null,
								records: []
							}),
							sx: {
								textTransform: "none",
								fontWeight: 700
							},
							children: "Close"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: policyDialog.open,
				onClose: () => setPolicyDialog((prev) => ({
					...prev,
					open: false
				})),
				maxWidth: "sm",
				fullWidth: true,
				PaperProps: { sx: { borderRadius: 3 } },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: { fontWeight: 800 },
						children: "Configure Long Duration Leave Policy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						sx: { py: 2 },
						children: policyDialog.group && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								variant: "body2",
								sx: {
									mb: 2,
									color: "#475569"
								},
								children: [
									"Choose replacement strategy for ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: policyDialog.group.employeeName }),
									" across ",
									policyDialog.group.leaveCount,
									" consecutive days (",
									(0, import_dayjs_min.default)(policyDialog.group.startDate).format("DD MMM"),
									" – ",
									(0, import_dayjs_min.default)(policyDialog.group.endDate).format("DD MMM YYYY"),
									")."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioGroup, {
								value: policyDialog.policy,
								onChange: (e) => setPolicyDialog((prev) => ({
									...prev,
									policy: e.target.value
								})),
								sx: { mb: 2.5 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
									elevation: 0,
									sx: {
										p: 1.5,
										mb: 1.5,
										borderRadius: 2,
										border: `1.5px solid ${policyDialog.policy === "permanent" ? "#2563EB" : "#E2E8F0"}`,
										bgcolor: policyDialog.policy === "permanent" ? "#EFF6FF" : "#FFFFFF"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
										value: "permanent",
										control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { size: "small" }),
										label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "body2",
											sx: {
												fontWeight: 800,
												color: "#0F172A"
											},
											children: "Permanent Single Replacement"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											variant: "caption",
											sx: { color: "#64748B" },
											children: [
												"One specific employee will be assigned for all ",
												policyDialog.group.leaveCount,
												" days."
											]
										})] })
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
									elevation: 0,
									sx: {
										p: 1.5,
										borderRadius: 2,
										border: `1.5px solid ${policyDialog.policy === "sequential" ? "#2563EB" : "#E2E8F0"}`,
										bgcolor: policyDialog.policy === "sequential" ? "#EFF6FF" : "#FFFFFF"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
										value: "sequential",
										control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { size: "small" }),
										label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "body2",
											sx: {
												fontWeight: 800,
												color: "#0F172A"
											},
											children: "Sequential Replacement (Round-Robin)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "caption",
											sx: { color: "#64748B" },
											children: "Follow the sequential pool round-robin, assigning the next available candidate on each day."
										})] })
									})
								})]
							}),
							policyDialog.policy === "permanent" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
								fullWidth: true,
								size: "small",
								sx: { mt: 1 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, { children: "Select Permanent Replacement Candidate" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									label: "Select Permanent Replacement Candidate",
									value: policyDialog.permanentEmployeeId,
									onChange: (e) => setPolicyDialog((prev) => ({
										...prev,
										permanentEmployeeId: e.target.value
									})),
									children: [(config?.sicPool || []).map((emp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
										value: emp.employeeId,
										children: [
											emp.employeeName,
											" (",
											emp.employeeId,
											") • SIC Pool"
										]
									}, emp.employeeId)), (config?.shiftEngineerPool || []).map((emp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
										value: emp.employeeId,
										children: [
											emp.employeeName,
											" (",
											emp.employeeId,
											") • Shift Engg Pool"
										]
									}, emp.employeeId))]
								})]
							})
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: {
							px: 3,
							py: 2
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setPolicyDialog((prev) => ({
								...prev,
								open: false
							})),
							sx: {
								textTransform: "none",
								fontWeight: 700
							},
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							onClick: submitPolicy,
							disabled: policyDialog.submitting || policyDialog.policy === "permanent" && !policyDialog.permanentEmployeeId,
							sx: {
								bgcolor: "#2563EB",
								fontWeight: 800,
								textTransform: "none",
								borderRadius: 2
							},
							children: policyDialog.submitting ? "Saving..." : "Apply Policy"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: allocateModalOpen,
				onClose: () => setAllocateModalOpen(false),
				maxWidth: "sm",
				fullWidth: true,
				PaperProps: { sx: { borderRadius: 3 } },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							fontWeight: 800,
							display: "flex",
							alignItems: "center",
							gap: 1
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, {
							size: 22,
							color: "#16A34A"
						}), "D-5 Auto-Allocation Summary"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						sx: { py: 2.5 },
						children: allocationResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: allocationResult.testMode ? "warning" : "success",
								sx: {
									mb: 2.5,
									borderRadius: 2
								},
								children: allocationResult.testMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Executed in TEST BASIS Mode (No live duties committed)" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Executed in LIVE FUTURE DUTY Mode (Committed to schedule)" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
								container: true,
								spacing: 2,
								sx: { mb: 2 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
									item: true,
									xs: 6,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
										elevation: 0,
										sx: {
											p: 1.5,
											bgcolor: "#F8FAFC",
											borderRadius: 2,
											border: "1px solid #E2E8F0"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "caption",
											sx: { color: "#64748B" },
											children: "Leaves Scanned"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "h6",
											sx: { fontWeight: 800 },
											children: allocationResult.scannedLeaves || 0
										})]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
									item: true,
									xs: 6,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
										elevation: 0,
										sx: {
											p: 1.5,
											bgcolor: "#F8FAFC",
											borderRadius: 2,
											border: "1px solid #E2E8F0"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "caption",
											sx: { color: "#64748B" },
											children: "Replacements Allocated"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "h6",
											sx: {
												fontWeight: 800,
												color: "#16A34A"
											},
											children: allocationResult.allocatedCount || 0
										})]
									})
								})]
							}),
							allocationResult.details && allocationResult.details.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "subtitle2",
								sx: {
									fontWeight: 800,
									mb: 1
								},
								children: "Allocations Log:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
								spacing: 1,
								children: allocationResult.details.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
									elevation: 0,
									sx: {
										p: 1.2,
										bgcolor: "#F8FAFC",
										border: "1px solid #E2E8F0",
										borderRadius: 1.5,
										fontSize: 12
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: (0, import_dayjs_min.default)(item.date).format("DD MMM YYYY") }),
										" • Replaced ",
										item.leavePerson,
										" with",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											style: { color: "#2563EB" },
											children: item.replacementPerson
										}),
										" (",
										item.pool,
										")"
									]
								}, idx))
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "body2",
								sx: {
									color: "#64748B",
									textAlign: "center",
									py: 2
								},
								children: "No D-5 eligible leaves required replacement allocation today."
							})
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, {
						sx: {
							px: 3,
							py: 2
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							onClick: () => setAllocateModalOpen(false),
							sx: {
								fontWeight: 800,
								textTransform: "none",
								borderRadius: 2
							},
							children: "Dismiss"
						})
					})
				]
			})
		]
	});
}
export { ReplacementRosterPanel_exports as n, ReplacementRosterPanel as t };
