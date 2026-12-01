import { Jn as __toESM, Un as require_react, c as Zap, d as TrendingUp, g as RefreshCw, l as X, m as Search, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
import { t as ChevronRight } from "./chevron-right-BqE9wYS4.js";
import { i as Legend, r as CartesianGrid, t as YAxis } from "./YAxis-Ba2J415H.js";
import { t as Line } from "./Line-BvxH0u2Z.js";
import { t as LineChart } from "./LineChart-CXoW6f9V.js";
import { $ as Tooltip, In as ResponsiveContainer, l as XAxis } from "./CartesianChart-uV0Y__RL.js";
import { t as API } from "./api-vfkz3Qb2.js";
import { t as CalendarInput } from "./CalendarInput-CYi6MMXB.js";
// src/components/VoltageProfileMap.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var MW = 460;
var MH = 490;
var MAP_BOUNDS = {
	minLon: 81.2,
	maxLon: 90,
	minLat: 17.5,
	maxLat: 28.3
};
var gx = (lon) => (lon - MAP_BOUNDS.minLon) / (MAP_BOUNDS.maxLon - MAP_BOUNDS.minLon) * MW;
var gy = (lat) => (MAP_BOUNDS.maxLat - lat) / (MAP_BOUNDS.maxLat - MAP_BOUNDS.minLat) * MH;
var GEO = {
	ALIPURDUAR: [89.53, 26.49],
	BANKA: [86.92, 24.88],
	BARIPADA: [86.72, 21.94],
	BERHAMPORE: [88.25, 24.1],
	BEHRAMPORE: [88.25, 24.1],
	"BIHAR SHARIF": [85.52, 25.2],
	BODHGAYA: [84.99, 24.7],
	BOKARO: [86.15, 23.67],
	CHAIBASA: [85.8, 22.56],
	DURGAPUR: [87.3, 23.5],
	FARAKKA: [87.92, 24.82],
	GODDA: [87.2, 24.8],
	GOKARNA: [88.18, 24.04],
	JAMSHEDPUR: [86.2, 22.8],
	JEENAT: [87.5, 23.9],
	JEYPORE: [82.6, 18.9],
	KODERMA: [85.6, 24.5],
	MAITHON: [86.9, 23.6],
	MIDNAPORE: [87.3, 22.4],
	MUZAFFARPUR: [85.4, 26.1],
	"NEW PURNEA": [87.48, 25.78],
	PATNA: [85.1, 25.6],
	PURNEA: [87.48, 25.78],
	PURNIA: [87.48, 25.78],
	PURULIA: [86.36, 23.33],
	RANGPO: [88.5, 27.2],
	ROURKELA: [84.9, 22.2],
	TEESTA: [88.6, 26.7],
	ANGUL: [85.1, 20.8],
	DARLIPALI: [83.4, 21.5],
	GAYA: [85, 24.8],
	JHARSUGUDA: [84.1, 21.9],
	RANCHI: [85.3, 23.4],
	SASARAM: [84, 25],
	STERLITE: [84.05, 21.9],
	TALCHER: [85.22, 20.95]
};
var resolve = (name) => {
	if (!name || typeof name !== "string") return null;
	const u = name.toUpperCase();
	for (const [k, [lon, lat]] of Object.entries(GEO)) if (u.includes(k)) return {
		x: gx(lon),
		y: gy(lat)
	};
	return null;
};
var shortName = (name) => {
	if (!name || typeof name !== "string") return "";
	return name.replace(/\s*[-–]\s*(400|765)\s*KV\s*/i, "").replace(/_/g, " ").trim();
};
var STATES = [
	{
		id: "ODISHA",
		label: "Odisha",
		lx: gx(84.8),
		ly: gy(19.8),
		fill: "rgba(20,184,166,0.13)",
		stroke: "rgba(20,184,166,0.65)",
		d: `M ${gx(82.5)},${gy(22.5)} L ${gx(85.5)},${gy(22.5)} L ${gx(86.5)},${gy(22.5)} L ${gx(87)},${gy(22)} L ${gx(87.3)},${gy(21)} L ${gx(87.5)},${gy(19.2)} L ${gx(87)},${gy(18.3)} L ${gx(85)},${gy(18)} L ${gx(83)},${gy(18.3)} L ${gx(82.2)},${gy(19)} L ${gx(82)},${gy(21)} Z`
	},
	{
		id: "JHARKHAND",
		label: "Jharkhand",
		lx: gx(85.3),
		ly: gy(23.7),
		fill: "rgba(245,158,11,0.13)",
		stroke: "rgba(245,158,11,0.65)",
		d: `M ${gx(83)},${gy(22.5)} L ${gx(83)},${gy(24.5)} L ${gx(84.5)},${gy(25)} L ${gx(86)},${gy(25.3)} L ${gx(87.5)},${gy(24.5)} L ${gx(87)},${gy(23.5)} L ${gx(86.5)},${gy(22.5)} L ${gx(85.5)},${gy(22.5)} L ${gx(83)},${gy(22.5)} Z`
	},
	{
		id: "WEST_BENGAL",
		label: "West Bengal",
		lx: gx(88.1),
		ly: gy(24),
		fill: "rgba(139,92,246,0.13)",
		stroke: "rgba(139,92,246,0.65)",
		d: `M ${gx(86.5)},${gy(22.5)} L ${gx(87)},${gy(22)} L ${gx(88.5)},${gy(22.2)} L ${gx(88.8)},${gy(22.8)} L ${gx(88.5)},${gy(24)} L ${gx(88.3)},${gy(24.8)} L ${gx(88.5)},${gy(26.5)} L ${gx(89.2)},${gy(27)} L ${gx(89)},${gy(27.5)} L ${gx(88.4)},${gy(27.5)} L ${gx(88)},${gy(27)} L ${gx(87.5)},${gy(26.5)} L ${gx(87.3)},${gy(25)} L ${gx(87.5)},${gy(24.5)} L ${gx(87)},${gy(23.5)} Z`
	},
	{
		id: "BIHAR",
		label: "Bihar",
		lx: gx(85.5),
		ly: gy(26.2),
		fill: "rgba(59,130,246,0.13)",
		stroke: "rgba(59,130,246,0.65)",
		d: `M ${gx(83)},${gy(24.5)} L ${gx(87.5)},${gy(24.5)} L ${gx(87.5)},${gy(26.5)} L ${gx(88)},${gy(27)} L ${gx(87)},${gy(27.5)} L ${gx(85)},${gy(27.5)} L ${gx(83)},${gy(27)} Z`
	},
	{
		id: "SIKKIM",
		label: "Sikkim",
		lx: gx(88.5),
		ly: gy(27.5),
		fill: "rgba(16,185,129,0.2)",
		stroke: "rgba(16,185,129,0.65)",
		d: `M ${gx(88)},${gy(27)} L ${gx(88.4)},${gy(27.5)} L ${gx(89)},${gy(27.5)} L ${gx(89.2)},${gy(27)} Z`
	}
];
var STATE_GEOJSON_FILES = [
	{
		id: "ODISHA",
		label: "Odisha",
		file: "Odisha.geojson",
		lx: gx(84.8),
		ly: gy(19.8),
		fill: "rgba(20,184,166,0.13)",
		stroke: "rgba(20,184,166,0.72)"
	},
	{
		id: "JHARKHAND",
		label: "Jharkhand",
		file: "Jharkhand.geojson",
		lx: gx(85.3),
		ly: gy(23.7),
		fill: "rgba(245,158,11,0.13)",
		stroke: "rgba(245,158,11,0.72)"
	},
	{
		id: "WEST_BENGAL",
		label: "West Bengal",
		file: "WestBengal.geojson",
		lx: gx(88.1),
		ly: gy(24),
		fill: "rgba(139,92,246,0.13)",
		stroke: "rgba(139,92,246,0.72)"
	},
	{
		id: "BIHAR",
		label: "Bihar",
		file: "Bihar.geojson",
		lx: gx(85.5),
		ly: gy(26.2),
		fill: "rgba(59,130,246,0.13)",
		stroke: "rgba(59,130,246,0.72)"
	},
	{
		id: "SIKKIM",
		label: "Sikkim",
		file: "Sikkim.geojson",
		lx: gx(88.5),
		ly: gy(27.5),
		fill: "rgba(16,185,129,0.2)",
		stroke: "rgba(16,185,129,0.72)"
	}
];
var ringToPath = (ring = []) => {
	if (!ring.length) return "";
	return ring.map((coord, idx) => {
		const [lon, lat] = coord;
		return `${idx === 0 ? "M" : "L"} ${gx(Number(lon)).toFixed(2)},${gy(Number(lat)).toFixed(2)}`;
	}).join(" ") + " Z";
};
var geometryToPath = (geometry) => {
	if (!geometry) return "";
	if (geometry.type === "Polygon") return (geometry.coordinates || []).map(ringToPath).join(" ");
	if (geometry.type === "MultiPolygon") return (geometry.coordinates || []).map((polygon) => polygon.map(ringToPath).join(" ")).join(" ");
	if (geometry.type === "GeometryCollection") return (geometry.geometries || []).map(geometryToPath).join(" ");
	return "";
};
var geoJsonToPath = (geojson) => {
	if (!geojson) return "";
	return (geojson.type === "FeatureCollection" ? geojson.features || [] : geojson.type === "Feature" ? [geojson] : [{ geometry: geojson }]).map((feature) => geometryToPath(feature.geometry)).filter(Boolean).join(" ");
};
var SC = {
	normal: "#10B981",
	high: "#F59E0B",
	low: "#EF4444",
	offline: "#64748B"
};
var STATUS_LABEL = {
	normal: "Normal",
	high: "High Voltage",
	low: "Low Voltage",
	offline: "Offline"
};
var todayIso = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
var addDays = (dateStr, days) => {
	const dt = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
	dt.setDate(dt.getDate() + days);
	return dt.toISOString().slice(0, 10);
};
var formatDate = (dateStr) => {
	if (!dateStr) return "-";
	const dt = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
	if (Number.isNaN(dt.getTime())) return dateStr;
	return dt.toLocaleDateString("en-IN", {
		day: "2-digit",
		month: "short"
	});
};
var formatKv = (value) => {
	const parsed = Number(value);
	if (!Number.isFinite(parsed)) return "-";
	return parsed.toLocaleString("en-IN", { maximumFractionDigits: 2 });
};
function VoltageProfileMap({ voltageData, voltageLoading }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [trendOpen, setTrendOpen] = (0, import_react.useState)(false);
	const [trendLoading, setTrendLoading] = (0, import_react.useState)(false);
	const [trendError, setTrendError] = (0, import_react.useState)("");
	const [trendData, setTrendData] = (0, import_react.useState)(null);
	const [trendStartDate, setTrendStartDate] = (0, import_react.useState)(addDays(todayIso(), -14));
	const [trendEndDate, setTrendEndDate] = (0, import_react.useState)(addDays(todayIso(), -1));
	const [selectedTrendStations, setSelectedTrendStations] = (0, import_react.useState)([]);
	const [trendStationDropdownOpen, setTrendStationDropdownOpen] = (0, import_react.useState)(false);
	const [sel, setSel] = (0, import_react.useState)(null);
	const [lvl, setLvl] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	const [stateBoundaries, setStateBoundaries] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		let active = true;
		Promise.all(STATE_GEOJSON_FILES.map(async (state) => {
			const res = await fetch(`/geodata/${state.file}`);
			if (!res.ok) throw new Error(`Failed to load ${state.file}`);
			const geojson = await res.json();
			return {
				...state,
				d: geoJsonToPath(geojson)
			};
		})).then((items) => {
			if (active) setStateBoundaries(items.filter((item) => item.d));
		}).catch((err) => {
			console.warn("Falling back to simplified ER state map:", err);
			if (active) setStateBoundaries([]);
		});
		return () => {
			active = false;
		};
	}, []);
	const mapStates = stateBoundaries.length ? stateBoundaries : STATES;
	const stations = (0, import_react.useMemo)(() => {
		if (!voltageData?.has_data) return [];
		const raw = [...voltageData.kv400 || [], ...voltageData.kv765 || []];
		const placed = {};
		return raw.map((s) => {
			const c = Number.isFinite(Number(s.lat)) && Number.isFinite(Number(s.lng)) ? {
				x: gx(Number(s.lng)),
				y: gy(Number(s.lat))
			} : resolve(s.name);
			if (!c) return null;
			const key = `${Math.round(c.x / 10)}_${Math.round(c.y / 10)}`;
			const n = placed[key] ?? 0;
			placed[key] = n + 1;
			return {
				...s,
				mx: c.x + n * 10,
				my: c.y + n * 7
			};
		}).filter(Boolean);
	}, [voltageData]);
	const visible = (0, import_react.useMemo)(() => {
		const needle = query.trim().toUpperCase();
		return stations.filter((s) => {
			const matchesLevel = lvl === "all" || s.level === lvl;
			const haystack = `${s.name || ""} ${s.state || ""} ${s.level || ""}`.toUpperCase();
			return matchesLevel && (!needle || haystack.includes(needle));
		});
	}, [
		stations,
		lvl,
		query
	]);
	const sum = (0, import_react.useMemo)(() => {
		const o = {
			normal: 0,
			high: 0,
			low: 0,
			offline: 0,
			total: 0
		};
		stations.forEach((s) => {
			o[s.status] = (o[s.status] || 0) + 1;
			o.total += 1;
		});
		return o;
	}, [stations]);
	const trendStationOptions = (0, import_react.useMemo)(() => {
		const fromApi = trendData?.stations || [];
		if (fromApi.length) return fromApi;
		return stations.map((station) => ({
			key: `${station.level}:${station.station_key || station.name}`,
			name: station.name,
			level: station.level
		})).sort((a, b) => `${a.level}-${a.name}`.localeCompare(`${b.level}-${b.name}`));
	}, [stations, trendData]);
	const selectedTrendSet = (0, import_react.useMemo)(() => new Set(selectedTrendStations), [selectedTrendStations]);
	const trendChart = (0, import_react.useMemo)(() => {
		const dateMap = {};
		const stationMeta = {};
		(trendData?.rows || []).forEach((row) => {
			const key = row.station_key;
			if (selectedTrendSet.size && !selectedTrendSet.has(key)) return;
			stationMeta[key] = {
				name: row.name,
				level: row.level
			};
			dateMap[row.date] = dateMap[row.date] || { date: row.date };
			dateMap[row.date][`${key}__min`] = row.min_voltage;
			dateMap[row.date][`${key}__max`] = row.max_voltage;
		});
		return {
			rows: Object.values(dateMap).sort((a, b) => String(a.date).localeCompare(String(b.date))),
			stations: Object.entries(stationMeta).map(([key, meta]) => ({
				key,
				...meta
			}))
		};
	}, [selectedTrendSet, trendData]);
	const trendYAxisDomain = (0, import_react.useMemo)(() => {
		const values = [];
		const levels = /* @__PURE__ */ new Set();
		trendChart.stations.forEach((station) => levels.add(station.level));
		trendChart.rows.forEach((row) => {
			trendChart.stations.forEach((station) => {
				const minValue = Number(row[`${station.key}__min`]);
				const maxValue = Number(row[`${station.key}__max`]);
				if (Number.isFinite(minValue)) values.push(minValue);
				if (Number.isFinite(maxValue)) values.push(maxValue);
			});
		});
		if (!values.length) return ["auto", "auto"];
		const dataMin = Math.min(...values);
		const dataMax = Math.max(...values);
		if (levels.size === 1) {
			const level = Array.from(levels)[0];
			const nominal = level === "765kV" ? 765 : 400;
			const spread = Math.max(Math.abs(dataMin - nominal), Math.abs(dataMax - nominal), level === "765kV" ? 20 : 10);
			const padded = Math.ceil((spread + 5) / 5) * 5;
			return [nominal - padded, nominal + padded];
		}
		return [Math.floor((dataMin - 10) / 10) * 10, Math.ceil((dataMax + 10) / 10) * 10];
	}, [trendChart]);
	const trendColors = [
		"#2563EB",
		"#DC2626",
		"#059669",
		"#D97706",
		"#7C3AED",
		"#0891B2",
		"#DB2777",
		"#64748B"
	];
	const toggleTrendStation = (key) => {
		setSelectedTrendStations((prev) => {
			if (prev.includes(key)) return prev.filter((item) => item !== key);
			return [...prev, key];
		});
	};
	const loadVoltageTrend = async (start = trendStartDate, end = trendEndDate, stationKeys = selectedTrendStations) => {
		try {
			setTrendLoading(true);
			setTrendError("");
			const res = await API.getPspVoltageProfileTrend(start, end, stationKeys);
			if (!res.success) throw new Error(res.message || "Unable to load voltage trend");
			setTrendData(res);
			if (!stationKeys.length && res.selected?.length) setSelectedTrendStations(res.selected);
		} catch (err) {
			console.error("Error loading voltage profile trend:", err);
			setTrendError(err.message || "Unable to load voltage trend.");
		} finally {
			setTrendLoading(false);
		}
	};
	const openTrendModal = (event) => {
		event?.stopPropagation();
		const end = voltageData?.date || todayIso();
		const start = addDays(end, -14);
		const defaults = stations.slice(0, 4).map((station) => `${station.level}:${station.station_key || station.name}`);
		setTrendEndDate(end);
		setTrendStartDate(start);
		setSelectedTrendStations(defaults);
		setTrendOpen(true);
		loadVoltageTrend(start, end, defaults);
	};
	const TILE_STATS = [
		{
			k: "normal",
			c: "#10B981",
			icon: "✓",
			label: "Normal"
		},
		{
			k: "high",
			c: "#F59E0B",
			icon: "▲",
			label: "High V"
		},
		{
			k: "low",
			c: "#EF4444",
			icon: "▼",
			label: "Low V"
		},
		{
			k: "offline",
			c: "#94A3B8",
			icon: "–",
			label: "Offline"
		}
	];
	const Node = ({ s }) => {
		const clr = SC[s.status] || SC.normal;
		const is765 = s.level === "765kV";
		const r = is765 ? 7 : 5;
		const isSel = sel?.station_key === s.station_key && sel?.level === s.level;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			style: { cursor: "pointer" },
			onClick: (e) => {
				e.stopPropagation();
				setSel(isSel ? null : s);
			},
			children: [
				is765 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: s.mx,
					cy: s.my,
					r: r + 5,
					fill: "none",
					stroke: clr,
					strokeWidth: "1",
					opacity: "0.3"
				}),
				isSel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: s.mx,
					cy: s.my,
					r: r + 10,
					fill: "none",
					stroke: clr,
					strokeWidth: "2.5",
					opacity: "0.55"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: s.mx,
					cy: s.my,
					r: r + 2,
					fill: clr,
					opacity: "0.2",
					filter: "url(#halo)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: s.mx,
					cy: s.my,
					r,
					fill: clr,
					opacity: s.status === "offline" ? .45 : .95,
					filter: "url(#halo)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: s.mx,
					cy: s.my,
					r: r - 2.5,
					fill: "rgba(255,255,255,0.32)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: s.mx,
					y: s.my - r - 4,
					fill: "rgba(255,255,255,0.85)",
					fontSize: "7",
					textAnchor: "middle",
					fontWeight: "600",
					style: { pointerEvents: "none" },
					children: shortName(s.name)
				})
			]
		}, `${s.station_key}-${s.level}`);
	};
	const DetailPanel = () => {
		if (!sel) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: {
				color: "#475569",
				fontSize: "0.61rem",
				fontWeight: 700,
				textTransform: "uppercase",
				letterSpacing: "0.5px",
				marginBottom: "8px"
			},
			children: [
				"Substations (",
				visible.length,
				")"
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "3px",
				maxHeight: "62vh",
				overflowY: "auto"
			},
			children: visible.map((s) => {
				const clr = SC[s.status] || SC.normal;
				const isSel = sel?.station_key === s.station_key && sel?.level === s.level;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setSel(s),
					style: {
						display: "flex",
						alignItems: "center",
						gap: "7px",
						background: isSel ? `${clr}18` : "rgba(255,255,255,0.035)",
						border: `1px solid ${isSel ? clr + "55" : "rgba(255,255,255,0.07)"}`,
						borderRadius: "8px",
						padding: "6px 9px",
						cursor: "pointer",
						textAlign: "left",
						width: "100%",
						transition: "all 0.15s"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
							width: "8px",
							height: "8px",
							borderRadius: "50%",
							background: clr,
							flexShrink: 0,
							boxShadow: `0 0 6px ${clr}80`
						} }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: {
								color: "#cbd5e1",
								fontSize: "0.7rem",
								flex: 1,
								whiteSpace: "nowrap",
								overflow: "hidden",
								textOverflow: "ellipsis"
							},
							children: shortName(s.name)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: {
								color: "#fff",
								fontSize: "0.58rem",
								fontWeight: 700,
								background: clr + "40",
								borderRadius: "4px",
								padding: "1px 5px",
								flexShrink: 0
							},
							children: s.level
						})
					]
				}, `${s.station_key}-${s.level}`);
			})
		})] });
		const clr = SC[sel.status] || SC.normal;
		const bands = [
			{
				l: sel.volt1,
				v: sel.volt1_value ?? 0
			},
			{
				l: sel.volt2,
				v: sel.volt2_value ?? 0
			},
			{
				l: sel.volt3,
				v: sel.volt3_value ?? 0
			},
			...sel.volt4 && sel.volt4 !== "null" ? [{
				l: sel.volt4,
				v: sel.volt4_value ?? 0
			}] : []
		].filter((b) => b.l);
		const BAND_COLORS = [
			"#EF4444",
			"#10B981",
			"#F59E0B",
			"#6366F1"
		];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setSel(null),
				style: {
					display: "flex",
					alignItems: "center",
					gap: "5px",
					background: "none",
					border: "none",
					color: "#64748B",
					fontSize: "0.7rem",
					cursor: "pointer",
					padding: 0,
					marginBottom: "12px"
				},
				children: "← All stations"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: { marginBottom: "14px" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						color: "#f1f5f9",
						fontWeight: 800,
						fontSize: "0.92rem",
						lineHeight: 1.25,
						marginBottom: "7px"
					},
					children: shortName(sel.name)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						display: "flex",
						gap: "5px",
						flexWrap: "wrap"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: {
								background: clr + "22",
								border: `1px solid ${clr}55`,
								color: clr,
								borderRadius: "6px",
								padding: "2px 9px",
								fontSize: "0.64rem",
								fontWeight: 700
							},
							children: sel.level
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: {
								background: clr,
								color: "#fff",
								borderRadius: "6px",
								padding: "2px 9px",
								fontSize: "0.64rem",
								fontWeight: 700,
								textTransform: "capitalize"
							},
							children: sel.status
						}),
						sel.state && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: {
								background: "rgba(255,255,255,0.06)",
								color: "#CBD5E1",
								borderRadius: "6px",
								padding: "2px 9px",
								fontSize: "0.64rem",
								fontWeight: 700
							},
							children: sel.state
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: {
					display: "flex",
					gap: "7px",
					marginBottom: "14px"
				},
				children: [{
					val: `${sel.min_voltage} kV`,
					sub: `Min · ${sel.min_time}`,
					c: "#EF4444"
				}, {
					val: `${sel.max_voltage} kV`,
					sub: `Max · ${sel.max_time}`,
					c: "#F59E0B"
				}].map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						flex: 1,
						textAlign: "center",
						background: m.c + "12",
						border: `1px solid ${m.c}30`,
						borderRadius: "11px",
						padding: "11px 6px"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: {
							color: m.c,
							fontWeight: 800,
							fontSize: "1.05rem",
							lineHeight: 1
						},
						children: m.val
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: {
							color: "#64748B",
							fontSize: "0.6rem",
							marginTop: "4px"
						},
						children: m.sub
					})]
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: { marginBottom: "14px" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						color: "#475569",
						fontSize: "0.6rem",
						fontWeight: 700,
						textTransform: "uppercase",
						letterSpacing: "0.5px",
						marginBottom: "8px"
					},
					children: "Time in Voltage Bands"
				}), bands.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: { marginBottom: "8px" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							justifyContent: "space-between",
							marginBottom: "3px"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: {
								color: "#64748B",
								fontSize: "0.63rem"
							},
							children: b.l
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							style: {
								color: "#e2e8f0",
								fontSize: "0.63rem",
								fontWeight: 700
							},
							children: [Number(b.v).toFixed(1), "%"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: {
							height: "5px",
							background: "rgba(255,255,255,0.06)",
							borderRadius: "3px",
							overflow: "hidden"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
							height: "100%",
							width: `${Math.min(Number(b.v), 100)}%`,
							background: BAND_COLORS[i % BAND_COLORS.length],
							borderRadius: "3px",
							transition: "width 0.45s ease"
						} })
					})]
				}, i))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					background: clr + "12",
					border: `1px solid ${clr}28`,
					borderRadius: "11px",
					padding: "11px 14px"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					style: {
						color: "#64748B",
						fontSize: "0.7rem",
						fontWeight: 700
					},
					children: "Voltage Dev. Index"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					style: {
						color: clr,
						fontWeight: 800,
						fontSize: "1.15rem"
					},
					children: [Number(sel.deviation_index).toFixed(1), "%"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					marginTop: "10px",
					color: "#64748B",
					fontSize: "0.66rem",
					lineHeight: 1.45
				},
				children: [
					"Location: ",
					sel.lat && sel.lng ? `${Number(sel.lat).toFixed(3)}, ${Number(sel.lng).toFixed(3)}` : "Unresolved",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"Source: ",
					sel.location_source || "Voltage profile"
				]
			})
		] });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "theme-glass-card p-3 h-100 d-flex flex-column",
			style: {
				cursor: voltageLoading ? "default" : "pointer",
				minHeight: "160px",
				userSelect: "none",
				border: "1px solid rgba(245,158,11,0.18)",
				transition: "box-shadow 0.2s"
			},
			onClick: () => {
				if (!voltageLoading && voltageData?.has_data) setOpen(true);
			},
			title: "Click to view ER Voltage Profile Map",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "d-flex align-items-center justify-content-between mb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
						size: 14,
						style: { color: "#F59E0B" }
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						style: {
							fontSize: "0.8rem",
							fontWeight: 700,
							color: "#1e293b"
						},
						children: "ER Voltage Profile"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-center gap-1",
					children: [voltageData?.has_data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "btn btn-sm btn-link p-0 d-flex align-items-center",
						onClick: openTrendModal,
						title: "View max/min voltage trend",
						style: { color: "#F59E0B" },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 14 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
						size: 13,
						className: "text-secondary"
					})]
				})]
			}), voltageLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-grow-1 d-flex align-items-center justify-content-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "spinner-border spinner-border-sm text-warning",
					role: "status"
				})
			}) : !voltageData?.has_data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted mb-0 flex-grow-1 d-flex align-items-center justify-content-center",
				style: { fontSize: "0.72rem" },
				children: "No voltage data available"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-muted mb-2",
					style: { fontSize: "0.61rem" },
					children: [
						voltageData.date,
						" \xA0·\xA0 ",
						sum.total,
						" substations (ER)"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "row g-1 flex-grow-1",
					children: TILE_STATS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2 p-1 text-center h-100",
							style: {
								background: s.c + "18",
								border: `1px solid ${s.c}44`
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									fontSize: "1.15rem",
									fontWeight: 800,
									color: s.c,
									lineHeight: 1.1
								},
								children: sum[s.k] ?? 0
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									fontSize: "0.58rem",
									color: "#6B7280",
									fontWeight: 600
								},
								children: [
									s.icon,
									" ",
									s.label
								]
							})]
						})
					}, s.k))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						marginTop: "8px",
						textAlign: "center",
						fontSize: "0.67rem",
						color: "#F59E0B",
						fontWeight: 700
					},
					children: "View on Map →"
				})
			] })]
		}),
		open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: {
				position: "fixed",
				inset: 0,
				background: "rgba(2,8,24,0.86)",
				backdropFilter: "blur(8px)",
				zIndex: 2e3,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				padding: "12px"
			},
			onClick: (e) => {
				if (e.target === e.currentTarget) {
					setOpen(false);
					setSel(null);
				}
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					background: "linear-gradient(155deg, #0d1117 0%, #111827 100%)",
					border: "1px solid rgba(255,255,255,0.08)",
					borderRadius: "22px",
					width: "100%",
					maxWidth: "1080px",
					maxHeight: "90vh",
					display: "flex",
					flexDirection: "column",
					overflow: "hidden",
					boxShadow: "0 32px 90px rgba(0,0,0,0.9), 0 0 0 1px rgba(245,158,11,0.08)"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							padding: "14px 20px",
							borderBottom: "1px solid rgba(255,255,255,0.07)",
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							flexShrink: 0
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								color: "#f1f5f9",
								fontWeight: 700,
								fontSize: "1rem",
								display: "flex",
								alignItems: "center",
								gap: "8px"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
								size: 15,
								style: { color: "#F59E0B" }
							}), "Eastern Region PSP — Substation Voltage Profile"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								color: "#64748B",
								fontSize: "0.7rem",
								marginTop: "2px"
							},
							children: [
								"Data: ",
								voltageData?.date,
								" \xA0·\xA0 ",
								sum.total,
								" substations \xA0·\xA0",
								visible.length,
								" visible \xA0·\xA0 Click any node for detailed breakdown"
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: "flex",
								gap: "8px",
								alignItems: "center"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: openTrendModal,
									style: {
										background: "rgba(245,158,11,0.14)",
										border: "1px solid rgba(245,158,11,0.35)",
										color: "#FBBF24",
										borderRadius: "8px",
										padding: "6px 10px",
										cursor: "pointer",
										display: "flex",
										alignItems: "center",
										gap: "6px",
										fontSize: "0.72rem",
										fontWeight: 800
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 13 }), "Trend"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: lvl,
									onChange: (e) => {
										setLvl(e.target.value);
										setSel(null);
									},
									style: {
										background: "rgba(255,255,255,0.06)",
										border: "1px solid rgba(255,255,255,0.12)",
										color: "#e2e8f0",
										borderRadius: "8px",
										padding: "5px 10px",
										fontSize: "0.73rem",
										cursor: "pointer",
										outline: "none"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "all",
											style: { background: "#1e293b" },
											children: "All kV Levels"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "400kV",
											style: { background: "#1e293b" },
											children: "400 kV Only"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "765kV",
											style: { background: "#1e293b" },
											children: "765 kV Only"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										height: "31px",
										width: "210px",
										border: "1px solid rgba(255,255,255,0.12)",
										borderRadius: "8px",
										background: "rgba(255,255,255,0.06)",
										display: "flex",
										alignItems: "center",
										gap: "7px",
										padding: "0 9px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
										size: 13,
										style: {
											color: "#94A3B8",
											flexShrink: 0
										}
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: query,
										onChange: (e) => {
											setQuery(e.target.value);
											setSel(null);
										},
										placeholder: "Search substation/state",
										style: {
											border: "none",
											outline: "none",
											background: "transparent",
											color: "#E2E8F0",
											fontSize: "0.72rem",
											minWidth: 0,
											width: "100%"
										}
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => {
										setOpen(false);
										setSel(null);
									},
									style: {
										background: "rgba(255,255,255,0.06)",
										border: "1px solid rgba(255,255,255,0.12)",
										borderRadius: "8px",
										color: "#94A3B8",
										padding: "6px 12px",
										cursor: "pointer",
										display: "flex",
										alignItems: "center"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: {
							padding: "10px 20px",
							borderBottom: "1px solid rgba(255,255,255,0.05)",
							display: "flex",
							gap: "10px",
							flexShrink: 0
						},
						children: [
							{
								k: "normal",
								c: "#10B981",
								label: "Normal"
							},
							{
								k: "high",
								c: "#F59E0B",
								label: "High Voltage"
							},
							{
								k: "low",
								c: "#EF4444",
								label: "Low Voltage"
							},
							{
								k: "offline",
								c: "#64748B",
								label: "Offline"
							}
						].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								flex: 1,
								textAlign: "center",
								background: s.c + "14",
								border: `1px solid ${s.c}30`,
								borderRadius: "10px",
								padding: "7px 8px"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									color: s.c,
									fontWeight: 800,
									fontSize: "1.35rem",
									lineHeight: 1
								},
								children: sum[s.k] ?? 0
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									color: "#94A3B8",
									fontSize: "0.62rem",
									marginTop: "3px",
									fontWeight: 600
								},
								children: s.label
							})]
						}, s.k))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							flex: 1,
							display: "flex",
							overflow: "hidden",
							minHeight: 0
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: {
								flex: 1,
								position: "relative",
								padding: "10px 6px 6px 10px",
								overflow: "hidden"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: `0 0 ${MW} ${MH}`,
								style: {
									width: "100%",
									height: "100%",
									display: "block"
								},
								preserveAspectRatio: "xMidYMid meet",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pattern", {
										id: "vpgrid",
										width: "46",
										height: "47",
										patternUnits: "userSpaceOnUse",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M 46 0 L 0 0 0 47",
											fill: "none",
											stroke: "rgba(255,255,255,0.032)",
											strokeWidth: "0.5"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("filter", {
										id: "halo",
										x: "-60%",
										y: "-60%",
										width: "220%",
										height: "220%",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("feGaussianBlur", {
											stdDeviation: "2.5",
											result: "blur"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("feMerge", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("feMergeNode", { in: "blur" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feMergeNode", { in: "SourceGraphic" })] })]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										width: MW,
										height: MH,
										fill: "url(#vpgrid)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: gx(84),
										y: gy(18.3),
										width: MW - gx(84),
										height: MH - gy(18.3),
										rx: "4",
										fill: "rgba(14,42,86,0.22)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
										x: gx(87.5),
										y: gy(17.9),
										fill: "rgba(80,140,200,0.45)",
										fontSize: "9",
										textAnchor: "middle",
										fontStyle: "italic",
										children: "Bay of Bengal"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: gx(83),
										y1: gy(27.5),
										x2: gx(88.4),
										y2: gy(27.5),
										stroke: "rgba(255,255,255,0.1)",
										strokeWidth: "1",
										strokeDasharray: "4,3"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
										x: gx(85),
										y: gy(27.7),
										fill: "rgba(255,255,255,0.2)",
										fontSize: "8",
										textAnchor: "middle",
										children: "Nepal →"
									}),
									mapStates.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: st.d,
										fill: st.fill,
										stroke: st.stroke,
										strokeWidth: "1.2",
										fillRule: "evenodd",
										strokeLinejoin: "round"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
										x: st.lx,
										y: st.ly,
										fill: "rgba(255,255,255,0.42)",
										fontSize: "9.5",
										textAnchor: "middle",
										fontWeight: "700",
										letterSpacing: "0.3",
										children: st.label
									})] }, st.id)),
									visible.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Node, { s }, `${s.station_key}-${s.level}`))
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								width: "270px",
								flexShrink: 0,
								borderLeft: "1px solid rgba(255,255,255,0.07)",
								padding: "14px 12px",
								overflowY: "auto",
								display: "flex",
								flexDirection: "column",
								gap: "10px"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											color: "#475569",
											fontSize: "0.6rem",
											fontWeight: 700,
											textTransform: "uppercase",
											letterSpacing: "0.5px",
											marginBottom: "7px"
										},
										children: "Legend"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											display: "grid",
											gridTemplateColumns: "1fr 1fr",
											gap: "4px",
											marginBottom: "8px"
										},
										children: Object.entries(SC).map(([k, c]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												display: "flex",
												alignItems: "center",
												gap: "5px"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
												width: "8px",
												height: "8px",
												borderRadius: "50%",
												background: c,
												boxShadow: `0 0 5px ${c}80`,
												flexShrink: 0
											} }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: {
													color: "#94A3B8",
													fontSize: "0.67rem",
													textTransform: "capitalize"
												},
												children: STATUS_LABEL[k]
											})]
										}, k))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											display: "flex",
											flexDirection: "column",
											gap: "4px"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												display: "flex",
												alignItems: "center",
												gap: "7px"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												style: {
													width: "16px",
													height: "16px",
													borderRadius: "50%",
													border: "1.5px solid #94A3B8",
													flexShrink: 0,
													display: "flex",
													alignItems: "center",
													justifyContent: "center"
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
													width: "6px",
													height: "6px",
													borderRadius: "50%",
													background: "#94A3B8"
												} })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: {
													color: "#64748B",
													fontSize: "0.67rem"
												},
												children: "765 kV substation"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												display: "flex",
												alignItems: "center",
												gap: "7px"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
												width: "10px",
												height: "10px",
												borderRadius: "50%",
												background: "#94A3B8",
												flexShrink: 0
											} }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: {
													color: "#64748B",
													fontSize: "0.67rem"
												},
												children: "400 kV substation"
											})]
										})]
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
									height: "1px",
									background: "rgba(255,255,255,0.06)"
								} }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DetailPanel, {})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							padding: "8px 20px",
							borderTop: "1px solid rgba(255,255,255,0.05)",
							display: "flex",
							gap: "14px",
							flexWrap: "wrap",
							alignItems: "center",
							flexShrink: 0
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: {
								color: "#475569",
								fontSize: "0.6rem",
								fontWeight: 700,
								textTransform: "uppercase"
							},
							children: "States:"
						}), mapStates.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: "flex",
								alignItems: "center",
								gap: "4px"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
								width: "12px",
								height: "10px",
								background: st.fill,
								border: `1px solid ${st.stroke}`,
								borderRadius: "2px"
							} }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: {
									color: "#64748B",
									fontSize: "0.65rem"
								},
								children: st.label
							})]
						}, st.id))]
					})
				]
			})
		}),
		trendOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: {
				position: "fixed",
				inset: 0,
				background: "rgba(2,8,24,0.66)",
				backdropFilter: "blur(6px)",
				zIndex: 2300,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				padding: "18px"
			},
			onClick: (event) => {
				if (event.target === event.currentTarget) setTrendOpen(false);
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					width: "min(1180px, 96vw)",
					maxHeight: "90vh",
					background: "linear-gradient(180deg,#FFFFFF 0%,#F8FAFC 100%)",
					borderRadius: "22px",
					overflow: "hidden",
					boxShadow: "0 30px 80px rgba(15,23,42,0.38)",
					border: "1px solid rgba(226,232,240,0.9)",
					display: "flex",
					flexDirection: "column"
				},
				onClick: (event) => event.stopPropagation(),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							padding: "14px 18px",
							borderBottom: "1px solid #E2E8F0",
							display: "flex",
							alignItems: "flex-start",
							justifyContent: "space-between",
							gap: "14px"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
							className: "fw-bold text-dark mb-1 d-flex align-items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
								size: 18,
								style: { color: "#F59E0B" }
							}), "Maximum / Minimum Voltage Trend"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "small text-muted",
							children: "Substation-wise daily min/max voltage from PSP voltage profile."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-sm btn-light rounded-circle",
							onClick: () => setTrendOpen(false),
							"aria-label": "Close",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: {
							padding: "14px 18px",
							borderBottom: "1px solid #E2E8F0"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "row g-2 align-items-end",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-12 col-md-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "form-label small fw-bold text-secondary mb-1",
										children: "Date Range"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
										mode: "range",
										className: "form-control theme-input",
										value: trendStartDate,
										endValue: trendEndDate,
										onRangeChange: (start, end) => {
											setTrendStartDate(start);
											setTrendEndDate(end);
										}
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-12 col-md-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "form-label small fw-bold text-secondary mb-1",
										children: "Substations"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "position-relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "form-select theme-input text-start",
											onClick: () => setTrendStationDropdownOpen((prev) => !prev),
											style: {
												fontSize: "0.76rem",
												minHeight: "38px"
											},
											children: selectedTrendStations.length ? `${selectedTrendStations.length} substation${selectedTrendStations.length > 1 ? "s" : ""} selected` : "Select substations"
										}), trendStationDropdownOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "position-absolute bg-white border rounded-3 shadow-lg mt-1 w-100",
											style: {
												zIndex: 2600,
												maxHeight: "260px",
												overflow: "hidden"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "d-flex gap-2 p-2 border-bottom bg-light",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														className: "btn btn-sm theme-btn-outline py-1 flex-fill",
														onClick: () => setSelectedTrendStations(trendStationOptions.filter((s) => s.level === "400kV").slice(0, 8).map((s) => s.key)),
														style: { fontSize: "0.68rem" },
														children: "400 kV"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														className: "btn btn-sm theme-btn-outline py-1 flex-fill",
														onClick: () => setSelectedTrendStations(trendStationOptions.filter((s) => s.level === "765kV").slice(0, 8).map((s) => s.key)),
														style: { fontSize: "0.68rem" },
														children: "765 kV"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														className: "btn btn-sm btn-light py-1 flex-fill",
														onClick: () => setSelectedTrendStations([]),
														style: { fontSize: "0.68rem" },
														children: "Clear"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												style: {
													maxHeight: "210px",
													overflowY: "auto"
												},
												children: trendStationOptions.map((station) => {
													const checked = selectedTrendStations.includes(station.key);
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "d-flex align-items-center gap-2 px-3 py-2 mb-0 border-bottom border-light-subtle",
														style: {
															cursor: "pointer",
															fontSize: "0.75rem"
														},
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "checkbox",
																checked,
																onChange: () => toggleTrendStation(station.key),
																style: { accentColor: "#F59E0B" }
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "badge rounded-pill bg-warning-subtle text-warning-emphasis",
																children: station.level
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-dark fw-semibold text-truncate",
																children: shortName(station.name)
															})
														]
													}, station.key);
												})
											})]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-12 col-md-2 d-grid gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn theme-btn-primary d-flex align-items-center justify-content-center gap-2",
										onClick: () => loadVoltageTrend(trendStartDate, trendEndDate, selectedTrendStations),
										disabled: trendLoading,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
											size: 14,
											className: trendLoading ? "animate-spin-custom" : ""
										}), "Load Trend"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "btn btn-sm theme-btn-outline",
										onClick: () => {
											const values = trendStationOptions.slice(0, 6).map((station) => station.key);
											setSelectedTrendStations(values);
											loadVoltageTrend(trendStartDate, trendEndDate, values);
										},
										children: "Top 6"
									})]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: {
							padding: "14px 18px",
							minHeight: 0,
							overflow: "auto"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-3 border bg-white p-2",
							style: { height: "500px" },
							children: trendLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-center h-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "spinner-border text-warning spinner-border-sm me-2",
									role: "status"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "small fw-bold text-secondary",
									children: "Loading voltage trend..."
								})]
							}) : trendError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "alert alert-warning mb-0",
								children: trendError
							}) : !trendChart.rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "d-flex align-items-center justify-content-center h-100 text-muted fw-semibold",
								children: "No voltage trend data found for selected substations."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
									data: trendChart.rows,
									margin: {
										top: 12,
										right: 24,
										left: 0,
										bottom: 8
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
											strokeDasharray: "3 3",
											stroke: "#E2E8F0"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
											dataKey: "date",
											tickFormatter: formatDate,
											tick: { fontSize: 11 }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
											domain: trendYAxisDomain,
											allowDataOverflow: false,
											tick: { fontSize: 11 },
											tickFormatter: formatKv
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
											labelFormatter: (label) => `Date: ${formatDate(label)}`,
											formatter: (value, name) => [`${formatKv(value)} kV`, name]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 11 } }),
										trendChart.stations.flatMap((station, index) => {
											const color = trendColors[index % trendColors.length];
											const label = `${shortName(station.name)} ${station.level}`;
											return [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
												type: "monotone",
												dataKey: `${station.key}__max`,
												name: `${label} Max`,
												stroke: color,
												strokeWidth: 2.4,
												dot: { r: 2 },
												connectNulls: true
											}, `${station.key}-max`), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
												type: "monotone",
												dataKey: `${station.key}__min`,
												name: `${label} Min`,
												stroke: color,
												strokeWidth: 1.8,
												strokeDasharray: "5 4",
												dot: { r: 2 },
												connectNulls: true
											}, `${station.key}-min`)];
										})
									]
								})
							})
						})
					})
				]
			})
		})
	] });
}
export { VoltageProfileMap as default };
