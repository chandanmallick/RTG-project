import { A as Check, F as Activity, I as createLucideIcon, Jn as __toESM, U as Link, Un as require_react, c as Zap, d as TrendingUp, f as Smartphone, g as RefreshCw, n as AppShell, y as Mail, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
import { t as Copy } from "./copy-W7Ke-NNm.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as ExternalLink } from "./external-link-DevyPXwG.js";
import { t as Send } from "./send-klUcWFlD.js";
import { t as Eye } from "./eye-Dnn-c-H6.js";
import { t as Users } from "./users-B1f1gJvY.js";
import { t as BarChart3 } from "./bar-chart-3-DxU3c1Xo.js";
import { t as PieChart } from "./pie-chart-TfD6mBGH.js";
import { t as Settings } from "./settings-uPbb5ukn.js";
import { t as AlertCircle } from "./alert-circle-DCtMvIfg.js";
import { t as CheckCircle2 } from "./check-circle-2-Dp2fX_gS.js";
import { t as CalendarInput } from "./CalendarInput-CYi6MMXB.js";
import { t as API } from "./api-vfkz3Qb2.js";
// node_modules/lucide-react/dist/esm/icons/code.js
/**
* lucide-react v0.284.0 - ISC
*/
var Code = createLucideIcon("Code", [["polyline", {
	points: "16 18 22 12 16 6",
	key: "z7tu5w"
}], ["polyline", {
	points: "8 6 2 12 8 18",
	key: "1eg1df"
}]]);
// src/pages/DailyMobileBriefing.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SOURCE_COLORS = {
	thermal: "#E28743",
	hydro: "#2563EB",
	wind: "#14B8A6",
	solar: "#FBBF24",
	small_hydro: "#60A5FA",
	others: "#8B5CF6"
};
var DAY_THEMES = [
	{
		bg: "#F0FDF4",
		border: "#86EFAC",
		badgeBg: "#15803D",
		text: "#14532D"
	},
	{
		bg: "#FFF7ED",
		border: "#FED7AA",
		badgeBg: "#C2410C",
		text: "#7C2D12"
	},
	{
		bg: "#EFF6FF",
		border: "#BFDBFE",
		badgeBg: "#1D4ED8",
		text: "#1E3A8A"
	},
	{
		bg: "#FAF5FF",
		border: "#E9D5FF",
		badgeBg: "#7E22CE",
		text: "#581C87"
	}
];
function formatNum(val, decimals = 2, fallback = "-") {
	if (val === null || val === void 0 || val === "") return fallback;
	const n = Number(val);
	if (Number.isNaN(n)) return String(val);
	return n.toLocaleString("en-IN", {
		minimumFractionDigits: decimals,
		maximumFractionDigits: decimals
	});
}
function DiffBadge({ todayVal, compVal, unit = "" }) {
	if (todayVal === null || todayVal === void 0 || compVal === null || compVal === void 0) return null;
	const t = Number(todayVal);
	const c = Number(compVal);
	if (Number.isNaN(t) || Number.isNaN(c)) return null;
	const diff = t - c;
	const pct = c > 0 ? diff / c * 100 : 0;
	const isPositive = diff >= 0;
	const sign = isPositive ? "+" : "";
	const color = isPositive ? "#15803D" : "#DC2626";
	const bg = isPositive ? "#DCFCE7" : "#FEE2E2";
	const diffStr = Math.abs(diff) >= 100 ? diff.toFixed(1) : diff.toFixed(2);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: {
			display: "inline-block",
			fontSize: "8px",
			fontWeight: 800,
			color,
			background: bg,
			padding: "1px 3px",
			borderRadius: "3px",
			whiteSpace: "nowrap",
			lineHeight: 1.1,
			marginTop: "1px"
		},
		children: [
			"(",
			sign,
			diffStr,
			unit,
			" • ",
			sign,
			pct.toFixed(1),
			"%)"
		]
	});
}
function DailyMobileBriefing() {
	const [selectedDate, setSelectedDate] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [data, setData] = (0, import_react.useState)(null);
	const [rawHtml, setRawHtml] = (0, import_react.useState)("");
	const [mailConfig, setMailConfig] = (0, import_react.useState)(null);
	const [activeTab, setActiveTab] = (0, import_react.useState)("preview");
	const [selectedMetric, setSelectedMetric] = (0, import_react.useState)("all");
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [sendDialogOpen, setSendDialogOpen] = (0, import_react.useState)(false);
	const [sending, setSending] = (0, import_react.useState)(false);
	const [sendResult, setSendResult] = (0, import_react.useState)(null);
	const [overrideTo, setOverrideTo] = (0, import_react.useState)("");
	const [overrideCc, setOverrideCc] = (0, import_react.useState)("");
	const iframeRef = (0, import_react.useRef)(null);
	const fetchBriefing = async (targetDate) => {
		setLoading(true);
		setSendResult(null);
		try {
			const res = await API.getMobileBriefing(targetDate);
			if (res.success) {
				setData(res.data);
				setRawHtml(res.html);
				setMailConfig(res.mail_config);
				if (!selectedDate && res.date) setSelectedDate(res.date);
				if (res.mail_config) {
					setOverrideTo(res.mail_config.recipients || "");
					setOverrideCc(res.mail_config.ccRecipients || "");
				}
			}
		} catch (err) {
			console.error("Failed to load mobile briefing:", err);
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		fetchBriefing(selectedDate);
	}, [selectedDate]);
	const handleCopyHtml = async () => {
		if (!rawHtml) return;
		try {
			await navigator.clipboard.writeText(rawHtml);
			setCopied(true);
			setTimeout(() => setCopied(false), 2500);
		} catch (err) {
			console.error("Failed to copy HTML:", err);
		}
	};
	const handleDownloadHtml = () => {
		if (!rawHtml) return;
		const blob = new Blob([rawHtml], { type: "text/html;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `daily_mobile_briefing_${selectedDate || "latest"}.html`;
		link.click();
		URL.revokeObjectURL(url);
	};
	const handleSendEmail = async () => {
		setSending(true);
		setSendResult(null);
		try {
			const payload = {
				date_str: selectedDate,
				recipients: overrideTo,
				cc_recipients: overrideCc
			};
			const res = await API.sendMobileBriefing(payload);
			setSendResult({
				success: true,
				message: res.message || "Briefing email sent successfully!",
				recipients: res.recipients
			});
		} catch (err) {
			console.error("Failed to send briefing email:", err);
			setSendResult({
				success: false,
				message: err.response?.data?.detail || err.message || "Failed to send briefing email."
			});
		} finally {
			setSending(false);
		}
	};
	const crewDays = data?.crew_days || [];
	const energyRows = data?.psp_energy_rows || [];
	const demandRows = data?.psp_demand_rows || [];
	const genSources = data?.gen_sources || {};
	const composition = genSources?.composition || [];
	const statesGen = genSources?.states || [];
	const totalsGen = genSources?.totals || {};
	const powerPos = data?.power_position || [];
	const nldcSummary = data?.nldc_summary || {};
	data?.all_india_contribution;
	const shiftTimings = data?.shift_timings || {
		Morning: "08:30 - 14:30",
		Evening: "14:30 - 20:30",
		Night: "20:30 - 08:30 [Next day]"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Daily Mobile Briefing",
		subtitle: "Mobile-optimized HTML email bulletin combining Crew 4-day duties & comprehensive PSP metrics",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: {
				padding: "16px 20px 40px",
				maxWidth: "1400px",
				margin: "0 auto"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						background: "#FFFFFF",
						border: "1px solid #E2E8F0",
						borderRadius: "16px",
						padding: "16px 20px",
						marginBottom: "20px",
						boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
						display: "flex",
						flexWrap: "wrap",
						alignItems: "center",
						justifyContent: "space-between",
						gap: "14px"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "12px",
							flexWrap: "wrap"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: { width: "220px" },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
									value: selectedDate,
									onChange: (newVal) => setSelectedDate(newVal),
									disabled: loading
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => fetchBriefing(selectedDate),
								disabled: loading,
								style: {
									display: "inline-flex",
									alignItems: "center",
									gap: "6px",
									padding: "8px 14px",
									borderRadius: "10px",
									border: "1px solid #CBD5E1",
									background: "#F8FAFC",
									color: "#1E293B",
									fontWeight: 700,
									fontSize: "13px",
									cursor: loading ? "not-allowed" : "pointer"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
									size: 14,
									className: loading ? "animate-spin" : ""
								}), loading ? "Loading..." : "Refresh"]
							}),
							data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "inline-flex",
									alignItems: "center",
									gap: "6px",
									background: "#EFF6FF",
									border: "1px solid #BFDBFE",
									padding: "6px 12px",
									borderRadius: "999px",
									fontSize: "12px",
									color: "#1D4ED8",
									fontWeight: 700
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "📅" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									data.day_of_week,
									", ",
									data.date_formatted
								] })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "10px",
							flexWrap: "wrap"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleCopyHtml,
								style: {
									display: "inline-flex",
									alignItems: "center",
									gap: "6px",
									padding: "8px 14px",
									borderRadius: "10px",
									border: "1px solid #CBD5E1",
									background: copied ? "#DCFCE7" : "#FFFFFF",
									color: copied ? "#15803D" : "#0F172A",
									fontWeight: 700,
									fontSize: "13px",
									cursor: "pointer",
									transition: "all 0.15s ease"
								},
								children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 15 }), copied ? "HTML Copied!" : "Copy HTML"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleDownloadHtml,
								style: {
									display: "inline-flex",
									alignItems: "center",
									gap: "6px",
									padding: "8px 14px",
									borderRadius: "10px",
									border: "1px solid #CBD5E1",
									background: "#FFFFFF",
									color: "#0F172A",
									fontWeight: 700,
									fontSize: "13px",
									cursor: "pointer"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }), "Download HTML"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `/api/reports/mobile-briefing/html?date_str=${selectedDate || ""}`,
								target: "_blank",
								rel: "noreferrer",
								style: {
									display: "inline-flex",
									alignItems: "center",
									gap: "6px",
									padding: "8px 14px",
									borderRadius: "10px",
									border: "1px solid #CBD5E1",
									background: "#FFFFFF",
									color: "#0F172A",
									fontWeight: 700,
									fontSize: "13px",
									textDecoration: "none",
									cursor: "pointer"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 15 }), "Open Raw HTML"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setSendDialogOpen(true),
								style: {
									display: "inline-flex",
									alignItems: "center",
									gap: "6px",
									padding: "8px 16px",
									borderRadius: "10px",
									border: "none",
									background: "#0057B7",
									color: "#FFFFFF",
									fontWeight: 800,
									fontSize: "13px",
									cursor: "pointer",
									boxShadow: "0 2px 6px rgba(0,87,183,0.25)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 15 }), "Send Email Now"]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						background: "#F8FAFC",
						border: "1px solid #E2E8F0",
						borderRadius: "12px",
						padding: "10px 16px",
						marginBottom: "16px",
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						flexWrap: "wrap",
						gap: "10px",
						fontSize: "12.5px"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "8px",
							color: "#475569"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
								size: 16,
								color: "#0057B7"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Configured Mail Recipients (Admin):" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: {
									fontWeight: 800,
									color: "#0F172A"
								},
								children: mailConfig?.recipients ? mailConfig.recipients : "None configured"
							}),
							mailConfig?.ccRecipients && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								style: { color: "#64748B" },
								children: [
									"(CC: ",
									mailConfig.ccRecipients,
									")"
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/admin/mail-settings",
						style: {
							color: "#0057B7",
							fontWeight: 800,
							textDecoration: "none",
							display: "inline-flex",
							alignItems: "center",
							gap: "4px"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { size: 13 }), "Configure in Admin > Mail Settings"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						display: "flex",
						alignItems: "center",
						gap: "8px",
						marginBottom: "16px",
						borderBottom: "1px solid #E2E8F0",
						paddingBottom: "8px"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setActiveTab("preview"),
							style: {
								display: "inline-flex",
								alignItems: "center",
								gap: "7px",
								padding: "8px 18px",
								borderRadius: "999px",
								border: "none",
								background: activeTab === "preview" ? "#0057B7" : "#F1F5F9",
								color: activeTab === "preview" ? "#FFFFFF" : "#475569",
								fontWeight: 800,
								fontSize: "13px",
								cursor: "pointer"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { size: 15 }), "📱 Mobile Device Preview (Framed View)"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setActiveTab("interactive"),
							style: {
								display: "inline-flex",
								alignItems: "center",
								gap: "7px",
								padding: "8px 18px",
								borderRadius: "999px",
								border: "none",
								background: activeTab === "interactive" ? "#0057B7" : "#F1F5F9",
								color: activeTab === "interactive" ? "#FFFFFF" : "#475569",
								fontWeight: 800,
								fontSize: "13px",
								cursor: "pointer"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 15 }), "📊 Interactive Tiles & Breakdown"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setActiveTab("code"),
							style: {
								display: "inline-flex",
								alignItems: "center",
								gap: "7px",
								padding: "8px 18px",
								borderRadius: "999px",
								border: "none",
								background: activeTab === "code" ? "#0057B7" : "#F1F5F9",
								color: activeTab === "code" ? "#FFFFFF" : "#475569",
								fontWeight: 800,
								fontSize: "13px",
								cursor: "pointer"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code, { size: 15 }), "📄 Raw HTML Code"]
						})
					]
				}),
				activeTab === "preview" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						display: "flex",
						justifyContent: "center",
						padding: "20px 0 40px",
						background: "linear-gradient(180deg, #F8FAFC 0%, #E2E8F0 100%)",
						borderRadius: "20px",
						border: "1px solid #E2E8F0"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							width: "440px",
							maxWidth: "100%",
							background: "#0F172A",
							borderRadius: "44px",
							padding: "14px 12px",
							boxShadow: "0 25px 60px -15px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.1)"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									display: "flex",
									justifyContent: "center",
									alignItems: "center",
									paddingBottom: "10px"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
									width: "110px",
									height: "18px",
									background: "#000000",
									borderRadius: "20px"
								} })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									borderRadius: "32px",
									overflow: "hidden",
									background: "#FFFFFF",
									height: "820px"
								},
								children: rawHtml ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
									ref: iframeRef,
									srcDoc: rawHtml,
									title: "Mobile Briefing Preview",
									style: {
										width: "100%",
										height: "100%",
										border: "none",
										display: "block"
									}
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										display: "grid",
										placeItems: "center",
										height: "100%",
										color: "#64748B",
										fontSize: "14px"
									},
									children: "Loading mobile briefing..."
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									display: "flex",
									justifyContent: "center",
									paddingTop: "10px"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
									width: "120px",
									height: "4px",
									background: "#64748B",
									borderRadius: "4px"
								} })
							})
						]
					})
				}),
				activeTab === "interactive" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						display: "flex",
						flexDirection: "column",
						gap: "24px"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								background: "#FFFFFF",
								borderRadius: "16px",
								border: "1px solid #E2E8F0",
								padding: "20px",
								boxShadow: "0 2px 6px rgba(0,0,0,0.02)"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									marginBottom: "16px",
									borderBottom: "1px solid #F1F5F9",
									paddingBottom: "12px"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										fontSize: "16px",
										fontWeight: 900,
										color: "#0F172A",
										display: "flex",
										alignItems: "center",
										gap: "8px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
										size: 18,
										color: "#0057B7"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Crew Management • Duty Schedule for Next 4 Days" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										fontSize: "12px",
										color: "#64748B",
										marginTop: "2px"
									},
									children: "Displaying Morning, Evening, Night shifts, assigned Shift-in-Charge (SIC / Acting SIC), and personnel on leave."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/crew/calendar",
									style: {
										fontSize: "12px",
										fontWeight: 700,
										color: "#0057B7",
										textDecoration: "none"
									},
									children: "View Full Crew Calendar →"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									display: "grid",
									gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
									gap: "14px"
								},
								children: crewDays.map((day, idx) => {
									const theme = DAY_THEMES[idx % DAY_THEMES.length];
									const shifts = day.shifts || {};
									const leaves = day.leaves || [];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											background: theme.bg,
											border: `1.5px solid ${theme.border}`,
											borderRadius: "16px",
											padding: "14px"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												display: "flex",
												alignItems: "center",
												justifyContent: "space-between",
												marginBottom: "10px",
												borderBottom: `1px dashed ${theme.border}`,
												paddingBottom: "8px"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													fontSize: "14px",
													fontWeight: 900,
													color: theme.text
												},
												children: ["📅 ", day.day_label]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: {
													background: theme.badgeBg,
													color: "#FFFFFF",
													fontSize: "10.5px",
													fontWeight: 800,
													padding: "2px 8px",
													borderRadius: "999px"
												},
												children: idx === 0 ? "Today" : `Day +${idx}`
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												display: "flex",
												flexDirection: "column",
												gap: "8px"
											},
											children: [[
												{
													name: "Morning",
													icon: "🌅",
													time: shiftTimings.Morning || "08:30 - 14:30",
													color: "#0284C7"
												},
												{
													name: "Evening",
													icon: "☀️",
													time: shiftTimings.Evening || "14:30 - 20:30",
													color: "#D97706"
												},
												{
													name: "Night",
													icon: "🌙",
													time: shiftTimings.Night || "20:30 - 08:30 [Next day]",
													color: "#4F46E5"
												}
											].map((s) => {
												const sData = shifts[s.name] || {};
												const sicList = sData.sic || [];
												const engList = sData.engineers || [];
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													style: {
														background: "#FFFFFF",
														borderRadius: "10px",
														padding: "8px 10px",
														border: "1px solid rgba(0,0,0,0.05)"
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															display: "flex",
															alignItems: "center",
															justifyContent: "space-between",
															marginBottom: "4px"
														},
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															style: {
																fontWeight: 800,
																color: s.color,
																fontSize: "12px"
															},
															children: [
																s.icon,
																" ",
																s.name,
																" ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	style: {
																		fontWeight: 400,
																		fontSize: "10px",
																		color: "#64748B"
																	},
																	children: [
																		"(",
																		s.time,
																		")"
																	]
																})
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															style: {
																fontSize: "11px",
																fontWeight: 800,
																color: "#0F172A"
															},
															children: sicList.length > 0 ? sicList.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																style: { marginLeft: "4px" },
																children: [
																	p.on_leave ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("s", {
																		style: { color: "#94A3B8" },
																		children: p.name
																	}), p.leave_type && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		style: {
																			fontSize: "9.5px",
																			color: "#DC2626",
																			fontWeight: 700,
																			marginLeft: "3px"
																		},
																		children: [
																			"(",
																			p.leave_type,
																			")"
																		]
																	})] }) : p.name,
																	" ",
																	p.on_leave && p.replacement_name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		style: {
																			background: "#FEF3C7",
																			color: "#92400E",
																			fontSize: "10px",
																			fontWeight: 700,
																			padding: "1px 5px",
																			borderRadius: "4px",
																			border: "1px solid #FCD34D"
																		},
																		children: [
																			"[Rep: ",
																			p.replacement_name,
																			"]"
																		]
																	}),
																	p.on_leave && p.flashing_r && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		style: {
																			background: "#FEE2E2",
																			color: "#B91C1C",
																			fontSize: "10px",
																			fontWeight: 800,
																			padding: "1px 5px",
																			borderRadius: "4px",
																			border: "1px solid #FCA5A5"
																		},
																		children: "[⚠ Flashing R / Replacement Needed]"
																	}),
																	!p.on_leave && p.acting_sic && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		style: {
																			color: "#D97706",
																			fontSize: "10px",
																			fontWeight: 800
																		},
																		children: "(Acting SIC)"
																	}),
																	!p.on_leave && !p.acting_sic && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		style: {
																			color: "#0057B7",
																			fontSize: "10px",
																			fontWeight: 800
																		},
																		children: "(SIC)"
																	})
																]
															}, i)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																style: {
																	color: "#94A3B8",
																	fontStyle: "italic"
																},
																children: "Vacant"
															})
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															fontSize: "11px",
															color: "#475569"
														},
														children: ["Staff: ", engList.length > 0 ? engList.map((e, ei) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															style: { marginRight: "6px" },
															children: [
																e.on_leave ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("s", {
																	style: { color: "#94A3B8" },
																	children: e.name
																}), e.leave_type && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	style: {
																		fontSize: "9.5px",
																		color: "#DC2626",
																		fontWeight: 700,
																		marginLeft: "3px"
																	},
																	children: [
																		"(",
																		e.leave_type,
																		")"
																	]
																})] }) : e.name,
																e.on_leave && e.replacement_name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	style: {
																		background: "#FEF3C7",
																		color: "#92400E",
																		fontSize: "10px",
																		fontWeight: 700,
																		padding: "1px 5px",
																		borderRadius: "4px",
																		border: "1px solid #FCD34D",
																		marginLeft: "3px"
																	},
																	children: [
																		"[Rep: ",
																		e.replacement_name,
																		"]"
																	]
																}),
																e.on_leave && e.flashing_r && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	style: {
																		background: "#FEE2E2",
																		color: "#B91C1C",
																		fontSize: "10px",
																		fontWeight: 800,
																		padding: "1px 5px",
																		borderRadius: "4px",
																		border: "1px solid #FCA5A5",
																		marginLeft: "3px"
																	},
																	children: "[⚠ Flashing R / Replacement Needed]"
																}),
																!e.on_leave && e.is_replacement_duty && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	style: {
																		background: "#FEF3C7",
																		color: "#92400E",
																		fontSize: "10px",
																		fontWeight: 700,
																		padding: "1px 4px",
																		borderRadius: "4px",
																		border: "1px solid #FCD34D",
																		marginLeft: "3px"
																	},
																	children: "[Rep]"
																}),
																ei < engList.length - 1 ? "," : ""
															]
														}, ei)) : "-"]
													})]
												}, s.name);
											}), leaves.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													marginTop: "4px",
													paddingTop: "6px",
													borderTop: `1px dotted ${theme.border}`
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													style: {
														fontSize: "10.5px",
														fontWeight: 800,
														color: "#B91C1C",
														marginBottom: "4px"
													},
													children: "ON LEAVE:"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													style: {
														display: "flex",
														flexWrap: "wrap",
														gap: "4px"
													},
													children: leaves.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														style: {
															background: l.replacement_name ? "#FEF3C7" : "#FEE2E2",
															color: l.replacement_name ? "#92400E" : "#B91C1C",
															border: `1px solid ${l.replacement_name ? "#FCD34D" : "#FCA5A5"}`,
															fontSize: "10.5px",
															fontWeight: 700,
															padding: "2px 6px",
															borderRadius: "6px"
														},
														children: [
															"🌴 ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("s", {
																style: { textDecoration: "line-through" },
																children: l.name
															}),
															" (",
															l.leave_type,
															")",
															l.replacement_name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																style: {
																	fontWeight: 800,
																	marginLeft: "4px"
																},
																children: [
																	"→ [Rep: ",
																	l.replacement_name,
																	"]"
																]
															}),
															l.flashing_r && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																style: {
																	fontWeight: 800,
																	marginLeft: "4px",
																	color: "#B91C1C"
																},
																children: "→ [⚠ Flashing R: Unreplaced]"
															})
														]
													}, i))
												})]
											})]
										})]
									}, day.date);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								background: "#FFFFFF",
								borderRadius: "16px",
								border: "1px solid #E2E8F0",
								padding: "20px",
								boxShadow: "0 2px 6px rgba(0,0,0,0.02)"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									marginBottom: "16px",
									borderBottom: "1px solid #F1F5F9",
									paddingBottom: "12px",
									flexWrap: "wrap",
									gap: "10px"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										fontSize: "16px",
										fontWeight: 900,
										color: "#0F172A",
										display: "flex",
										alignItems: "center",
										gap: "8px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
										size: 18,
										color: "#0057B7"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PSP Report Checking • Energy Consumption Comparison Tiles (MU)" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										fontSize: "12px",
										color: "#64748B",
										marginTop: "2px"
									},
									children: "Large primary value shows Operational Day. Comparison metrics show bracketed deltas (+/- MU & %)."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										display: "flex",
										gap: "6px",
										background: "#F1F5F9",
										padding: "4px",
										borderRadius: "10px"
									},
									children: [
										{
											key: "all",
											label: "Show All Comparisons"
										},
										{
											key: "yesterday",
											label: "vs Yesterday"
										},
										{
											key: "avg7",
											label: "vs 7-Day Avg"
										},
										{
											key: "last_year",
											label: "vs Last Year"
										}
									].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setSelectedMetric(m.key),
										style: {
											padding: "4px 10px",
											borderRadius: "8px",
											border: "none",
											background: selectedMetric === m.key ? "#0057B7" : "transparent",
											color: selectedMetric === m.key ? "#FFFFFF" : "#475569",
											fontWeight: 700,
											fontSize: "11.5px",
											cursor: "pointer"
										},
										children: m.label
									}, m.key))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									display: "grid",
									gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
									gap: "14px"
								},
								children: energyRows.map((row, idx) => {
									const stateName = row.state || row.constituent || "Constituent";
									const opDay = row.operational_day;
									const yesterday = row.yesterday;
									const avg7 = row.average_last_7_days;
									const lastYear = row.same_day_last_year;
									const isEr = stateName.toUpperCase() === "ER";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											background: isEr ? "#F0FDF4" : "#F8FAFC",
											border: `1.5px solid ${isEr ? "#86EFAC" : "#CBD5E1"}`,
											borderRadius: "16px",
											padding: "16px",
											boxShadow: "0 2px 6px rgba(0,0,0,0.02)"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													display: "flex",
													alignItems: "center",
													justifyContent: "space-between",
													marginBottom: "6px"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														fontSize: "15px",
														fontWeight: 900,
														color: isEr ? "#15803D" : "#0F172A"
													},
													children: stateName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														fontSize: "10.5px",
														fontWeight: 800,
														color: "#64748B",
														textTransform: "uppercase"
													},
													children: "Daily Energy"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													display: "flex",
													alignItems: "baseline",
													gap: "6px",
													marginBottom: "12px"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														fontSize: "28px",
														fontWeight: 950,
														color: isEr ? "#15803D" : "#004DA8",
														letterSpacing: "-0.5px"
													},
													children: formatNum(opDay, 2)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														fontSize: "13px",
														fontWeight: 800,
														color: "#64748B"
													},
													children: "MU"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													display: "grid",
													gridTemplateColumns: selectedMetric === "all" ? "repeat(3, minmax(0, 1fr))" : "1fr",
													gap: "5px",
													marginTop: "4px"
												},
												children: [
													(selectedMetric === "all" || selectedMetric === "yesterday") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															background: "#FFFFFF",
															border: "1px solid #E2E8F0",
															borderRadius: "8px",
															padding: "5px 2px",
															textAlign: "center",
															minWidth: 0
														},
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																style: {
																	color: "#64748B",
																	fontSize: "8px",
																	fontWeight: 700,
																	textTransform: "uppercase",
																	lineHeight: 1.1,
																	marginBottom: "1px"
																},
																children: "Yesterday"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																style: {
																	fontWeight: 900,
																	fontSize: "12px",
																	color: "#0F172A",
																	margin: "1px 0",
																	lineHeight: 1.1
																},
																children: formatNum(yesterday, 1)
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiffBadge, {
																todayVal: opDay,
																compVal: yesterday
															})
														]
													}),
													(selectedMetric === "all" || selectedMetric === "avg7") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															background: "#FFFFFF",
															border: "1px solid #E2E8F0",
															borderRadius: "8px",
															padding: "5px 2px",
															textAlign: "center",
															minWidth: 0
														},
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																style: {
																	color: "#64748B",
																	fontSize: "8px",
																	fontWeight: 700,
																	textTransform: "uppercase",
																	lineHeight: 1.1,
																	marginBottom: "1px"
																},
																children: "7-Day Avg"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																style: {
																	fontWeight: 900,
																	fontSize: "12px",
																	color: "#0F172A",
																	margin: "1px 0",
																	lineHeight: 1.1
																},
																children: formatNum(avg7, 1)
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiffBadge, {
																todayVal: opDay,
																compVal: avg7
															})
														]
													}),
													(selectedMetric === "all" || selectedMetric === "last_year") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															background: "#FFFFFF",
															border: "1px solid #E2E8F0",
															borderRadius: "8px",
															padding: "5px 2px",
															textAlign: "center",
															minWidth: 0
														},
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																style: {
																	color: "#64748B",
																	fontSize: "8px",
																	fontWeight: 700,
																	textTransform: "uppercase",
																	lineHeight: 1.1,
																	marginBottom: "1px"
																},
																children: "Last Year"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																style: {
																	fontWeight: 900,
																	fontSize: "12px",
																	color: "#0F172A",
																	margin: "1px 0",
																	lineHeight: 1.1
																},
																children: formatNum(lastYear, 1)
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiffBadge, {
																todayVal: opDay,
																compVal: lastYear
															})
														]
													})
												]
											})
										]
									}, idx);
								})
							})]
						}),
						demandRows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								background: "#FFFFFF",
								borderRadius: "16px",
								border: "1px solid #E2E8F0",
								padding: "20px",
								boxShadow: "0 2px 6px rgba(0,0,0,0.02)"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									marginBottom: "16px",
									borderBottom: "1px solid #F1F5F9",
									paddingBottom: "12px",
									flexWrap: "wrap",
									gap: "10px"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										fontSize: "16px",
										fontWeight: 900,
										color: "#0F172A",
										display: "flex",
										alignItems: "center",
										gap: "8px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
										size: 18,
										color: "#0284C7"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PSP Report Checking • Demand Met Comparison (Maximum Demand - MW)" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										fontSize: "12px",
										color: "#64748B",
										marginTop: "2px"
									},
									children: "Peak demand met by state with bracketed differences (+/- MW & %) vs Yesterday, 7-Day Avg, and Last Year."
								})] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									display: "grid",
									gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
									gap: "14px"
								},
								children: demandRows.map((row, idx) => {
									const stateName = row.state || "Constituent";
									const opD = row.max_demand_operational;
									const timeD = row.max_demand_time;
									const yestD = row.max_demand_yesterday;
									const avg7D = row.max_demand_average_last_7_days;
									const lastYearD = row.max_demand_same_day_last_year;
									const isEr = stateName.toUpperCase() === "ER";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											background: isEr ? "#F0FDF4" : "#F8FAFC",
											border: `1.5px solid ${isEr ? "#86EFAC" : "#CBD5E1"}`,
											borderRadius: "16px",
											padding: "16px",
											boxShadow: "0 2px 6px rgba(0,0,0,0.02)"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													display: "flex",
													alignItems: "center",
													justifyContent: "space-between",
													marginBottom: "6px"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														fontSize: "15px",
														fontWeight: 900,
														color: isEr ? "#15803D" : "#0F172A"
													},
													children: stateName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														fontSize: "10.5px",
														fontWeight: 800,
														color: "#0284C7",
														textTransform: "uppercase"
													},
													children: "Peak Demand Met"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													display: "flex",
													alignItems: "baseline",
													gap: "6px",
													marginBottom: "12px"
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														style: {
															fontSize: "28px",
															fontWeight: 950,
															color: isEr ? "#15803D" : "#0284C7",
															letterSpacing: "-0.5px"
														},
														children: formatNum(opD, 0)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														style: {
															fontSize: "13px",
															fontWeight: 800,
															color: "#64748B"
														},
														children: "MW"
													}),
													timeD && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														style: {
															fontSize: "11px",
															fontWeight: 700,
															color: "#64748B"
														},
														children: [
															"(",
															timeD,
															" hrs)"
														]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													display: "grid",
													gridTemplateColumns: selectedMetric === "all" ? "repeat(3, minmax(0, 1fr))" : "1fr",
													gap: "5px",
													marginTop: "4px"
												},
												children: [
													(selectedMetric === "all" || selectedMetric === "yesterday") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															background: "#FFFFFF",
															border: "1px solid #E2E8F0",
															borderRadius: "8px",
															padding: "5px 2px",
															textAlign: "center",
															minWidth: 0
														},
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																style: {
																	color: "#64748B",
																	fontSize: "8px",
																	fontWeight: 700,
																	textTransform: "uppercase",
																	lineHeight: 1.1,
																	marginBottom: "1px"
																},
																children: "Yesterday"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																style: {
																	fontWeight: 900,
																	fontSize: "12px",
																	color: "#0F172A",
																	margin: "1px 0",
																	lineHeight: 1.1
																},
																children: formatNum(yestD, 0)
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiffBadge, {
																todayVal: opD,
																compVal: yestD,
																unit: " MW"
															})
														]
													}),
													(selectedMetric === "all" || selectedMetric === "avg7") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															background: "#FFFFFF",
															border: "1px solid #E2E8F0",
															borderRadius: "8px",
															padding: "5px 2px",
															textAlign: "center",
															minWidth: 0
														},
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																style: {
																	color: "#64748B",
																	fontSize: "8px",
																	fontWeight: 700,
																	textTransform: "uppercase",
																	lineHeight: 1.1,
																	marginBottom: "1px"
																},
																children: "7-Day Avg"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																style: {
																	fontWeight: 900,
																	fontSize: "12px",
																	color: "#0F172A",
																	margin: "1px 0",
																	lineHeight: 1.1
																},
																children: formatNum(avg7D, 0)
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiffBadge, {
																todayVal: opD,
																compVal: avg7D,
																unit: " MW"
															})
														]
													}),
													(selectedMetric === "all" || selectedMetric === "last_year") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															background: "#FFFFFF",
															border: "1px solid #E2E8F0",
															borderRadius: "8px",
															padding: "5px 2px",
															textAlign: "center",
															minWidth: 0
														},
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																style: {
																	color: "#64748B",
																	fontSize: "8px",
																	fontWeight: 700,
																	textTransform: "uppercase",
																	lineHeight: 1.1,
																	marginBottom: "1px"
																},
																children: "Last Year"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																style: {
																	fontWeight: 900,
																	fontSize: "12px",
																	color: "#0F172A",
																	margin: "1px 0",
																	lineHeight: 1.1
																},
																children: formatNum(lastYearD, 0)
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiffBadge, {
																todayVal: opD,
																compVal: lastYearD,
																unit: " MW"
															})
														]
													})
												]
											})
										]
									}, idx);
								})
							})]
						}),
						nldcSummary?.all_india && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								background: "#FFFFFF",
								borderRadius: "16px",
								border: "1px solid #E2E8F0",
								padding: "20px",
								boxShadow: "0 2px 6px rgba(0,0,0,0.02)"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										display: "flex",
										alignItems: "center",
										justifyContent: "space-between",
										marginBottom: "14px",
										borderBottom: "1px solid #F1F5F9",
										paddingBottom: "10px"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											fontSize: "16px",
											fontWeight: 900,
											color: "#0F172A",
											display: "flex",
											alignItems: "center",
											gap: "8px"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
											size: 18,
											color: "#0057B7"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All India Demand Contribution & NLDC Regional Demand" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											fontSize: "12px",
											color: "#64748B",
											marginTop: "2px"
										},
										children: [
											"Yesterday peak demand met across India and all 5 electrical regions (",
											nldcSummary.date_formatted || "Yesterday",
											")."
										]
									})] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										background: "linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)",
										border: "1.5px solid #86EFAC",
										borderRadius: "14px",
										padding: "16px",
										marginBottom: "14px"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												display: "flex",
												justifyContent: "space-between",
												alignItems: "center",
												marginBottom: "6px"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: {
													fontSize: "14px",
													fontWeight: 900,
													color: "#14532D"
												},
												children: "🇮🇳 ALL INDIA MAXIMUM DEMAND MET"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												style: {
													fontSize: "12px",
													fontWeight: 800,
													color: "#15803D"
												},
												children: ["Time: ", nldcSummary.all_india?.time || "-"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												display: "flex",
												alignItems: "baseline",
												gap: "8px",
												marginBottom: "8px"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: {
													fontSize: "32px",
													fontWeight: 950,
													color: "#15803D"
												},
												children: formatNum(nldcSummary.all_india?.max_demand_met, 0)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: {
													fontSize: "15px",
													fontWeight: 800,
													color: "#166534"
												},
												children: "MW"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												display: "grid",
												gridTemplateColumns: "1fr 1fr",
												gap: "10px"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													background: "rgba(255,255,255,0.8)",
													border: "1px solid #BBF7D0",
													borderRadius: "10px",
													padding: "8px 12px"
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														style: {
															color: "#166534",
															fontSize: "11px",
															fontWeight: 700
														},
														children: "☀️ Solar Period Peak"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															fontWeight: 900,
															fontSize: "15px",
															color: "#0F172A"
														},
														children: [formatNum(nldcSummary.all_india?.solar, 0), " MW"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															color: "#64748B",
															fontSize: "10px"
														},
														children: ["at ", nldcSummary.all_india?.solar_time || "-"]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													background: "rgba(255,255,255,0.8)",
													border: "1px solid #BBF7D0",
													borderRadius: "10px",
													padding: "8px 12px"
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														style: {
															color: "#166534",
															fontSize: "11px",
															fontWeight: 700
														},
														children: "🌙 Non-Solar Period Peak"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															fontWeight: 900,
															fontSize: "15px",
															color: "#0F172A"
														},
														children: [formatNum(nldcSummary.all_india?.non_solar, 0), " MW"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															color: "#64748B",
															fontSize: "10px"
														},
														children: ["at ", nldcSummary.all_india?.non_solar_time || "-"]
													})
												]
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										display: "grid",
										gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
										gap: "10px"
									},
									children: [
										{
											label: "Northern (NR)",
											data: nldcSummary.nr,
											color: "#0284C7"
										},
										{
											label: "Western (WR)",
											data: nldcSummary.wr,
											color: "#D97706"
										},
										{
											label: "Southern (SR)",
											data: nldcSummary.sr,
											color: "#7C3AED"
										},
										{
											label: "Eastern (ER)",
											data: nldcSummary.er,
											color: "#15803D"
										},
										{
											label: "North Eastern (NER)",
											data: nldcSummary.ner,
											color: "#0D9488"
										}
									].map((rg, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											background: "#F8FAFC",
											border: "1px solid #E2E8F0",
											borderLeft: `4px solid ${rg.color}`,
											borderRadius: "12px",
											padding: "10px 14px"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												display: "flex",
												justifyContent: "space-between",
												alignItems: "center"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: {
													fontSize: "12px",
													fontWeight: 800,
													color: "#0F172A"
												},
												children: rg.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: {
													fontSize: "10px",
													color: "#64748B"
												},
												children: rg.data?.time || "-"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												fontSize: "18px",
												fontWeight: 950,
												color: rg.color,
												marginTop: "4px"
											},
											children: [
												formatNum(rg.data?.max_demand_met, 0),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														fontSize: "11px",
														fontWeight: 700,
														color: "#64748B"
													},
													children: "MW"
												})
											]
										})]
									}, rIdx))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								background: "#FFFFFF",
								borderRadius: "16px",
								border: "1px solid #E2E8F0",
								padding: "20px",
								boxShadow: "0 2px 6px rgba(0,0,0,0.02)"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										display: "flex",
										alignItems: "center",
										justifyContent: "space-between",
										marginBottom: "14px",
										borderBottom: "1px solid #F1F5F9",
										paddingBottom: "10px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											fontSize: "16px",
											fontWeight: 900,
											color: "#0F172A",
											display: "flex",
											alignItems: "center",
											gap: "8px"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PieChart, {
											size: 18,
											color: "#0057B7"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Regional Source Contribution by Magnitude" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											fontSize: "12px",
											color: "#64748B",
											marginTop: "2px"
										},
										children: "Ranked breakdown of generation sources across the Eastern Region."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											fontSize: "14px",
											fontWeight: 900,
											color: "#15803D"
										},
										children: [
											"Total: ",
											formatNum(totalsGen.generation_total, 1),
											" MU"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										width: "100%",
										height: "24px",
										borderRadius: "12px",
										overflow: "hidden",
										display: "flex",
										background: "#E2E8F0",
										marginBottom: "16px",
										boxShadow: "inset 0 1px 3px rgba(0,0,0,0.1)"
									},
									children: composition.map((item, idx) => {
										const pct = Number(item.percent || 0);
										const color = SOURCE_COLORS[item.key] || "#64748B";
										if (pct <= 0) return null;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											style: {
												width: `${pct}%`,
												background: color,
												height: "100%",
												transition: "width 0.3s ease"
											},
											title: `${item.name}: ${pct.toFixed(1)}%`
										}, idx);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										display: "grid",
										gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
										gap: "10px"
									},
									children: composition.map((item, idx) => {
										const color = SOURCE_COLORS[item.key] || "#64748B";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												background: "#F8FAFC",
												border: "1px solid #E2E8F0",
												borderRadius: "12px",
												padding: "10px 14px",
												display: "flex",
												alignItems: "center",
												justifyContent: "space-between"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													display: "flex",
													alignItems: "center",
													gap: "8px"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: {
													width: "12px",
													height: "12px",
													borderRadius: "50%",
													background: color,
													display: "inline-block"
												} }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														fontSize: "13px",
														fontWeight: 800,
														color: "#0F172A"
													},
													children: item.name
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: { textAlign: "right" },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													style: {
														fontSize: "13px",
														fontWeight: 900,
														color: "#004DA8"
													},
													children: [
														formatNum(item.abs_value, 1),
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															style: {
																fontSize: "10px",
																color: "#64748B"
															},
															children: "MU"
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													style: {
														fontSize: "11px",
														fontWeight: 800,
														color: "#15803D"
													},
													children: [Number(item.percent || 0).toFixed(1), "%"]
												})]
											})]
										}, idx);
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								background: "#FFFFFF",
								borderRadius: "16px",
								border: "1px solid #E2E8F0",
								padding: "20px",
								boxShadow: "0 2px 6px rgba(0,0,0,0.02)"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									marginBottom: "14px",
									borderBottom: "1px solid #F1F5F9",
									paddingBottom: "10px"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										fontSize: "16px",
										fontWeight: 900,
										color: "#0F172A",
										display: "flex",
										alignItems: "center",
										gap: "8px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarChart3, {
										size: 18,
										color: "#0057B7"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "State Load Details: Source Mix, Drawal Schedule & UI" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										fontSize: "12px",
										color: "#64748B",
										marginTop: "2px"
									},
									children: "Constituent internal generation, interstate drawal schedule, and unscheduled interchange (UI)."
								})] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									display: "grid",
									gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
									gap: "12px"
								},
								children: statesGen.map((s, idx) => {
									const sName = s.state || "State";
									const genTot = s.generation_total;
									const sch = s.drawing_schedule;
									const uiVal = Number(s.ui || 0);
									const isUiPositive = uiVal >= 0;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											background: "#FFFFFF",
											border: "1px solid #CBD5E1",
											borderRadius: "14px",
											padding: "14px"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													display: "flex",
													alignItems: "center",
													justifyContent: "space-between",
													marginBottom: "6px"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														fontSize: "14px",
														fontWeight: 900,
														color: "#0F172A"
													},
													children: sName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													style: {
														fontSize: "13px",
														fontWeight: 900,
														color: "#15803D"
													},
													children: [
														"Gen: ",
														formatNum(genTot, 2),
														" MU"
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												style: {
													fontSize: "11px",
													color: "#475569",
													marginBottom: "10px"
												},
												children: [
													"thermal",
													"hydro",
													"wind",
													"solar",
													"small_hydro",
													"others"
												].filter((k) => Number(s[k] || 0) > 0).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													style: {
														color: SOURCE_COLORS[k] || "#64748B",
														fontWeight: 700,
														marginRight: "6px"
													},
													children: [
														k.replace("_", " ").toUpperCase(),
														": ",
														Number(s[k]).toFixed(1)
													]
												}, k))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													display: "flex",
													alignItems: "center",
													justifyContent: "space-between",
													paddingTop: "8px",
													borderTop: "1px dotted #E2E8F0",
													fontSize: "12px"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													style: {
														background: "#F1F5F9",
														color: "#334155",
														fontWeight: 700,
														padding: "3px 8px",
														borderRadius: "6px"
													},
													children: ["Schedule: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [formatNum(sch, 2), " MU"] })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													style: {
														background: isUiPositive ? "#DCFCE7" : "#FEE2E2",
														color: isUiPositive ? "#15803D" : "#DC2626",
														fontWeight: 800,
														padding: "3px 8px",
														borderRadius: "6px"
													},
													children: ["UI / Dev: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [formatNum(uiVal, 2), " MU"] })]
												})]
											})
										]
									}, idx);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								background: "#FFFFFF",
								borderRadius: "16px",
								border: "1px solid #E2E8F0",
								padding: "20px",
								boxShadow: "0 2px 6px rgba(0,0,0,0.02)"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									marginBottom: "14px",
									borderBottom: "1px solid #F1F5F9",
									paddingBottom: "10px"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										fontSize: "16px",
										fontWeight: 900,
										color: "#0F172A",
										display: "flex",
										alignItems: "center",
										gap: "8px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
										size: 18,
										color: "#0057B7"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Yesterday vs All-Time Highest Record (Same-Line Progress Bar)" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										fontSize: "12px",
										color: "#64748B",
										marginTop: "2px"
									},
									children: "Progress fill visualizes operational day figures plotted against the 100% all-time high record."
								})] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									display: "grid",
									gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
									gap: "14px"
								},
								children: powerPos.map((r, idx) => {
									const cName = r.constituent || "Constituent";
									const dailyD = Number(r.daily_demand || 0);
									const highD = Number(r.all_time_demand || 0);
									const pctD = highD > 0 ? Math.min(100, dailyD / highD * 100) : 0;
									const dailyE = Number(r.daily_energy || 0);
									const highE = Number(r.all_time_energy || 0);
									const pctE = highE > 0 ? Math.min(100, dailyE / highE * 100) : 0;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											background: "#FFFFFF",
											border: "1px solid #CBD5E1",
											borderRadius: "14px",
											padding: "14px"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												style: {
													fontSize: "14px",
													fontWeight: 900,
													color: "#0F172A",
													marginBottom: "10px"
												},
												children: cName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: { marginBottom: "12px" },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													style: {
														display: "flex",
														justifyContent: "space-between",
														fontSize: "11.5px",
														marginBottom: "4px"
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														style: {
															fontWeight: 700,
															color: "#0369A1"
														},
														children: "Peak Demand (MW)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														style: {
															fontWeight: 800,
															color: "#0F172A"
														},
														children: [
															formatNum(dailyD, 0),
															" / ",
															formatNum(highD, 0),
															" MW",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																style: {
																	color: "#0284C7",
																	fontWeight: 900
																},
																children: [
																	"(",
																	pctD.toFixed(1),
																	"%)"
																]
															})
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													style: {
														width: "100%",
														height: "12px",
														background: "#E2E8F0",
														borderRadius: "6px",
														overflow: "hidden"
													},
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
														width: `${pctD.toFixed(1)}%`,
														height: "100%",
														background: "linear-gradient(90deg, #38BDF8 0%, #0284C7 100%)",
														borderRadius: "6px",
														transition: "width 0.4s ease"
													} })
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													display: "flex",
													justifyContent: "space-between",
													fontSize: "11.5px",
													marginBottom: "4px"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														fontWeight: 700,
														color: "#15803D"
													},
													children: "Energy Met (MU)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													style: {
														fontWeight: 800,
														color: "#0F172A"
													},
													children: [
														formatNum(dailyE, 2),
														" / ",
														formatNum(highE, 2),
														" MU",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															style: {
																color: "#15803D",
																fontWeight: 900
															},
															children: [
																"(",
																pctE.toFixed(1),
																"%)"
															]
														})
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												style: {
													width: "100%",
													height: "12px",
													background: "#E2E8F0",
													borderRadius: "6px",
													overflow: "hidden"
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
													width: `${pctE.toFixed(1)}%`,
													height: "100%",
													background: "linear-gradient(90deg, #4ADE80 0%, #16A34A 100%)",
													borderRadius: "6px",
													transition: "width 0.4s ease"
												} })
											})] })
										]
									}, idx);
								})
							})]
						})
					]
				}),
				activeTab === "code" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						background: "#0F172A",
						borderRadius: "16px",
						padding: "20px",
						color: "#F8FAFC",
						fontFamily: "monospace",
						fontSize: "12px",
						overflowX: "auto",
						boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							marginBottom: "12px",
							borderBottom: "1px solid #334155",
							paddingBottom: "8px"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: {
								color: "#94A3B8",
								fontWeight: 700
							},
							children: "Raw Mobile-Ready Standalone HTML Document"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handleCopyHtml,
							style: {
								background: copied ? "#22C55E" : "#3B82F6",
								color: "#FFFFFF",
								border: "none",
								padding: "5px 12px",
								borderRadius: "6px",
								fontWeight: 800,
								fontSize: "12px",
								cursor: "pointer"
							},
							children: copied ? "Copied!" : "Copy Code"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						style: {
							margin: 0,
							whiteSpace: "pre-wrap",
							wordBreak: "break-all"
						},
						children: rawHtml
					})]
				}),
				sendDialogOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						position: "fixed",
						top: 0,
						left: 0,
						right: 0,
						bottom: 0,
						background: "rgba(15, 23, 42, 0.6)",
						display: "grid",
						placeItems: "center",
						zIndex: 2e3,
						padding: "20px"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							background: "#FFFFFF",
							borderRadius: "20px",
							padding: "24px",
							width: "520px",
							maxWidth: "100%",
							boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									marginBottom: "14px"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										fontSize: "18px",
										fontWeight: 900,
										color: "#0F172A",
										display: "flex",
										alignItems: "center",
										gap: "8px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
										size: 20,
										color: "#0057B7"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send Daily Mobile Briefing" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setSendDialogOpen(false),
									style: {
										background: "none",
										border: "none",
										fontSize: "20px",
										cursor: "pointer",
										color: "#64748B"
									},
									children: "×"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									fontSize: "13px",
									color: "#64748B",
									marginBottom: "16px"
								},
								children: [
									"Send the compiled mobile email briefing for ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: data?.date_formatted || selectedDate }),
									". You can customize the recipient list for this delivery below."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									flexDirection: "column",
									gap: "12px",
									marginBottom: "18px"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										style: {
											display: "block",
											fontSize: "12px",
											fontWeight: 800,
											color: "#334155",
											marginBottom: "4px"
										},
										children: "Primary Recipients (To)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: overrideTo,
										onChange: (e) => setOverrideTo(e.target.value),
										placeholder: "officer1@grid-india.in, officer2@grid-india.in",
										style: {
											width: "100%",
											padding: "8px 12px",
											borderRadius: "8px",
											border: "1px solid #CBD5E1",
											fontSize: "13px",
											outline: "none"
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											fontSize: "11px",
											color: "#64748B",
											marginTop: "3px"
										},
										children: "Separate multiple email addresses with commas or semicolons."
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									style: {
										display: "block",
										fontSize: "12px",
										fontWeight: 800,
										color: "#334155",
										marginBottom: "4px"
									},
									children: "Copy Recipients (CC) - Optional"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: overrideCc,
									onChange: (e) => setOverrideCc(e.target.value),
									placeholder: "mgmt@grid-india.in",
									style: {
										width: "100%",
										padding: "8px 12px",
										borderRadius: "8px",
										border: "1px solid #CBD5E1",
										fontSize: "13px",
										outline: "none"
									}
								})] })]
							}),
							sendResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									padding: "10px 14px",
									borderRadius: "10px",
									marginBottom: "16px",
									fontSize: "12.5px",
									display: "flex",
									alignItems: "center",
									gap: "8px",
									background: sendResult.success ? "#DCFCE7" : "#FEE2E2",
									color: sendResult.success ? "#15803D" : "#B91C1C",
									border: `1px solid ${sendResult.success ? "#86EFAC" : "#FCA5A5"}`
								},
								children: [sendResult.success ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertCircle, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sendResult.message })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									alignItems: "center",
									justifyContent: "flex-end",
									gap: "10px"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setSendDialogOpen(false),
									disabled: sending,
									style: {
										padding: "8px 16px",
										borderRadius: "8px",
										border: "1px solid #CBD5E1",
										background: "#FFFFFF",
										color: "#475569",
										fontWeight: 700,
										fontSize: "13px",
										cursor: "pointer"
									},
									children: "Close"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: handleSendEmail,
									disabled: sending,
									style: {
										padding: "8px 20px",
										borderRadius: "8px",
										border: "none",
										background: "#0057B7",
										color: "#FFFFFF",
										fontWeight: 800,
										fontSize: "13px",
										cursor: sending ? "not-allowed" : "pointer",
										display: "inline-flex",
										alignItems: "center",
										gap: "6px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 14 }), sending ? "Sending Briefing..." : "Send Now"]
								})]
							})
						]
					})
				})
			]
		})
	});
}
export { DailyMobileBriefing as default };
