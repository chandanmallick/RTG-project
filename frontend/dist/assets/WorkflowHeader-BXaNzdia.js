import { K as useNavigate, Nt as Chip, St as Box, Z as Stack, g as RefreshCw, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as ArrowLeft } from "./arrow-left-DLiUQ2bS.js";
// src/components/crew/WorkflowHeader.jsx
var import_jsx_runtime = require_jsx_runtime();
function WorkflowHeader({ eyebrow = "Crew operations", title, subtitle, count, countLabel = "pending", onRefresh, children, accent = "#0057B7" }) {
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
		sx: {
			position: "relative",
			overflow: "hidden",
			px: {
				xs: 1.5,
				md: 2.25
			},
			py: {
				xs: 1.4,
				md: 1.7
			},
			border: "1px solid #D8E4F0",
			borderRadius: 3,
			background: "linear-gradient(115deg, #FFFFFF 0%, #F6FAFF 68%, #EEF6FF 100%)",
			boxShadow: "0 8px 26px rgba(15, 67, 120, .08)",
			"&::before": {
				content: "\"\"",
				position: "absolute",
				inset: "0 auto 0 0",
				width: 6,
				background: accent
			}
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
			direction: {
				xs: "column",
				sm: "row"
			},
			alignItems: { sm: "center" },
			justifyContent: "space-between",
			spacing: 1.2,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				alignItems: "center",
				spacing: 1.25,
				sx: { minWidth: 0 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => navigate("/crew/dashboard"),
					startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 15 }),
					size: "small",
					sx: {
						flexShrink: 0,
						minWidth: 0,
						px: 1.15,
						color: "#334155",
						border: "1px solid #D6E0EB",
						background: "#FFF",
						textTransform: "none",
						fontWeight: 850
					},
					children: "Dashboard"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: { minWidth: 0 },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: accent,
								fontSize: 10,
								lineHeight: 1.2,
								fontWeight: 950,
								letterSpacing: ".09em",
								textTransform: "uppercase"
							},
							children: eyebrow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							alignItems: "center",
							spacing: .8,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#0F172A",
									fontSize: {
										xs: 18,
										md: 21
									},
									lineHeight: 1.25,
									fontWeight: 950
								},
								children: title
							}), Number.isFinite(Number(count)) && Number(count) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: `${count} ${countLabel}`,
								sx: {
									height: 22,
									color: accent,
									background: `${accent}12`,
									border: `1px solid ${accent}35`,
									fontSize: 10,
									fontWeight: 900
								}
							})]
						}),
						subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: .2,
								color: "#64748B",
								fontSize: 11.2,
								fontWeight: 650
							},
							children: subtitle
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				alignItems: "center",
				spacing: .75,
				sx: { flexShrink: 0 },
				children: [children, onRefresh && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: onRefresh,
					startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 14 }),
					size: "small",
					sx: {
						color: "#0057B7",
						border: "1px solid #B9D2EF",
						background: "#FFF",
						textTransform: "none",
						fontWeight: 900
					},
					children: "Refresh"
				})]
			})]
		})
	});
}
export { WorkflowHeader as t };
