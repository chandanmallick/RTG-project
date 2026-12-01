import { F as Activity, Jn as __toESM, Jt as Paper, Nt as Chip, St as Box, T as Database, Un as require_react, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, c as Zap, d as TrendingUp, g as RefreshCw, n as AppShell, s as useAuth, ut as FormControlLabel, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Switch } from "./Switch-5KtoXvbI.js";
import { t as Upload } from "./upload-BQ0L8iRZ.js";
import { t as Area } from "./Area-CRPxiU9d.js";
import { i as Legend, r as CartesianGrid, t as YAxis } from "./YAxis-Ba2J415H.js";
import { t as ComposedChart } from "./ComposedChart-Cnl4zcIw.js";
import { t as Line } from "./Line-BvxH0u2Z.js";
import { $ as Tooltip, In as ResponsiveContainer, l as XAxis } from "./CartesianChart-uV0Y__RL.js";
import { t as API } from "./api-vfkz3Qb2.js";
import { i as CHART_TOOLTIP_PROPS, r as CHART_GRID_PROPS, t as CHART_AXIS_PROPS } from "./chartTheme-kHqWcmxv.js";
// src/pages/NLDCPlots.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SERIES = [
	{
		key: "thermal",
		label: "Thermal",
		color: "#DC2626"
	},
	{
		key: "hydro",
		label: "Hydro",
		color: "#0057B7"
	},
	{
		key: "wind",
		label: "Wind",
		color: "#008645"
	},
	{
		key: "solar",
		label: "Solar",
		color: "#FFB300"
	},
	{
		key: "gas",
		label: "Gas",
		color: "#64748B"
	},
	{
		key: "nuclear",
		label: "Nuclear",
		color: "#7C3AED"
	}
];
var formatMw = (value) => value === null || value === void 0 ? "—" : `${Number(value).toLocaleString("en-IN", { maximumFractionDigits: 0 })} MW`;
var displayTimestamp = (value) => value ? value.replace("T", " ").slice(0, 16) : "—";
function PlotCard({ title, subtitle, action, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			border: "1px solid #CFE0F6",
			borderRadius: 3,
			overflow: "hidden",
			bgcolor: "#fff"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				px: 2.25,
				py: 1.5,
				borderBottom: "1px solid #E2E8F0",
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: 2
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					color: "#08103A",
					fontSize: 17,
					fontWeight: 900
				},
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					color: "#64748B",
					fontSize: 11.5,
					mt: .2
				},
				children: subtitle
			})] }), action]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: {
				p: {
					xs: 1,
					md: 2
				},
				height: {
					xs: 330,
					md: 420
				}
			},
			children
		})]
	});
}
function NLDCPlots() {
	const { user } = useAuth();
	const canWrite = Boolean(user?.permissions?.nldc_plots?.write);
	const fileInputRef = (0, import_react.useRef)(null);
	const [dates, setDates] = (0, import_react.useState)([]);
	const [selectedDate, setSelectedDate] = (0, import_react.useState)("");
	const [document, setDocument] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [onlyDemand, setOnlyDemand] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)({
		type: "",
		text: ""
	});
	const loadDates = (0, import_react.useCallback)(async (preferredDate = "") => {
		const available = (await API.getIndiaOneMinuteDates()).dates || [];
		setDates(available);
		const nextDate = preferredDate && available.some((item) => item.date === preferredDate) ? preferredDate : selectedDate && available.some((item) => item.date === selectedDate) ? selectedDate : available[0]?.date || "";
		setSelectedDate(nextDate);
		return nextDate;
	}, [selectedDate]);
	const loadData = (0, import_react.useCallback)(async (dataDate) => {
		if (!dataDate) {
			setDocument(null);
			setLoading(false);
			return;
		}
		setLoading(true);
		try {
			const response = await API.getIndiaOneMinuteData(dataDate);
			setDocument(response.data || null);
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || "Unable to load NLDC plot data."
			});
		} finally {
			setLoading(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		loadDates().then(loadData).catch((error) => {
			setLoading(false);
			setMessage({
				type: "error",
				text: error.response?.data?.detail || "Unable to load saved NLDC dates."
			});
		});
	}, []);
	(0, import_react.useEffect)(() => {
		if (selectedDate) loadData(selectedDate);
	}, [selectedDate, loadData]);
	const handleUpload = async (event) => {
		const file = event.target.files?.[0];
		event.target.value = "";
		if (!file) return;
		setUploading(true);
		setMessage({
			type: "",
			text: ""
		});
		try {
			const saved = (await API.uploadIndiaOneMinuteData(file)).saved_dates || [];
			const preferred = saved[saved.length - 1]?.date || "";
			const nextDate = await loadDates(preferred);
			await loadData(nextDate);
			setMessage({
				type: "success",
				text: `${saved.length} day${saved.length === 1 ? "" : "s"} saved from ${file.name}. Existing dates were replaced.`
			});
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || "Unable to process the SCADA workbook."
			});
		} finally {
			setUploading(false);
		}
	};
	const chartRows = (0, import_react.useMemo)(() => (document?.samples || []).map((sample, index) => ({
		...sample,
		label: sample.time,
		showTick: index % 120 === 0 ? sample.time : ""
	})), [document]);
	const populatedGeneration = SERIES.filter((series) => document?.fields?.includes(series.key));
	const latest = chartRows[chartRows.length - 1];
	const demandValues = chartRows.map((row) => row.india_demand).filter(Number.isFinite);
	const peakDemand = demandValues.length ? Math.max(...demandValues) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				borderRadius: 3,
				color: "#fff",
				px: {
					xs: 2,
					md: 3
				},
				py: 2,
				background: "linear-gradient(110deg, #08103A 0%, #0057B7 62%, #0F8BD7 100%)",
				boxShadow: "0 12px 28px rgba(0, 87, 183, 0.18)",
				display: "flex",
				alignItems: {
					xs: "stretch",
					md: "center"
				},
				justifyContent: "space-between",
				flexDirection: {
					xs: "column",
					md: "row"
				},
				gap: 2
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 13 }),
					label: "MIS · NLDC DATA",
					size: "small",
					sx: {
						color: "#fff",
						border: "1px solid rgba(255,255,255,.45)",
						bgcolor: "rgba(255,255,255,.10)",
						fontWeight: 900
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: .8,
						fontSize: {
							xs: 22,
							md: 27
						},
						fontWeight: 950,
						letterSpacing: "-.02em"
					},
					children: "NLDC All India One-Minute Plots"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: .25,
						fontSize: 12,
						opacity: .9
					},
					children: "Demand and source-wise generation retained from Morning SCADA processing."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					sm: "row"
				},
				spacing: 1,
				alignItems: "center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						type: "date",
						size: "small",
						value: selectedDate,
						onChange: (event) => setSelectedDate(event.target.value),
						inputProps: {
							min: dates[dates.length - 1]?.date,
							max: dates[0]?.date
						},
						sx: {
							width: 175,
							bgcolor: "#fff",
							borderRadius: 1.5,
							"& .MuiOutlinedInput-root": { fontWeight: 800 }
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outlined",
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }),
						onClick: () => loadData(selectedDate),
						sx: {
							color: "#fff",
							borderColor: "rgba(255,255,255,.75)",
							fontWeight: 900
						},
						children: "Refresh"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: fileInputRef,
						hidden: true,
						type: "file",
						accept: ".xlsx,.xlsm",
						onChange: handleUpload
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						startIcon: uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
							size: 15,
							color: "inherit"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 16 }),
						onClick: () => fileInputRef.current?.click(),
						disabled: !canWrite || uploading,
						sx: {
							bgcolor: "#fff",
							color: "#0057B7",
							fontWeight: 900,
							"&:hover": { bgcolor: "#EAF2FF" }
						},
						children: "Upload SCADA"
					})
				]
			})]
		}),
		message.text && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
			severity: message.type || "info",
			onClose: () => setMessage({
				type: "",
				text: ""
			}),
			children: message.text
		}),
		loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
			elevation: 0,
			sx: {
				minHeight: 360,
				display: "grid",
				placeItems: "center",
				border: "1px solid #CFE0F6",
				borderRadius: 3
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
		}) : !document ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
			elevation: 0,
			sx: {
				py: 8,
				textAlign: "center",
				border: "1px solid #CFE0F6",
				borderRadius: 3
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {
					size: 38,
					color: "#7A96B8"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: 1,
						color: "#08103A",
						fontWeight: 900
					},
					children: "No one-minute data saved for this date"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: .4,
						color: "#64748B",
						fontSize: 12
					},
					children: "Prepare the Morning DSO report, or use Upload SCADA as a fallback."
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					display: "grid",
					gridTemplateColumns: {
						xs: "1fr",
						sm: "repeat(2, 1fr)",
						lg: "repeat(4, 1fr)"
					},
					gap: 1.5
				},
				children: [
					[
						"Coverage",
						`${displayTimestamp(document.coverage_start).slice(11)}–${displayTimestamp(document.coverage_end).slice(11)}`,
						Database
					],
					[
						"Samples",
						Number(document.sample_count || 0).toLocaleString("en-IN"),
						Activity
					],
					[
						"Peak demand",
						formatMw(peakDemand),
						TrendingUp
					],
					[
						"Latest demand",
						formatMw(latest?.india_demand),
						Zap
					]
				].map(([label, value, Icon]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
					elevation: 0,
					sx: {
						p: 1.75,
						border: "1px solid #CFE0F6",
						borderRadius: 3
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1.2,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								width: 34,
								height: 34,
								display: "grid",
								placeItems: "center",
								borderRadius: 2,
								bgcolor: "#EAF2FF",
								color: "#0057B7"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 18 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#64748B",
								fontSize: 10.5,
								fontWeight: 800
							},
							children: label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#08103A",
								fontSize: 16,
								fontWeight: 950
							},
							children: value
						})] })]
					})
				}, label))
			}),
			!document.is_complete_day && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
				severity: "info",
				children: [
					"Partial day saved through ",
					displayTimestamp(document.coverage_end),
					". It will be replaced when the next Morning workbook supplies the complete day."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlotCard, {
				title: "All India Demand & Generation Mix",
				subtitle: `${selectedDate} · generation sources are stacked areas; demand is overlaid as a line`,
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
					control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						checked: onlyDemand,
						onChange: (event) => setOnlyDemand(event.target.checked),
						color: "primary"
					}),
					label: "Only Demand",
					sx: {
						m: 0,
						px: 1.1,
						py: .2,
						border: "1px solid #CFE0F6",
						borderRadius: 2,
						whiteSpace: "nowrap",
						"& .MuiFormControlLabel-label": {
							color: "#0057B7",
							fontSize: 12,
							fontWeight: 900
						}
					}
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: "100%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ComposedChart, {
						data: chartRows,
						margin: {
							top: 12,
							right: 26,
							left: 18,
							bottom: 8
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: populatedGeneration.map((series) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: `nldc-${series.key}`,
								x1: "0",
								y1: "0",
								x2: "0",
								y2: "1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: series.color,
									stopOpacity: .92
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: series.color,
									stopOpacity: .62
								})]
							}, series.key)) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { ...CHART_GRID_PROPS }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "showTick",
								interval: 0,
								...CHART_AXIS_PROPS
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								tickFormatter: (value) => Number(value).toLocaleString("en-IN"),
								width: 72,
								domain: onlyDemand ? [(minimum) => Math.floor(minimum * .98), (maximum) => Math.ceil(maximum * 1.02)] : [0, "auto"],
								...CHART_AXIS_PROPS
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
								...CHART_TOOLTIP_PROPS,
								labelFormatter: (_, payload) => payload?.[0]?.payload?.time || "",
								formatter: (value, name) => [formatMw(value), name]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
							!onlyDemand && populatedGeneration.map((series) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
								type: "monotone",
								dataKey: series.key,
								name: series.label,
								stackId: "generation",
								stroke: series.color,
								strokeWidth: .8,
								fill: `url(#nldc-${series.key})`,
								connectNulls: true
							}, series.key)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
								type: "monotone",
								dataKey: "india_demand",
								name: "All India Demand",
								stroke: "#08103A",
								strokeWidth: 3,
								dot: false,
								connectNulls: true
							})
						]
					})
				})
			})
		] })
	] });
}
export { NLDCPlots as default };
