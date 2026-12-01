import { Jt as Paper, St as Box, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
// src/components/ui/GlassCard.jsx
var import_jsx_runtime = require_jsx_runtime();
function GlassCard({ children, sx = {}, hover = true, glow = false, borderGlow = false, padding = 3 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			position: "relative",
			overflow: "hidden",
			borderRadius: "var(--radius-lg)",
			background: "var(--bg-card)",
			border: "1px solid var(--border-color)",
			boxShadow: "0 12px 30px rgba(13, 87, 183, 0.05)",
			transition: "all .35s cubic-bezier(.17,.67,.38,.99)",
			p: padding,
			...hover && { "&:hover": {
				transform: "translateY(-4px)",
				boxShadow: "0 16px 36px rgba(13, 87, 183, 0.08)"
			} },
			...sx
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
				position: "absolute",
				top: 0,
				left: 0,
				width: "100%",
				height: "50%",
				background: "linear-gradient(180deg, rgba(255,255,255,0.32), transparent)",
				pointerEvents: "none"
			} }),
			glow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
				position: "absolute",
				top: -120,
				right: -100,
				width: 240,
				height: 240,
				borderRadius: "50%",
				background: "rgba(0, 180, 97, 0.12)",
				filter: "blur(70px)",
				pointerEvents: "none"
			} }),
			glow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
				position: "absolute",
				bottom: -120,
				left: -80,
				width: 220,
				height: 220,
				borderRadius: "50%",
				background: "rgba(43, 144, 104, 0.08)",
				filter: "blur(70px)",
				pointerEvents: "none"
			} }),
			borderGlow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
				position: "absolute",
				inset: 0,
				borderRadius: "var(--radius-lg)",
				padding: "1px",
				background: "linear-gradient(135deg, rgba(255,255,255,0.7), rgba(255,255,255,0.1))",
				WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
				WebkitMaskComposite: "xor",
				pointerEvents: "none"
			} }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
				position: "absolute",
				inset: 0,
				opacity: .025,
				backgroundImage: "radial-gradient(#000 0.6px, transparent 0.6px)",
				backgroundSize: "14px 14px",
				pointerEvents: "none"
			} }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					position: "relative",
					zIndex: 2
				},
				children
			})
		]
	});
}
export { GlassCard as t };
