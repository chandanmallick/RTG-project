import { D as Clock3, F as Activity, Jn as __toESM, Jt as Paper, R as api, St as Box, Un as require_react, c as Zap, d as TrendingUp, ft as DialogTitle, ht as Dialog, i as DutyNotificationBoard, mt as DialogActions, n as AppShell, pt as DialogContent, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Divider } from "./Divider-CxcBsH4A.js";
import { t as ArrowRight } from "./arrow-right-Bi8nenXt.js";
import { t as BarChart3 } from "./bar-chart-3-DxU3c1Xo.js";
import { t as Building2 } from "./building-2-Ca-CLMoH.js";
import { t as CalendarDays } from "./calendar-days-D21JSzS0.js";
import { t as ShieldCheck } from "./shield-check-BeQdMK9g.js";
import PSPFrequencyCheckTiles from "./PSPFrequencyCheckTiles-DD8OIasq.js";
import { t as PSPComparisonBar } from "./PSPComparisonBar-ic7KHaNE.js";
import { t as API } from "./api-vfkz3Qb2.js";
// src/pages/HomePage.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var fmt = (value, digits = 0) => Number(value || 0).toLocaleString("en-IN", {
	maximumFractionDigits: digits,
	minimumFractionDigits: digits
});
var pick = (obj, keys, fallback = "-") => {
	for (const key of keys) if (obj && obj[key] !== void 0 && obj[key] !== null && obj[key] !== "") return obj[key];
	return fallback;
};
function SectionCard({ title, subtitle, icon: Icon, action, children, sx = {} }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			p: 2.5,
			borderRadius: "24px",
			border: "1px solid #D7E4F6",
			boxShadow: "0 18px 44px rgba(15,23,42,0.08)",
			background: "#fff",
			...sx
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				display: "flex",
				alignItems: "start",
				justifyContent: "space-between",
				gap: 2,
				mb: 1.5,
				flexWrap: "wrap"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
				sx: {
					fontSize: 18,
					fontWeight: 900,
					color: "#0F172A",
					display: "flex",
					alignItems: "center",
					gap: 1
				},
				children: [Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					size: 18,
					color: "#0057B7"
				}) : null, title]
			}), subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: .3,
					fontSize: 12,
					fontWeight: 650,
					color: "#64748B"
				},
				children: subtitle
			}) : null] }), action]
		}), children]
	});
}
var formatIsoLocal = (date) => {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
var addDays = (dateStr, amount) => {
	const date = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
	date.setDate(date.getDate() + amount);
	return formatIsoLocal(date);
};
function HomePage() {
	const [rtgRows, setRtgRows] = (0, import_react.useState)([]);
	const [duty, setDuty] = (0, import_react.useState)({
		today: {
			Morning: [],
			Evening: [],
			Night: []
		},
		tomorrow: {
			Morning: [],
			Evening: [],
			Night: []
		}
	});
	const [tomorrowDutyOpen, setTomorrowDutyOpen] = (0, import_react.useState)(false);
	const [frequencyCheck, setFrequencyCheck] = (0, import_react.useState)(null);
	const [powerPositionRows, setPowerPositionRows] = (0, import_react.useState)([]);
	const [nldcRows, setNldcRows] = (0, import_react.useState)([]);
	const defaultNldcDemandEnd = formatIsoLocal(/* @__PURE__ */ new Date(Date.now() - 864e5));
	const defaultNldcDemandStart = addDays(defaultNldcDemandEnd, -30);
	(0, import_react.useEffect)(() => {
		let alive = true;
		const load = async () => {
			try {
				const [liveRes, dutyRes, freqRes, powerPositionRes, nldcRes] = await Promise.allSettled([
					API.getRTGLiveData(),
					api.get("/dashboard/duty-today-tomorrow"),
					API.getPspReportChecking(void 0, false),
					API.getPspPowerPosition(),
					API.getNldcDemandTrend(defaultNldcDemandStart, defaultNldcDemandEnd)
				]);
				if (!alive) return;
				if (liveRes.status === "fulfilled" && liveRes.value?.success) setRtgRows(liveRes.value.data || []);
				if (dutyRes.status === "fulfilled") setDuty(dutyRes.value.data || { today: {
					Morning: [],
					Evening: [],
					Night: []
				} });
				if (freqRes.status === "fulfilled" && freqRes.value?.success) setFrequencyCheck(freqRes.value.frequency_check || null);
				if (powerPositionRes.status === "fulfilled" && powerPositionRes.value?.success) setPowerPositionRows(powerPositionRes.value.rows || []);
				if (nldcRes.status === "fulfilled" && nldcRes.value?.success) setNldcRows(nldcRes.value?.regions || []);
			} catch (err) {
				console.error("Homepage load failed:", err);
			}
		};
		load();
		return () => {
			alive = false;
		};
	}, []);
	const generationRows = (0, import_react.useMemo)(() => {
		const rows = rtgRows || [];
		const installed = rows.reduce((sum, row) => sum + Number(row.installed_capacity || 0), 0);
		const onBar = rows.reduce((sum, row) => sum + Number(row.cap_on_bar || 0), 0);
		const outage = rows.reduce((sum, row) => sum + Number(row.outage_capacity || row.outage || 0), 0);
		const plants = rows.length;
		const dc = rows.reduce((sum, row) => sum + Number(row.dc || 0), 0);
		const schedule = rows.reduce((sum, row) => sum + Number(row.schedule || 0), 0);
		const actual = rows.reduce((sum, row) => sum + Number(row.actual_gen || 0), 0);
		const unreq = rows.reduce((sum, row) => sum + Number(row.unreq_margin || 0), 0);
		return [
			{
				label: "Installed Capacity",
				value: installed,
				unit: "MW",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 15 }),
				color: "#6366F1"
			},
			{
				label: "Capacity On Bar",
				value: onBar,
				unit: "MW",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 15 }),
				color: "#16A34A"
			},
			{
				label: "Outage Capacity",
				value: outage,
				unit: "MW",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 15 }),
				color: "#DC2626"
			},
			{
				label: "Plants",
				value: plants,
				unit: "Stations",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { size: 15 }),
				color: "#F59E0B"
			},
			{
				label: "DC",
				value: dc,
				unit: "MW",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarChart3, { size: 15 }),
				color: "#0EA5E9"
			},
			{
				label: "Schedule",
				value: schedule,
				unit: "MW",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { size: 15 }),
				color: "#8B5CF6"
			},
			{
				label: "Actual Generation",
				value: actual,
				unit: "MW",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 15 }),
				color: "#10B981"
			},
			{
				label: "UnRequisition Power",
				value: unreq,
				unit: "MW",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 15 }),
				color: "#F97316"
			}
		];
	}, [rtgRows]);
	const nldcCards = (0, import_react.useMemo)(() => Array.isArray(nldcRows) ? nldcRows.slice(0, 5) : [], [nldcRows]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		className: "ui-kit-page",
		sx: {
			display: "grid",
			gap: 2.5
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					p: 3,
					borderRadius: "24px",
					color: "#fff",
					background: "linear-gradient(135deg,#08103A 0%,#0057B7 52%,#0F6FDB 100%)",
					boxShadow: "0 18px 44px rgba(15,23,42,0.12)"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 28,
						fontWeight: 950,
						lineHeight: 1.05
					},
					children: "RTG Dashboard"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: .8,
						fontSize: 13,
						opacity: .86,
						fontWeight: 650
					},
					children: "One homepage for generation, crew, NLDC, frequency and PSP comparison views."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					display: "grid",
					gridTemplateColumns: {
						xs: "1fr",
						lg: "0.9fr 1.2fr 1.1fr"
					},
					gap: 2.5,
					alignItems: "start"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
						title: "Generation Snapshot",
						subtitle: "Live operating snapshot",
						icon: Zap,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								display: "grid",
								gap: 1
							},
							children: generationRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "grid",
									gridTemplateColumns: "32px minmax(0,1fr) auto",
									gap: 1.2,
									alignItems: "center",
									py: .8,
									borderBottom: "1px solid #EEF2F7"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											width: 32,
											height: 32,
											borderRadius: "12px",
											display: "grid",
											placeItems: "center",
											color: row.color,
											background: `${row.color}14`
										},
										children: row.icon
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 13,
											fontWeight: 850,
											color: "#334155"
										},
										children: row.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 13,
											fontWeight: 950,
											color: row.color,
											whiteSpace: "nowrap"
										},
										children: [
											fmt(row.value),
											" ",
											row.unit
										]
									})
								]
							}, row.label))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
						title: "Crew Management Dashboard",
						subtitle: "Today duty assignments",
						icon: ShieldCheck,
						action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "flex",
								gap: .75,
								flexWrap: "wrap"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 14 }),
								onClick: () => setTomorrowDutyOpen(true),
								sx: {
									textTransform: "none",
									fontWeight: 850
								},
								children: "Tomorrow duty"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								variant: "outlined",
								href: "/crew/calendar",
								sx: {
									textTransform: "none",
									fontWeight: 850
								},
								children: "Crew calendar"
							})]
						}),
						children: [
							[
								"Morning",
								"Evening",
								"Night"
							].map((shift) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: { mb: 1.5 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 13,
										fontWeight: 900,
										color: "#0F172A",
										mb: .75
									},
									children: shift
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										display: "flex",
										flexWrap: "wrap",
										gap: .75
									},
									children: (duty.today?.[shift] || []).map((person, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											px: 1.2,
											py: .7,
											borderRadius: "999px",
											background: person?.isSIC ? "linear-gradient(135deg,#0057B7,#0F6FDB)" : "#EEF2FF",
											color: person?.isSIC ? "#fff" : "#334155",
											fontSize: 12,
											fontWeight: 800,
											border: person?.isSIC ? "1px solid rgba(255,255,255,0.2)" : "1px solid #D7E4F6"
										},
										children: person?.isSIC ? `SIC ${person.name}` : person?.name || "-"
									}, `${shift}-${idx}`))
								})]
							}, shift)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								role: "button",
								tabIndex: 0,
								onClick: () => setTomorrowDutyOpen(true),
								onKeyDown: (event) => {
									if (event.key === "Enter" || event.key === " ") setTomorrowDutyOpen(true);
								},
								sx: {
									display: "flex",
									justifyContent: "space-between",
									mt: 2,
									pt: 1.5,
									borderTop: "1px solid #EEF2F7",
									color: "#0057B7",
									fontSize: 12,
									fontWeight: 850,
									cursor: "pointer"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tomorrow duty snapshot" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DutyNotificationBoard, { limit: 2 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
								open: tomorrowDutyOpen,
								onClose: () => setTomorrowDutyOpen(false),
								fullWidth: true,
								maxWidth: "sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
										sx: { fontWeight: 900 },
										children: "Tomorrow duty list"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
										dividers: true,
										children: [
											"Morning",
											"Evening",
											"Night"
										].map((shift, shiftIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
											shiftIndex > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, { sx: { my: 1.5 } }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													mb: .8,
													fontSize: 15,
													fontWeight: 900,
													color: shift === "Morning" ? "#15803D" : shift === "Evening" ? "#B45309" : "#1E40AF"
												},
												children: shift
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
												sx: {
													display: "flex",
													flexWrap: "wrap",
													gap: .75
												},
												children: (duty.tomorrow?.[shift] || []).length ? (duty.tomorrow?.[shift] || []).map((person, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
													sx: {
														px: 1.1,
														py: .65,
														borderRadius: 2,
														background: person?.isSIC ? "#DBEAFE" : "#F1F5F9",
														color: "#0F172A",
														fontSize: 12,
														fontWeight: 800
													},
													children: [person?.isSIC ? "SIC · " : "", person?.name || person?.employeeId || "-"]
												}, `${shift}-tomorrow-${person.employeeId || index}`)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 12,
														color: "#94A3B8"
													},
													children: "No duty assigned."
												})
											})
										] }, shift))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: () => setTomorrowDutyOpen(false),
										children: "Close"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										href: "/crew/calendar",
										variant: "contained",
										children: "Open calendar"
									})] })
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
						title: "NLDC Data",
						subtitle: "Last Day Demand trend & frequency Stat",
						icon: TrendingUp,
						action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: "outlined",
							href: "/psp-dashboard",
							sx: {
								borderRadius: "999px",
								textTransform: "none",
								fontWeight: 800
							},
							children: "Open PSP Dashboard"
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								display: "grid",
								gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
								gap: 1
							},
							children: nldcCards.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									p: 1.2,
									borderRadius: "18px",
									border: "1px solid #D7E4F6",
									background: "#fff"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 11,
											fontWeight: 900,
											color: "#334155",
											mb: .5
										},
										children: item.label || item.key || "Region"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 18,
											fontWeight: 950,
											color: "#0057B7"
										},
										children: [fmt(item?.max?.value ?? pick(item, [
											"value",
											"max_demand",
											"demand",
											"peak"
										], 0)), " MW"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 10,
											fontWeight: 700,
											color: "#64748B",
											mt: .4
										},
										children: [item?.max?.date, item?.max?.time].filter(Boolean).join(" | ") || pick(item, [
											"date",
											"max_date",
											"time",
											"max_time"
										], "-")
									})
								]
							}, item.key || item.label || index))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: { mt: 2 },
							children: frequencyCheck ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PSPFrequencyCheckTiles, {
								data: frequencyCheck,
								onOpenTrend: () => window.location.assign("/psp-dashboard")
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									p: 2,
									borderRadius: "18px",
									border: "1px dashed #B8CCE3",
									textAlign: "center",
									color: "#64748B",
									fontSize: 13
								},
								children: "Loading frequency check..."
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "PSP State-wise Demand & Energy Comparison",
				subtitle: "Yesterday is plotted on the same line as the so far highest record for each state.",
				icon: Activity,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						display: "grid",
						gridTemplateColumns: {
							xs: "1fr",
							xl: "1fr 1fr"
						},
						gap: 2
					},
					children: [{
						key: "demand",
						title: "State-wise Demand",
						dailyKey: "daily_demand",
						highKey: "all_time_demand",
						unit: "MW"
					}, {
						key: "energy",
						title: "State-wise Energy",
						dailyKey: "daily_energy",
						highKey: "all_time_energy",
						unit: "MU"
					}].map((panel) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							p: 2,
							borderRadius: "18px",
							border: "1px solid #D7E4F6",
							background: "#fff"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								mb: 1.5
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 15,
									fontWeight: 900,
									color: "#0F172A"
								},
								children: panel.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11.5,
									color: "#64748B",
									fontWeight: 650
								},
								children: "Full bar = so far highest, filled bar = yesterday"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									fontWeight: 900,
									color: "#0057B7"
								},
								children: panel.unit
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								display: "grid",
								gap: 1.05,
								maxHeight: 380,
								overflow: "auto",
								pr: .5
							},
							children: powerPositionRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PSPComparisonBar, {
								state: row.constituent,
								daily: Number(row?.[panel.dailyKey] || 0),
								high: Number(row?.[panel.highKey] || 0),
								unit: panel.unit,
								metric: panel.key === "demand" ? "Demand" : "Energy",
								dailyDate: row.daily_date || row.daily_energy_date,
								dailyTime: panel.key === "demand" ? row.daily_demand_time : null,
								highDate: panel.key === "demand" ? row.all_time_demand_date : row.all_time_energy_date,
								highTime: panel.key === "demand" ? row.all_time_demand_time : null,
								labelWidth: "96px"
							}, `${panel.key}-${row.constituent}`))
						})]
					}, panel.key))
				})
			})
		]
	}) });
}
export { HomePage as default };
