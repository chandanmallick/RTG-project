import { Jn as __toESM, Jt as Paper, K as useNavigate, St as Box, Un as require_react, Z as Stack, q as useSearchParams, x as LayoutGrid, yt as Button, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
import { t as ArrowLeftRight } from "./arrow-left-right-CZylQkFv.js";
import { t as Users } from "./users-B1f1gJvY.js";
import { t as Sparkles } from "./sparkles-CLwXdRlI.js";
import { n as CalendarRange } from "./LeaveBlockedPeriods-VgcS7SIl.js";
import { t as WorkflowHeader } from "./WorkflowHeader-BXaNzdia.js";
import { t as SpecialEventRoster } from "./SpecialEventRoster-D_LOwOMj.js";
import { t as SpecialRosterMatrix } from "./SpecialRosterMatrix-Do5V_tAZ.js";
// src/pages/crew/SpecialEventsPage.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function SpecialEventsPage() {
	const navigate = useNavigate();
	const [params, setParams] = useSearchParams();
	const [activeTab, setActiveTab] = (0, import_react.useState)(params.get("view") || "matrix");
	const [focusedEventId, setFocusedEventId] = (0, import_react.useState)(params.get("eventId") || null);
	const switchTab = (tabId, evId = null) => {
		setActiveTab(tabId);
		if (evId) setFocusedEventId(evId);
		setParams({
			view: tabId,
			...evId ? { eventId: evId } : {}
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			p: {
				xs: 1.5,
				md: 3
			},
			minHeight: "calc(100dvh - 100px)",
			background: "#F8FAFC"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: { mb: 2.5 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkflowHeader, {
					eyebrow: "Special Operations & Rostering",
					title: "Special Event Rostering & Coverage Tower",
					subtitle: "Duty Type vs Days Matrix · Drag & Drop shift rearrangement · Cross-department sequential allocation",
					accent: "#6D28D9",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						flexWrap: "wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => navigate("/crew/replacement?tab=duty"),
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, { size: 14 }),
								size: "small",
								sx: {
									bgcolor: "#EDE9FE",
									color: "#6D28D9",
									border: "1px solid #DDD6FE",
									textTransform: "none",
									fontWeight: 850,
									"&:hover": { bgcolor: "#DDD6FE" }
								},
								children: "Duty Assignment & Extra Manpower"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => navigate("/crew/replacement?tab=roster"),
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 14 }),
								size: "small",
								sx: {
									bgcolor: "#F0FDF4",
									color: "#15803D",
									border: "1px solid #BBF7D0",
									textTransform: "none",
									fontWeight: 850,
									"&:hover": { bgcolor: "#DCFCE7" }
								},
								children: "Replacement Roster Matrix"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => navigate("/crew/dashboard"),
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 14 }),
								size: "small",
								sx: {
									bgcolor: "#F1F5F9",
									color: "#334155",
									border: "1px solid #CBD5E1",
									textTransform: "none",
									fontWeight: 850,
									"&:hover": { bgcolor: "#E2E8F0" }
								},
								children: "Approvals & Inbox"
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 0,
				sx: {
					mb: 2.5,
					p: .8,
					borderRadius: 3,
					border: "1px solid #D8E4F0",
					bgcolor: "#FFFFFF",
					boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => switchTab("matrix"),
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { size: 16 }),
						sx: {
							px: 2.2,
							py: .9,
							borderRadius: 2.2,
							textTransform: "none",
							fontWeight: activeTab === "matrix" ? 900 : 750,
							fontSize: "0.9rem",
							bgcolor: activeTab === "matrix" ? "#6D28D9" : "transparent",
							color: activeTab === "matrix" ? "#FFFFFF" : "#475569",
							boxShadow: activeTab === "matrix" ? "0 4px 14px rgba(109, 40, 217, 0.3)" : "none",
							"&:hover": {
								bgcolor: activeTab === "matrix" ? "#5B21B6" : "#F1F5F9",
								color: activeTab === "matrix" ? "#FFFFFF" : "#0F172A"
							}
						},
						children: "Interactive Duty Matrix (Drag & Drop)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => switchTab("events"),
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarRange, { size: 16 }),
						sx: {
							px: 2.2,
							py: .9,
							borderRadius: 2.2,
							textTransform: "none",
							fontWeight: activeTab === "events" ? 900 : 750,
							fontSize: "0.9rem",
							bgcolor: activeTab === "events" ? "#6D28D9" : "transparent",
							color: activeTab === "events" ? "#FFFFFF" : "#475569",
							boxShadow: activeTab === "events" ? "0 4px 14px rgba(109, 40, 217, 0.3)" : "none",
							"&:hover": {
								bgcolor: activeTab === "events" ? "#5B21B6" : "#F1F5F9",
								color: activeTab === "events" ? "#FFFFFF" : "#0F172A"
							}
						},
						children: "Special Event Cards & Leave Blocking"
					})]
				})
			}),
			activeTab === "matrix" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecialRosterMatrix, {
				eventId: focusedEventId,
				onEventChange: (id) => setFocusedEventId(id)
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecialEventRoster, { onOpenMatrix: (evId) => switchTab("matrix", evId) })
		]
	});
}
export { SpecialEventsPage as default };
