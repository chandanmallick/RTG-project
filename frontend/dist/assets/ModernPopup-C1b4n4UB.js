import { L as motion, St as Box, Ut as IconButton, Y as zt, gn as createSvgIcon, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
// node_modules/@mui/icons-material/CheckRounded.mjs
var import_jsx_runtime = require_jsx_runtime();
var CheckRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M9 16.17 5.53 12.7a.996.996 0 0 0-1.41 0c-.39.39-.39 1.02 0 1.41l4.18 4.18c.39.39 1.02.39 1.41 0L20.29 7.71c.39-.39.39-1.02 0-1.41a.996.996 0 0 0-1.41 0z" }), "CheckRounded");
// node_modules/@mui/icons-material/CloseRounded.mjs
var CloseRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M18.3 5.71a.996.996 0 0 0-1.41 0L12 10.59 7.11 5.7a.996.996 0 0 0-1.41 0c-.39.39-.39 1.02 0 1.41L10.59 12 5.7 16.89c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0L12 13.41l4.89 4.89c.39.39 1.02.39 1.41 0s.39-1.02 0-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4" }), "CloseRounded");
// node_modules/@mui/icons-material/ErrorRounded.mjs
var ErrorRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 11c-.55 0-1-.45-1-1V8c0-.55.45-1 1-1s1 .45 1 1v4c0 .55-.45 1-1 1m1 4h-2v-2h2z" }), "ErrorRounded");
// node_modules/@mui/icons-material/InfoRounded.mjs
var InfoRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 15c-.55 0-1-.45-1-1v-4c0-.55.45-1 1-1s1 .45 1 1v4c0 .55-.45 1-1 1m1-8h-2V7h2z" }), "InfoRounded");
// node_modules/@mui/icons-material/WarningAmberRounded.mjs
var WarningAmberRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M12 5.99 19.53 19H4.47zM2.74 18c-.77 1.33.19 3 1.73 3h15.06c1.54 0 2.5-1.67 1.73-3L13.73 4.99c-.77-1.33-2.69-1.33-3.46 0zM11 11v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1m0 5h2v2h-2z" }), "WarningAmberRounded");
// src/components/ui/ModernPopup.jsx
var popupStyles = {
	success: {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckRounded_default, {}),
		gradient: "linear-gradient(135deg,#34D399,#10B981)",
		glow: "rgba(16,185,129,0.22)",
		shadow: "0 35px 80px rgba(16,185,129,0.22)",
		bgSoft: "linear-gradient(180deg,#ECFDF5,#FFFFFF)"
	},
	error: {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorRounded_default, {}),
		gradient: "linear-gradient(135deg,#F87171,#EF4444)",
		glow: "rgba(239,68,68,0.22)",
		shadow: "0 35px 80px rgba(239,68,68,0.18)",
		bgSoft: "linear-gradient(180deg,#FEF2F2,#FFFFFF)"
	},
	info: {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRounded_default, {}),
		gradient: "linear-gradient(135deg,#08103A,#0057B7)",
		glow: "rgba(0,87,183,0.2)",
		shadow: "0 35px 80px rgba(0,87,183,0.2)",
		bgSoft: "linear-gradient(180deg,#EAF1FB,#FFFFFF)"
	},
	warning: {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WarningAmberRounded_default, {}),
		gradient: "linear-gradient(135deg,#FBBF24,#F97316)",
		glow: "rgba(249,115,22,0.22)",
		shadow: "0 35px 80px rgba(249,115,22,0.18)",
		bgSoft: "linear-gradient(180deg,#FFF7ED,#FFFFFF)"
	}
};
var compactPopupText = (value, fallback) => {
	const text = String(value || fallback || "").trim();
	if (!text) return "";
	if (/HTTPSConnectionPool|ConnectTimeout|ReadTimeout|timed out|Max retries exceeded/i.test(text)) return "The source server did not respond in time. Please try again later.";
	if (/Network Error|Failed to fetch/i.test(text)) return "Unable to reach the source service. Please check the connection and try again.";
	return text.length > 180 ? `${text.slice(0, 177).trim()}…` : text;
};
var showModernPopup = ({ type = "success", title = "", subtitle = "", description = "" }) => {
	const config = popupStyles[type] || popupStyles.info;
	const compactSubtitle = compactPopupText(subtitle, title);
	const compactDescription = compactPopupText(description, type === "success" ? "Operation completed successfully." : type === "error" ? "The request could not be completed." : "No action required.");
	zt.custom((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: {
			opacity: 0,
			y: 40,
			scale: .88
		},
		animate: {
			opacity: 1,
			y: 0,
			scale: 1
		},
		exit: {
			opacity: 0,
			y: 20,
			scale: .92
		},
		transition: { duration: .32 },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				width: "min(360px, calc(100vw - 32px))",
				position: "relative",
				overflow: "visible",
				borderRadius: "14px",
				background: config.bgSoft,
				backdropFilter: "blur(28px)",
				border: "1px solid rgba(184, 204, 227, 0.72)",
				boxShadow: config.shadow,
				pt: 5.5,
				pb: 2.5,
				px: 2.5,
				textAlign: "center"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
					position: "absolute",
					bottom: -12,
					left: "8%",
					width: "84%",
					height: 22,
					borderRadius: "24px",
					background: config.gradient,
					opacity: .22,
					filter: "blur(14px)",
					zIndex: -1
				} }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
					position: "absolute",
					top: -48,
					left: "50%",
					transform: "translateX(-50%)",
					width: 150,
					height: 150,
					borderRadius: "50%",
					background: config.glow,
					filter: "blur(70px)",
					zIndex: 0
				} }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					onClick: () => zt.dismiss(t.id),
					sx: {
						position: "absolute",
						top: 10,
						right: 10,
						width: 28,
						height: 28,
						background: "rgba(255,255,255,0.75)",
						backdropFilter: "blur(10px)",
						"&:hover": { background: "rgba(255,255,255,0.95)" }
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseRounded_default, { sx: { fontSize: 16 } })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						position: "absolute",
						top: -36,
						left: "50%",
						transform: "translateX(-50%)",
						width: 74,
						height: 74,
						borderRadius: "50%",
						background: "rgba(255,255,255,0.75)",
						backdropFilter: "blur(22px)",
						border: "1px solid rgba(255,255,255,0.85)",
						boxShadow: "0 20px 50px rgba(0,0,0,0.12)",
						display: "flex",
						alignItems: "center",
						justifyContent: "center"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							width: 56,
							height: 56,
							borderRadius: "50%",
							background: config.gradient,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							color: "#fff",
							boxShadow: "0 18px 40px rgba(0,0,0,0.14)",
							"& svg": { fontSize: 31 }
						},
						children: config.icon
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
					position: "absolute",
					top: 55,
					left: 18,
					width: 6,
					height: 6,
					borderRadius: "50%",
					background: config.gradient
				} }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
					position: "absolute",
					top: 76,
					right: 22,
					width: 7,
					height: 7,
					borderRadius: "50%",
					background: config.gradient
				} }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: .5,
						fontSize: 13,
						fontWeight: 600,
						color: "#6B7280",
						letterSpacing: ".02em"
					},
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: .75,
						fontSize: 17,
						lineHeight: 1.35,
						fontWeight: 700,
						color: "#111827",
						letterSpacing: "-0.01em",
						overflowWrap: "anywhere"
					},
					children: compactSubtitle
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: 1,
						fontSize: 12,
						lineHeight: 1.45,
						color: "#6B7280",
						maxWidth: 300,
						mx: "auto",
						whiteSpace: "pre-line",
						maxHeight: "72px",
						overflowY: "auto",
						overflowWrap: "anywhere"
					},
					children: compactDescription
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						mt: 2,
						display: "flex",
						justifyContent: "center"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						onClick: () => zt.dismiss(t.id),
						sx: {
							px: 2.5,
							py: .85,
							borderRadius: "10px",
							background: config.gradient,
							color: "#fff",
							fontWeight: 700,
							fontSize: 12,
							cursor: "pointer",
							boxShadow: "0 14px 30px rgba(0,0,0,0.14)",
							transition: ".22s ease",
							"&:hover": { transform: "translateY(-2px)" }
						},
						children: "Continue"
					})
				})
			]
		})
	}), {
		duration: 3200,
		position: "top-center"
	});
};
export { WarningAmberRounded_default as n, CloseRounded_default as r, showModernPopup as t };
