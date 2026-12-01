import { L as motion, St as Box, gn as createSvgIcon, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { n as AccordionDetails, r as Accordion, t as AccordionSummary } from "./AccordionSummary-DJ-YVOnS.js";
// node_modules/@mui/icons-material/ExpandMoreRounded.mjs
var import_jsx_runtime = require_jsx_runtime();
var ExpandMoreRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M15.88 9.29 12 13.17 8.12 9.29a.996.996 0 0 0-1.41 0c-.39.39-.39 1.02 0 1.41l4.59 4.59c.39.39 1.02.39 1.41 0l4.59-4.59c.39-.39.39-1.02 0-1.41-.39-.38-1.03-.39-1.42 0" }), "ExpandMoreRounded");
// src/components/ui/GradientButton.jsx
function GradientButton({ children, startIcon, endIcon, onClick, color = "primary", variant = "gradient", disabled = false, fullWidth = false, size = "medium", sx = {} }) {
	const gradients = {
		primary: "var(--gradient-primary)",
		success: "var(--gradient-green)",
		error: "linear-gradient(135deg,#DC2626 0%,#F87171 100%)",
		dark: "linear-gradient(135deg,#111827 0%,#374151 100%)",
		info: "linear-gradient(135deg,#08103A 0%,#0057B7 100%)"
	};
	const shadows = {
		primary: "0 12px 24px rgba(0, 87, 183, 0.25)",
		success: "0 12px 24px rgba(0, 180, 97, 0.25)",
		error: "0 12px 24px rgba(220,38,38,0.22)",
		dark: "0 12px 24px rgba(17,24,39,0.20)",
		info: "0 12px 24px rgba(0, 87, 183, 0.2)"
	};
	let bg = gradients[color];
	let textColor = "#fff";
	let border = "none";
	let shadow = shadows[color];
	let hoverBg = gradients[color];
	if (variant === "glass") {
		bg = "rgba(255,255,255,0.16)";
		border = "1px solid rgba(255,255,255,0.18)";
		shadow = "0 10px 30px rgba(255,255,255,0.08)";
		hoverBg = "rgba(255,255,255,0.22)";
	} else if (variant === "primary") {
		bg = "var(--deep-navy)";
		shadow = "0 4px 14px rgba(0, 87, 183, 0.2)";
		hoverBg = "var(--grid-blue)";
	} else if (variant === "secondary") {
		bg = "transparent";
		textColor = "var(--grid-blue)";
		border = "1.5px solid var(--border-color)";
		shadow = "none";
		hoverBg = "rgba(0, 87, 183, 0.05)";
	} else if (variant === "tertiary") {
		bg = "transparent";
		textColor = "var(--grid-blue)";
		shadow = "none";
		hoverBg = "transparent";
	}
	const isPill = size === "pill";
	const muiSize = isPill ? "small" : size;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		whileHover: { y: variant === "tertiary" ? 0 : -2 },
		whileTap: { scale: .98 },
		transition: { duration: .18 },
		style: {
			display: fullWidth ? "block" : "inline-block",
			width: fullWidth ? "100%" : "auto"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			fullWidth,
			disabled,
			startIcon,
			endIcon,
			onClick,
			variant: variant === "secondary" ? "outlined" : variant === "tertiary" ? "text" : "contained",
			size: muiSize,
			disableElevation: true,
			sx: {
				position: "relative",
				overflow: "hidden",
				borderRadius: isPill ? "var(--radius-pill)" : "var(--radius-lg)",
				textTransform: "none",
				fontWeight: "var(--font-weight-bold)",
				letterSpacing: ".02em",
				px: isPill ? 2.5 : 3,
				py: isPill ? .6 : 1.2,
				minHeight: isPill ? 32 : 46,
				background: bg,
				color: textColor,
				backdropFilter: variant === "glass" ? "blur(16px)" : "none",
				border,
				boxShadow: shadow,
				transition: ".25s ease",
				"&:hover": {
					background: hoverBg,
					boxShadow: variant === "secondary" || variant === "tertiary" ? "none" : shadow,
					borderColor: variant === "secondary" ? "var(--grid-blue)" : void 0,
					...variant === "tertiary" && { textDecoration: "underline" }
				},
				...variant === "gradient" && {
					"&:before": {
						content: "\"\"",
						position: "absolute",
						top: 0,
						left: "-120%",
						width: "120%",
						height: "100%",
						background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.22),transparent)",
						transition: ".6s"
					},
					"&:hover:before": { left: "120%" }
				},
				"&.Mui-disabled": {
					background: "var(--bg-surface)",
					color: "var(--text-muted)",
					borderColor: "var(--border-color)",
					boxShadow: "none"
				},
				...sx
			},
			children
		})
	});
}
// src/components/ui/SectionAccordion.jsx
function SectionAccordion({ title, subtitle, count, children, actions, defaultExpanded = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Accordion, {
		defaultExpanded,
		disableGutters: true,
		elevation: 0,
		sx: {
			mb: 1.5,
			borderRadius: "16px !important",
			overflow: "hidden",
			background: "linear-gradient(180deg, #F7FAFD 0%, #FFFFFF 56px)",
			border: "1px solid rgba(184, 204, 227, 0.72)",
			boxShadow: "0 12px 30px rgba(15, 111, 219, 0.07)",
			"&:before": { display: "none" }
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionSummary, {
			expandIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpandMoreRounded_default, { sx: {
				color: "#fff",
				fontSize: 20
			} }),
			sx: {
				px: 2,
				py: .75,
				background: "linear-gradient(135deg, #08103A 0%, #0057B7 100%)",
				color: "#fff",
				minHeight: "52px !important",
				"& .MuiAccordionSummary-content": {
					alignItems: "center",
					margin: "4px 0"
				}
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					flex: 1,
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					pr: 1.5
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 15,
						fontWeight: 800,
						lineHeight: 1.2
					},
					children: title
				}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: .25,
						fontSize: 11.5,
						opacity: .82,
						lineHeight: 1.2
					},
					children: subtitle
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 1.5
					},
					children: [count !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							px: 1.2,
							py: .3,
							borderRadius: "999px",
							background: "rgba(255,255,255,0.16)",
							fontSize: 11,
							fontWeight: 700
						},
						children: count
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						onClick: (e) => e.stopPropagation(),
						onFocus: (e) => e.stopPropagation(),
						onKeyDown: (e) => e.stopPropagation(),
						children: actions
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionDetails, {
			sx: {
				p: 1.5,
				background: "linear-gradient(180deg, #EAF1FB 0%, #FFFFFF 100%)"
			},
			children
		})]
	});
}
export { GradientButton as n, SectionAccordion as t };
