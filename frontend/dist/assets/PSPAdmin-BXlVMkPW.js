import { F as Activity, I as createLucideIcon, Jn as __toESM, P as AlertTriangle, T as Database, Un as require_react, g as RefreshCw, j as Calendar, n as AppShell, w as FileSpreadsheet, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
import { t as CheckCircle } from "./check-circle-CELjUR8C.js";
import { t as AlertCircle } from "./alert-circle-DCtMvIfg.js";
import { t as Sparkles } from "./sparkles-CLwXdRlI.js";
import { t as Settings } from "./settings-uPbb5ukn.js";
import { t as API } from "./api-vfkz3Qb2.js";
import { t as CalendarInput } from "./CalendarInput-CYi6MMXB.js";
import { t as showModernPopup } from "./ModernPopup-C1b4n4UB.js";
// node_modules/lucide-react/dist/esm/icons/download-cloud.js
/**
* lucide-react v0.284.0 - ISC
*/
var DownloadCloud = createLucideIcon("DownloadCloud", [
	["path", {
		d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",
		key: "1pljnt"
	}],
	["path", {
		d: "M12 12v9",
		key: "192myk"
	}],
	["path", {
		d: "m8 17 4 4 4-4",
		key: "1ul180"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/globe.js
/**
* lucide-react v0.284.0 - ISC
*/
var Globe = createLucideIcon("Globe", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["line", {
		x1: "2",
		x2: "22",
		y1: "12",
		y2: "12",
		key: "1dnqot"
	}],
	["path", {
		d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
		key: "nb9nel"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/lock.js
/**
* lucide-react v0.284.0 - ISC
*/
var Lock = createLucideIcon("Lock", [["rect", {
	width: "18",
	height: "11",
	x: "3",
	y: "11",
	rx: "2",
	ry: "2",
	key: "1w4ew1"
}], ["path", {
	d: "M7 11V7a5 5 0 0 1 10 0v4",
	key: "fwvmzm"
}]]);
// src/pages/PSPAdmin.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function PSPAdmin() {
	const [statusData, setStatusData] = (0, import_react.useState)([]);
	const [nldcDemandStatusData, setNldcDemandStatusData] = (0, import_react.useState)([]);
	const [india15MinDemandStatusData, setIndia15MinDemandStatusData] = (0, import_react.useState)([]);
	const [allStateDemandStatusData, setAllStateDemandStatusData] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [syncLoading, setSyncLoading] = (0, import_react.useState)(false);
	const [nldcDemandLoading, setNldcDemandLoading] = (0, import_react.useState)(false);
	const [india15MinDemandLoading, setIndia15MinDemandLoading] = (0, import_react.useState)(false);
	const [allStateDemandLoading, setAllStateDemandLoading] = (0, import_react.useState)(false);
	const [config, setConfig] = (0, import_react.useState)({
		psp_username: "",
		psp_password: "",
		psp_login_url: "",
		psp_data_url: "",
		nldc_demand_api_url: "",
		india_15_min_demand_api_url: "",
		all_state_demand_api_url: "",
		loadshed_api_url: "",
		outage_api_url: "",
		curve_file_dir: "",
		curve_sheet_name: "30SEC",
		curve_time_column: "C",
		curve_state_columns: "V:AA",
		curve_er_column: "AE",
		curve_peak_hour_by_month: "1:19:00,2:19:00,3:20:00,4:20:00,5:20:00,6:20:00,7:20:00,8:20:00,9:20:00,10:19:00,11:19:00,12:19:00",
		curve_off_peak_hour: "03:00"
	});
	const [configLoading, setConfigLoading] = (0, import_react.useState)(false);
	const [savingConfig, setSavingConfig] = (0, import_react.useState)(false);
	const [portfolioMapping, setPortfolioMapping] = (0, import_react.useState)([]);
	const [mappingLoading, setMappingLoading] = (0, import_react.useState)(false);
	const [savingMapping, setSavingMapping] = (0, import_react.useState)(false);
	const [curveHeaderLoading, setCurveHeaderLoading] = (0, import_react.useState)(false);
	const [powerSystemDate, setPowerSystemDate] = (0, import_react.useState)((/* @__PURE__ */ new Date(Date.now() - 864e5)).toISOString().slice(0, 10));
	const [powerSystemBaseRows, setPowerSystemBaseRows] = (0, import_react.useState)([]);
	const [powerSystemBaseLoading, setPowerSystemBaseLoading] = (0, import_react.useState)(false);
	const [savingPowerSystemBase, setSavingPowerSystemBase] = (0, import_react.useState)(false);
	const [progressData, setProgressData] = (0, import_react.useState)(null);
	const [nldcDemandProgressData, setNldcDemandProgressData] = (0, import_react.useState)(null);
	const [india15MinDemandProgressData, setIndia15MinDemandProgressData] = (0, import_react.useState)(null);
	const [allStateDemandProgressData, setAllStateDemandProgressData] = (0, import_react.useState)(null);
	const progressRef = (0, import_react.useRef)(null);
	const nldcDemandProgressRef = (0, import_react.useRef)(null);
	const india15MinDemandProgressRef = (0, import_react.useRef)(null);
	const allStateDemandProgressRef = (0, import_react.useRef)(null);
	const [activeTab, setActiveTab] = (0, import_react.useState)("range");
	const [activeLedgerTab, setActiveLedgerTab] = (0, import_react.useState)("psp");
	const [configOpen, setConfigOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		progressRef.current = progressData;
	}, [progressData]);
	(0, import_react.useEffect)(() => {
		nldcDemandProgressRef.current = nldcDemandProgressData;
	}, [nldcDemandProgressData]);
	(0, import_react.useEffect)(() => {
		india15MinDemandProgressRef.current = india15MinDemandProgressData;
	}, [india15MinDemandProgressData]);
	(0, import_react.useEffect)(() => {
		allStateDemandProgressRef.current = allStateDemandProgressData;
	}, [allStateDemandProgressData]);
	const yesterdayStr = (/* @__PURE__ */ new Date(Date.now() - 864e5)).toISOString().slice(0, 10);
	const pastStr = (/* @__PURE__ */ new Date(Date.now() - 6912e5)).toISOString().slice(0, 10);
	const [startDate, setStartDate] = (0, import_react.useState)(pastStr);
	const [endDate, setEndDate] = (0, import_react.useState)(yesterdayStr);
	const [singleDate, setSingleDate] = (0, import_react.useState)(yesterdayStr);
	const loadConfig = async () => {
		try {
			setConfigLoading(true);
			const res = await API.getPspConfig();
			if (res.success && res.config) setConfig(res.config);
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "Load Config Failed",
				subtitle: "Unable to retrieve ERLDC login credentials"
			});
		} finally {
			setConfigLoading(false);
		}
	};
	const handleSaveConfig = async (e) => {
		e.preventDefault();
		try {
			setSavingConfig(true);
			const res = await API.savePspConfig(config);
			if (res.success) showModernPopup({
				type: "success",
				title: "Config Saved",
				subtitle: res.message || "ERLDC configuration updated successfully"
			});
			else showModernPopup({
				type: "error",
				title: "Save Failed",
				subtitle: res.message || "Failed to update configuration"
			});
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "Save Error",
				subtitle: "An error occurred while updating ERLDC credentials"
			});
		} finally {
			setSavingConfig(false);
		}
	};
	const loadPortfolioMapping = async () => {
		try {
			setMappingLoading(true);
			const res = await API.getPspPortfolioMapping();
			if (res.success) setPortfolioMapping(res.data || []);
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "Mapping Load Failed",
				subtitle: "Unable to load PSP portfolio source mapping"
			});
		} finally {
			setMappingLoading(false);
		}
	};
	const updatePortfolioMappingCell = (idx, key, value) => {
		setPortfolioMapping((prev) => prev.map((row, rowIdx) => rowIdx === idx ? {
			...row,
			[key]: value
		} : row));
	};
	const handleSavePortfolioMapping = async () => {
		try {
			setSavingMapping(true);
			const payload = portfolioMapping.map(({ wbes_candidates, ...row }) => row);
			const res = await API.savePspPortfolioMapping(payload);
			if (res.success) {
				showModernPopup({
					type: "success",
					title: "Mapping Saved",
					subtitle: res.message || "PSP portfolio source mapping updated"
				});
				await loadPortfolioMapping();
			} else showModernPopup({
				type: "error",
				title: "Save Failed",
				subtitle: res.message || "Could not save PSP portfolio mapping"
			});
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "Save Error",
				subtitle: err.response?.data?.message || "Could not save PSP portfolio mapping"
			});
		} finally {
			setSavingMapping(false);
		}
	};
	const handleLoadCurveHeaders = async () => {
		try {
			setCurveHeaderLoading(true);
			const res = await API.getPspCurveHeaders(singleDate);
			if (!res.success) {
				showModernPopup({
					type: "error",
					title: "Curve Headers Failed",
					subtitle: res.message || "Unable to read curve file headers"
				});
				return;
			}
			const headerByColumn = {};
			(res.headers || []).forEach((item) => {
				headerByColumn[String(item.column || "").toUpperCase()] = item.header || "";
			});
			setPortfolioMapping((prev) => prev.map((row) => {
				const col = String(row.curve_column || "").toUpperCase();
				return col ? {
					...row,
					curve_header: headerByColumn[col] || row.curve_header || ""
				} : row;
			}));
			showModernPopup({
				type: "success",
				title: "Curve Headers Loaded",
				subtitle: `Headers loaded from ${res.file || "curve file"}. Review and Save Mapping.`
			});
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "Curve Headers Error",
				subtitle: err.response?.data?.message || "Unable to read curve file headers"
			});
		} finally {
			setCurveHeaderLoading(false);
		}
	};
	const loadPowerSystemBase = async (dateStr = powerSystemDate) => {
		try {
			setPowerSystemBaseLoading(true);
			const res = await API.getPspPowerSystemBase(dateStr);
			if (res.success) setPowerSystemBaseRows(res.rows || []);
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "Base Data Load Failed",
				subtitle: "Unable to load power system base data"
			});
		} finally {
			setPowerSystemBaseLoading(false);
		}
	};
	const updatePowerSystemBaseCell = (idx, key, value) => {
		setPowerSystemBaseRows((prev) => prev.map((row, rowIdx) => rowIdx === idx ? {
			...row,
			[key]: value
		} : row));
	};
	const handleSavePowerSystemBase = async () => {
		try {
			setSavingPowerSystemBase(true);
			const payload = {
				effective_date: powerSystemDate,
				rows: powerSystemBaseRows.map((row) => ({
					state: row.state,
					ists_inlet_points: Number(row.ists_inlet_points || 0),
					per_capita_consumption: Number(row.per_capita_consumption || 0),
					state_gna: Number(row.state_gna || 0)
				}))
			};
			const res = await API.savePspPowerSystemBase(payload);
			if (res.success) {
				showModernPopup({
					type: "success",
					title: "Base Data Saved",
					subtitle: res.message || "Power system base data updated"
				});
				await loadPowerSystemBase(powerSystemDate);
			} else showModernPopup({
				type: "error",
				title: "Save Failed",
				subtitle: res.message || "Could not save power system base data"
			});
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "Save Error",
				subtitle: err.response?.data?.message || "Could not save power system base data"
			});
		} finally {
			setSavingPowerSystemBase(false);
		}
	};
	const loadStatus = async (quiet = false) => {
		try {
			if (!quiet) setLoading(true);
			const res = await API.getPspStatus();
			if (res.success) setStatusData(res.data || []);
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "Status Load Failed",
				subtitle: "Unable to retrieve PSP status"
			});
		} finally {
			if (!quiet) setLoading(false);
		}
	};
	const loadNldcDemandStatus = async (quiet = false) => {
		try {
			if (!quiet) setLoading(true);
			const res = await API.getNldcDemandStatus();
			if (res.success) setNldcDemandStatusData(res.data || []);
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "NLDC Status Load Failed",
				subtitle: "Unable to retrieve NLDC PSP demand status"
			});
		} finally {
			if (!quiet) setLoading(false);
		}
	};
	const loadIndia15MinDemandStatus = async (quiet = false) => {
		try {
			if (!quiet) setLoading(true);
			const res = await API.getIndia15MinDemandStatus();
			if (res.success) setIndia15MinDemandStatusData(res.data || []);
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "India Demand Status Failed",
				subtitle: "Unable to retrieve India 15 Min demand status"
			});
		} finally {
			if (!quiet) setLoading(false);
		}
	};
	const loadAllStateDemandStatus = async (quiet = false) => {
		try {
			if (!quiet) setLoading(true);
			const res = await API.getAllStateDemandStatus();
			if (res.success) setAllStateDemandStatusData(res.data || []);
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "All State Status Failed",
				subtitle: "Unable to retrieve All State demand status"
			});
		} finally {
			if (!quiet) setLoading(false);
		}
	};
	const checkProgress = async () => {
		try {
			const res = await API.getPspSyncProgress();
			if (res.success) {
				if (progressRef.current?.status === "RUNNING" && res.status === "COMPLETED") {
					showModernPopup({
						type: "success",
						title: "Range Sync Complete",
						subtitle: "Historical data ingestion completed successfully"
					});
					loadStatus(true);
				}
				setProgressData(res);
			}
		} catch (err) {
			console.error("Error fetching sync progress:", err);
		}
	};
	const checkNldcDemandProgress = async () => {
		try {
			const res = await API.getNldcDemandSyncProgress();
			if (res.success) {
				if (nldcDemandProgressRef.current?.status === "RUNNING" && res.status === "COMPLETED") {
					showModernPopup({
						type: "success",
						title: "NLDC Demand Sync Complete",
						subtitle: "Region and India maximum demand snapshots are updated"
					});
					loadNldcDemandStatus(true);
				}
				setNldcDemandProgressData(res);
			}
		} catch (err) {
			console.error("Error fetching NLDC demand sync progress:", err);
		}
	};
	const checkIndia15MinDemandProgress = async () => {
		try {
			const res = await API.getIndia15MinDemandSyncProgress();
			if (res.success) {
				if (india15MinDemandProgressRef.current?.status === "RUNNING" && res.status === "COMPLETED") {
					showModernPopup({
						type: "success",
						title: "India Demand Sync Complete",
						subtitle: "India 15 Min demand snapshots are updated"
					});
					loadIndia15MinDemandStatus(true);
				}
				setIndia15MinDemandProgressData(res);
			}
		} catch (err) {
			console.error("Error fetching India 15 Min demand sync progress:", err);
		}
	};
	const checkAllStateDemandProgress = async () => {
		try {
			const res = await API.getAllStateDemandSyncProgress();
			if (res.success) {
				if (allStateDemandProgressRef.current?.status === "RUNNING" && res.status === "COMPLETED") {
					showModernPopup({
						type: "success",
						title: "All State Demand Sync Complete",
						subtitle: "State-wise demand snapshots are updated"
					});
					loadAllStateDemandStatus(true);
				}
				setAllStateDemandProgressData(res);
			}
		} catch (err) {
			console.error("Error fetching All State demand sync progress:", err);
		}
	};
	const handleSyncRange = async () => {
		try {
			setSyncLoading(true);
			const res = await API.runPspRange(startDate, endDate);
			if (res.success) {
				showModernPopup({
					type: "success",
					title: "Sync Triggered",
					subtitle: res.message || "Historical ingestion started in background"
				});
				checkProgress();
			} else showModernPopup({
				type: "error",
				title: "Sync Failed",
				subtitle: res.message || "Could not trigger range sync"
			});
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "Sync Error",
				subtitle: err.response?.data?.message || "An error occurred during sync request"
			});
		} finally {
			setSyncLoading(false);
		}
	};
	const handleSyncNldcDemandRange = async () => {
		try {
			setNldcDemandLoading(true);
			const res = await API.runNldcDemandRange(startDate, endDate);
			if (res.success) {
				showModernPopup({
					type: "success",
					title: "NLDC Demand Sync Triggered",
					subtitle: res.message || "NLDC PSP demand ingestion started in background"
				});
				checkNldcDemandProgress();
			} else showModernPopup({
				type: "error",
				title: "NLDC Sync Failed",
				subtitle: res.message || "Could not trigger NLDC demand range sync"
			});
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "NLDC Sync Error",
				subtitle: err.response?.data?.message || "An error occurred during NLDC demand sync"
			});
		} finally {
			setNldcDemandLoading(false);
		}
	};
	const handleSyncIndia15MinDemandRange = async () => {
		try {
			setIndia15MinDemandLoading(true);
			const res = await API.runIndia15MinDemandRange(startDate, endDate);
			if (res.success) {
				showModernPopup({
					type: "success",
					title: "India Demand Sync Triggered",
					subtitle: res.message || "India 15 Min demand ingestion started in background"
				});
				checkIndia15MinDemandProgress();
			} else showModernPopup({
				type: "error",
				title: "India Demand Sync Failed",
				subtitle: res.message || "Could not trigger India demand range sync"
			});
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "India Demand Sync Error",
				subtitle: err.response?.data?.message || "An error occurred during India demand sync"
			});
		} finally {
			setIndia15MinDemandLoading(false);
		}
	};
	const handleSyncAllStateDemandRange = async () => {
		try {
			setAllStateDemandLoading(true);
			const res = await API.runAllStateDemandRange(startDate, endDate);
			if (res.success) {
				showModernPopup({
					type: "success",
					title: "All State Demand Sync Triggered",
					subtitle: res.message || "All State demand ingestion started in background"
				});
				checkAllStateDemandProgress();
			} else showModernPopup({
				type: "error",
				title: "All State Sync Failed",
				subtitle: res.message || "Could not trigger All State demand range sync"
			});
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "All State Sync Error",
				subtitle: err.response?.data?.message || "An error occurred during All State demand sync"
			});
		} finally {
			setAllStateDemandLoading(false);
		}
	};
	const handleSyncSingleDate = async (dateStr) => {
		try {
			setSyncLoading(true);
			const res = await API.syncPspDate(dateStr);
			if (res.success) {
				showModernPopup({
					type: "success",
					title: "Date Synced",
					subtitle: res.message || `Successfully synced PSP data for ${dateStr}`
				});
				await loadStatus(true);
			} else showModernPopup({
				type: "error",
				title: "Fetch Failed",
				subtitle: res.message || `Unable to fetch data for ${dateStr}`
			});
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "Error",
				subtitle: err.response?.data?.message || `Failed to sync date ${dateStr}`
			});
		} finally {
			setSyncLoading(false);
		}
	};
	const handleSyncNldcDemandDate = async (dateStr) => {
		try {
			setNldcDemandLoading(true);
			const res = await API.syncNldcDemandDate(dateStr);
			if (res.success) {
				showModernPopup({
					type: "success",
					title: "NLDC Demand Synced",
					subtitle: res.message || `Successfully synced NLDC demand for ${dateStr}`
				});
				await loadNldcDemandStatus(true);
			} else showModernPopup({
				type: "error",
				title: "NLDC Fetch Failed",
				subtitle: res.message || `Unable to fetch NLDC demand for ${dateStr}`
			});
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "NLDC Error",
				subtitle: err.response?.data?.message || `Failed to sync NLDC demand for ${dateStr}`
			});
		} finally {
			setNldcDemandLoading(false);
		}
	};
	const handleSyncIndia15MinDemandDate = async (dateStr) => {
		try {
			setIndia15MinDemandLoading(true);
			const res = await API.syncIndia15MinDemandDate(dateStr);
			if (res.success) {
				showModernPopup({
					type: "success",
					title: "India Demand Synced",
					subtitle: res.message || `Successfully synced India demand for ${dateStr}`
				});
				await loadIndia15MinDemandStatus(true);
			} else showModernPopup({
				type: "error",
				title: "India Demand Fetch Failed",
				subtitle: res.message || `Unable to fetch India demand for ${dateStr}`
			});
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "India Demand Error",
				subtitle: err.response?.data?.message || `Failed to sync India demand for ${dateStr}`
			});
		} finally {
			setIndia15MinDemandLoading(false);
		}
	};
	const handleSyncAllStateDemandDate = async (dateStr) => {
		try {
			setAllStateDemandLoading(true);
			const res = await API.syncAllStateDemandDate(dateStr);
			if (res.success) {
				showModernPopup({
					type: "success",
					title: "All State Demand Synced",
					subtitle: res.message || `Successfully synced All State demand for ${dateStr}`
				});
				await loadAllStateDemandStatus(true);
			} else showModernPopup({
				type: "error",
				title: "All State Fetch Failed",
				subtitle: res.message || `Unable to fetch All State demand for ${dateStr}`
			});
		} catch (err) {
			console.error(err);
			showModernPopup({
				type: "error",
				title: "All State Error",
				subtitle: err.response?.data?.message || `Failed to sync All State demand for ${dateStr}`
			});
		} finally {
			setAllStateDemandLoading(false);
		}
	};
	const handleRefresh = () => {
		loadStatus();
		loadNldcDemandStatus();
		loadIndia15MinDemandStatus();
		loadAllStateDemandStatus();
		checkProgress();
		checkNldcDemandProgress();
		checkIndia15MinDemandProgress();
		checkAllStateDemandProgress();
		loadConfig();
		loadPortfolioMapping();
		loadPowerSystemBase(powerSystemDate);
	};
	(0, import_react.useEffect)(() => {
		handleRefresh();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!progressData || progressData.status !== "RUNNING") return void 0;
		const timer = setInterval(checkProgress, 2500);
		return () => clearInterval(timer);
	}, [progressData?.status]);
	(0, import_react.useEffect)(() => {
		if (!nldcDemandProgressData || nldcDemandProgressData.status !== "RUNNING") return void 0;
		const timer = setInterval(checkNldcDemandProgress, 2500);
		return () => clearInterval(timer);
	}, [nldcDemandProgressData?.status]);
	(0, import_react.useEffect)(() => {
		if (!india15MinDemandProgressData || india15MinDemandProgressData.status !== "RUNNING") return void 0;
		const timer = setInterval(checkIndia15MinDemandProgress, 2500);
		return () => clearInterval(timer);
	}, [india15MinDemandProgressData?.status]);
	(0, import_react.useEffect)(() => {
		if (!allStateDemandProgressData || allStateDemandProgressData.status !== "RUNNING") return void 0;
		const timer = setInterval(checkAllStateDemandProgress, 2500);
		return () => clearInterval(timer);
	}, [allStateDemandProgressData?.status]);
	const formatDateTime = (isoString) => {
		if (!isoString) return "-";
		return new Date(isoString).toLocaleString("en-IN", {
			day: "2-digit",
			month: "short",
			hour: "2-digit",
			minute: "2-digit",
			hour12: false
		});
	};
	const isSyncActive = progressData && progressData.status === "RUNNING";
	const isNldcDemandSyncActive = nldcDemandProgressData && nldcDemandProgressData.status === "RUNNING";
	const isIndia15MinDemandSyncActive = india15MinDemandProgressData && india15MinDemandProgressData.status === "RUNNING";
	const isAllStateDemandSyncActive = allStateDemandProgressData && allStateDemandProgressData.status === "RUNNING";
	const completedCount = progressData?.completed || 0;
	const totalCount = progressData?.total || 1;
	const progressPercent = Math.round(completedCount / totalCount * 100);
	const currentSyncDate = progressData?.current_date || "";
	progressData?.error;
	const nldcDemandCompletedCount = nldcDemandProgressData?.completed || 0;
	const nldcDemandTotalCount = nldcDemandProgressData?.total || 1;
	const nldcDemandProgressPercent = Math.round(nldcDemandCompletedCount / nldcDemandTotalCount * 100);
	const nldcDemandCurrentDate = nldcDemandProgressData?.current_date || "";
	nldcDemandProgressData?.error;
	const india15MinDemandCompletedCount = india15MinDemandProgressData?.completed || 0;
	const india15MinDemandTotalCount = india15MinDemandProgressData?.total || 1;
	const india15MinDemandProgressPercent = Math.round(india15MinDemandCompletedCount / india15MinDemandTotalCount * 100);
	const india15MinDemandCurrentDate = india15MinDemandProgressData?.current_date || "";
	const india15MinDemandLastError = india15MinDemandProgressData?.error || "";
	const allStateDemandCompletedCount = allStateDemandProgressData?.completed || 0;
	const allStateDemandTotalCount = allStateDemandProgressData?.total || 1;
	const allStateDemandProgressPercent = Math.round(allStateDemandCompletedCount / allStateDemandTotalCount * 100);
	const allStateDemandCurrentDate = allStateDemandProgressData?.current_date || "";
	const allStateDemandLastError = allStateDemandProgressData?.error || "";
	const totalFetched = statusData.filter((d) => d.status === "SUCCESS").length;
	const totalMissing = statusData.filter((d) => d.status === "MISSING").length;
	const nldcDemandFetched = nldcDemandStatusData.filter((d) => d.status === "SUCCESS").length;
	const nldcDemandMissing = nldcDemandStatusData.filter((d) => d.status === "MISSING").length;
	const india15MinDemandFetched = india15MinDemandStatusData.filter((d) => d.status === "SUCCESS").length;
	const india15MinDemandMissing = india15MinDemandStatusData.filter((d) => d.status === "MISSING").length;
	const allStateDemandFetched = allStateDemandStatusData.filter((d) => d.status === "SUCCESS").length;
	const allStateDemandMissing = allStateDemandStatusData.filter((d) => d.status === "MISSING").length;
	const syncSuccessRate = statusData.length > 0 ? Math.round(totalFetched / statusData.length * 100) : 0;
	const ledgerTabs = [
		{
			key: "psp",
			label: "ER PSP",
			title: "ER PSP Ledger",
			description: "Daily PSP records stored in the database.",
			rows: statusData,
			recordsText: "-",
			reload: () => loadStatus(),
			syncDate: handleSyncSingleDate,
			disabled: syncLoading || isSyncActive
		},
		{
			key: "nldc",
			label: "NLDC Max",
			title: "NLDC Demand Ledger",
			description: "Region and India maximum demand snapshots.",
			rows: nldcDemandStatusData,
			recordsText: (row) => row.record_count || 0,
			reload: () => loadNldcDemandStatus(),
			syncDate: handleSyncNldcDemandDate,
			disabled: nldcDemandLoading || isNldcDemandSyncActive
		},
		{
			key: "india15",
			label: "India 15 Min",
			title: "India 15 Min Ledger",
			description: "State demand rows from StgHourlyStateData.",
			rows: india15MinDemandStatusData,
			recordsText: (row) => row.record_count || 0,
			reload: () => loadIndia15MinDemandStatus(),
			syncDate: handleSyncIndia15MinDemandDate,
			disabled: india15MinDemandLoading || isIndia15MinDemandSyncActive
		},
		{
			key: "allState",
			label: "All State",
			title: "All State Demand Ledger",
			description: "State-wise power supply position demand snapshots.",
			rows: allStateDemandStatusData,
			recordsText: (row) => row.record_count || 0,
			reload: () => loadAllStateDemandStatus(),
			syncDate: handleSyncAllStateDemandDate,
			disabled: allStateDemandLoading || isAllStateDemandSyncActive
		}
	];
	const activeLedger = ledgerTabs.find((tab) => tab.key === activeLedgerTab) || ledgerTabs[0];
	const portfolioMappingColumns = [
		[
			"psp",
			"PSP Name",
			120
		],
		[
			"wbes",
			"WBES Acronym",
			140
		],
		[
			"scada_gen",
			"Own Gen Total",
			150
		],
		[
			"scada_thermal",
			"Thermal",
			150
		],
		[
			"scada_hydro",
			"Hydro",
			140
		],
		[
			"scada_solar",
			"Solar",
			140
		],
		[
			"scada_others",
			"Others",
			160
		],
		[
			"scada_nuclear",
			"Nuclear",
			140
		],
		[
			"highlight",
			"SCADA Alias",
			120
		],
		[
			"curve_column",
			"Curve Column",
			120
		],
		[
			"curve_header",
			"Curve Header",
			160
		]
	];
	const powerSystemBaseColumns = [
		[
			"ists_inlet_points",
			"ISTS inlet points",
			150
		],
		[
			"per_capita_consumption",
			"Per capita kWh",
			150
		],
		[
			"state_gna",
			"State GNA",
			130
		]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container-fluid py-2 theme-page-container ui-kit-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "d-flex justify-content-between align-items-center mb-3 mt-2 flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "d-flex align-items-center gap-2 mb-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "badge rounded-pill fw-bold text-dark",
							style: {
								backgroundColor: "#00DF81",
								fontSize: "0.65rem",
								padding: "0.35rem 0.7rem",
								letterSpacing: "0.05em"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
								size: 10,
								className: "me-1 align-text-bottom"
							}), " PSP ADMINISTRATOR"]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "fw-bold mb-0 text-dark",
						style: {
							fontSize: "1.45rem",
							letterSpacing: "-0.02em"
						},
						children: "Power System Profile Ingestion Console"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-0 text-secondary",
						style: { fontSize: "0.8rem" },
						children: "Force sync dates, review status records, and update pipeline credentials."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "btn theme-btn-outline theme-btn-mini d-flex align-items-center gap-2",
					onClick: handleRefresh,
					disabled: loading,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
						size: 12,
						className: loading ? "animate-spin-custom" : ""
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Refresh Console" })]
				})]
			}),
			false,
			false,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "d-flex gap-3 mb-3 flex-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card px-3 py-1.5 d-flex align-items-center gap-2 small shadow-sm",
						style: { border: "1px solid rgba(44, 194, 149, 0.3)" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
							size: 13,
							className: "text-success"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-dark",
							style: { fontSize: "0.88rem" },
							children: ["Success Rate: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [syncSuccessRate, "%"] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card px-3 py-1.5 d-flex align-items-center gap-2 small shadow-sm",
						style: { border: "1px solid rgba(23, 135, 109, 0.3)" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {
							size: 13,
							className: "text-success"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-dark",
							style: { fontSize: "0.88rem" },
							children: ["Ingested: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
								totalFetched,
								" / ",
								statusData.length || 30,
								" Days"
							] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card px-3 py-1.5 d-flex align-items-center gap-2 small shadow-sm",
						style: { border: totalMissing > 0 ? "1px solid rgba(245, 158, 11, 0.3)" : "1px solid rgba(0, 223, 129, 0.3)" },
						children: [totalMissing > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTriangle, {
							size: 13,
							className: "text-warning"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle, {
							size: 13,
							className: "text-success"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-dark",
							style: { fontSize: "0.88rem" },
							children: ["Pending Days: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
								className: totalMissing > 0 ? "text-warning" : "text-success",
								children: [totalMissing, " Days"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card px-3 py-1.5 d-flex align-items-center gap-2 small shadow-sm",
						style: { border: nldcDemandMissing > 0 ? "1px solid rgba(31,122,140,0.35)" : "1px solid rgba(0,223,129,0.3)" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
							size: 13,
							className: "text-success"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-dark",
							style: { fontSize: "0.88rem" },
							children: ["NLDC Demand: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
								nldcDemandFetched,
								" / ",
								nldcDemandStatusData.length || 30,
								" Days"
							] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card px-3 py-1.5 d-flex align-items-center gap-2 small shadow-sm",
						style: { border: india15MinDemandMissing > 0 ? "1px solid rgba(31,122,140,0.35)" : "1px solid rgba(0,223,129,0.3)" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {
							size: 13,
							className: "text-success"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-dark",
							style: { fontSize: "0.88rem" },
							children: ["India 15 Min: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
								india15MinDemandFetched,
								" / ",
								india15MinDemandStatusData.length || 30,
								" Days"
							] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card px-3 py-1.5 d-flex align-items-center gap-2 small shadow-sm",
						style: { border: allStateDemandMissing > 0 ? "1px solid rgba(31,122,140,0.35)" : "1px solid rgba(0,223,129,0.3)" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
							size: 13,
							className: "text-success"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-dark",
							style: { fontSize: "0.88rem" },
							children: ["All State: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
								allStateDemandFetched,
								" / ",
								allStateDemandStatusData.length || 30,
								" Days"
							] })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row g-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-12 col-lg-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "theme-glass-card p-2 h-100 d-flex flex-column justify-content-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "theme-tab-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: `theme-tab-btn ${activeTab === "range" ? "active" : ""}`,
									onClick: () => setActiveTab("range"),
									children: "Range Sync"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: `theme-tab-btn ${activeTab === "single" ? "active" : ""}`,
									onClick: () => setActiveTab("single"),
									children: "Single Date"
								})]
							}), activeTab === "range" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "small text-muted mb-3",
									style: { fontSize: "0.75rem" },
									children: "Ingest report files sequentially for a custom date range."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "form-label small fw-bold text-secondary mb-1",
										children: "Date Range"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
										mode: "range",
										className: "form-control theme-input py-1 w-100",
										value: startDate,
										endValue: endDate,
										onRangeChange: (start, end) => {
											setStartDate(start);
											setEndDate(end);
										}
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "btn theme-btn-action w-100 py-2 d-flex align-items-center justify-content-center gap-2",
									onClick: handleSyncRange,
									disabled: syncLoading || isSyncActive,
									children: syncLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border spinner-border-sm",
										role: "status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Initializing..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadCloud, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ingest Selected Range" })] })
								}),
								isSyncActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex justify-content-between small text-secondary mb-1",
										style: { fontSize: "0.7rem" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ER PSP ", currentSyncDate] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [progressPercent, "%"] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "progress",
										style: {
											height: "4px",
											borderRadius: "8px"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "progress-bar",
											style: {
												width: `${progressPercent}%`,
												backgroundColor: "#00DF81"
											}
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "btn theme-btn-outline w-100 py-2 mt-2 d-flex align-items-center justify-content-center gap-2",
									onClick: handleSyncNldcDemandRange,
									disabled: nldcDemandLoading || isNldcDemandSyncActive,
									children: nldcDemandLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border spinner-border-sm",
										role: "status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Initializing NLDC..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ingest NLDC Demand Range" })] })
								}),
								isNldcDemandSyncActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex justify-content-between small text-secondary mb-1",
										style: { fontSize: "0.7rem" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["NLDC Max ", nldcDemandCurrentDate] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [nldcDemandProgressPercent, "%"] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "progress",
										style: {
											height: "4px",
											borderRadius: "8px"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "progress-bar",
											style: {
												width: `${nldcDemandProgressPercent}%`,
												backgroundColor: "#1F7A8C"
											}
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "btn theme-btn-outline w-100 py-2 mt-2 d-flex align-items-center justify-content-center gap-2",
									onClick: handleSyncIndia15MinDemandRange,
									disabled: india15MinDemandLoading || isIndia15MinDemandSyncActive,
									children: india15MinDemandLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border spinner-border-sm",
										role: "status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Initializing India..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ingest India 15 Min Range" })] })
								}),
								isIndia15MinDemandSyncActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "d-flex justify-content-between small text-secondary mb-1",
											style: { fontSize: "0.7rem" },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["India 15 Min ", india15MinDemandCurrentDate] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [india15MinDemandProgressPercent, "%"] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "progress",
											style: {
												height: "4px",
												borderRadius: "8px"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "progress-bar",
												style: {
													width: `${india15MinDemandProgressPercent}%`,
													backgroundColor: "#17876D"
												}
											})
										}),
										india15MinDemandLastError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "small text-warning mt-1",
											style: { fontSize: "0.68rem" },
											children: india15MinDemandLastError
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "btn theme-btn-outline w-100 py-2 mt-2 d-flex align-items-center justify-content-center gap-2",
									onClick: handleSyncAllStateDemandRange,
									disabled: allStateDemandLoading || isAllStateDemandSyncActive,
									children: allStateDemandLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border spinner-border-sm",
										role: "status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Initializing States..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ingest All State Range" })] })
								}),
								isAllStateDemandSyncActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "d-flex justify-content-between small text-secondary mb-1",
											style: { fontSize: "0.7rem" },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["All State ", allStateDemandCurrentDate] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [allStateDemandProgressPercent, "%"] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "progress",
											style: {
												height: "4px",
												borderRadius: "8px"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "progress-bar",
												style: {
													width: `${allStateDemandProgressPercent}%`,
													backgroundColor: "#0F766E"
												}
											})
										}),
										allStateDemandLastError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "small text-warning mt-1",
											style: { fontSize: "0.68rem" },
											children: allStateDemandLastError
										})
									]
								})
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "small text-muted mb-3",
									style: { fontSize: "0.75rem" },
									children: "Fetch report immediately for one target day."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "form-label small fw-bold text-secondary mb-1",
										children: "Target Date"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
										className: "form-control theme-input py-1 w-100",
										value: singleDate,
										onChange: setSingleDate
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "btn theme-btn-outline w-100 py-2 d-flex align-items-center justify-content-center gap-2",
									onClick: () => handleSyncSingleDate(singleDate),
									disabled: syncLoading || isSyncActive,
									children: syncLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border spinner-border-sm",
										role: "status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Syncing..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Force Ingest Date" })] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "btn theme-btn-outline w-100 py-2 mt-2 d-flex align-items-center justify-content-center gap-2",
									onClick: () => handleSyncNldcDemandDate(singleDate),
									disabled: nldcDemandLoading || isNldcDemandSyncActive,
									children: nldcDemandLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border spinner-border-sm",
										role: "status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Syncing NLDC..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Force NLDC Demand Date" })] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "btn theme-btn-outline w-100 py-2 mt-2 d-flex align-items-center justify-content-center gap-2",
									onClick: () => handleSyncIndia15MinDemandDate(singleDate),
									disabled: india15MinDemandLoading || isIndia15MinDemandSyncActive,
									children: india15MinDemandLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border spinner-border-sm",
										role: "status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Syncing India..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Force India 15 Min Date" })] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "btn theme-btn-outline w-100 py-2 mt-2 d-flex align-items-center justify-content-center gap-2",
									onClick: () => handleSyncAllStateDemandDate(singleDate),
									disabled: allStateDemandLoading || isAllStateDemandSyncActive,
									children: allStateDemandLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border spinner-border-sm",
										role: "status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Syncing States..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Force All State Date" })] })
								})
							] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 pt-2 border-top border-light text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-secondary",
									style: { fontSize: "0.72rem" },
									children: ["Sync Status: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: isSyncActive || isNldcDemandSyncActive || isIndia15MinDemandSyncActive || isAllStateDemandSyncActive ? "text-success" : "text-muted",
										children: isSyncActive || isNldcDemandSyncActive || isIndia15MinDemandSyncActive || isAllStateDemandSyncActive ? "Ingestion Active" : "Console Idle"
									})]
								})
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-12 col-lg-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "theme-glass-card p-2 h-100 d-flex flex-column justify-content-between",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center gap-2 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-1.5 rounded-3 d-flex align-items-center justify-content-center",
									style: {
										backgroundColor: "rgba(0, 223, 129, 0.12)",
										color: "#03624C",
										width: "28px",
										height: "28px"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { size: 14 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "h6 fw-bold mb-0 text-dark",
									children: "Portal Configuration"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "small text-muted mb-0",
									style: { fontSize: "0.72rem" },
									children: "Update ERLDC login URLs and credentials."
								})] })]
							}), configLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "d-flex justify-content-center align-items-center py-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "spinner-border text-success spinner-border-sm",
									role: "status"
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSaveConfig,
								style: {
									maxHeight: "560px",
									overflowY: "auto",
									paddingRight: "4px"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "Username"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											className: "form-control theme-input py-1 w-100",
											value: config.psp_username || "",
											onChange: (e) => setConfig({
												...config,
												psp_username: e.target.value
											}),
											placeholder: "Username",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "Password"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "password",
											className: "form-control theme-input py-1 w-100",
											value: config.psp_password || "",
											onChange: (e) => setConfig({
												...config,
												psp_password: e.target.value
											}),
											placeholder: "••••••••",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "Login Endpoint"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "url",
											className: "form-control theme-input py-1 w-100",
											value: config.psp_login_url || "",
											onChange: (e) => setConfig({
												...config,
												psp_login_url: e.target.value
											}),
											placeholder: "Login URL",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "PSP Data Endpoint"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "url",
											className: "form-control theme-input py-1 w-100",
											value: config.psp_data_url || "",
											onChange: (e) => setConfig({
												...config,
												psp_data_url: e.target.value
											}),
											placeholder: "Data API URL",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "Loadshed API Template"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											className: "form-control theme-input py-1 w-100",
											value: config.loadshed_api_url || "",
											onChange: (e) => setConfig({
												...config,
												loadshed_api_url: e.target.value
											}),
											placeholder: "Use {date_from} and {date_to}",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "NLDC Max Demand API Template"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											className: "form-control theme-input py-1 w-100",
											value: config.nldc_demand_api_url || "",
											onChange: (e) => setConfig({
												...config,
												nldc_demand_api_url: e.target.value
											}),
											placeholder: "Use {date_text}",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "India 15 Min Demand API Template"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											className: "form-control theme-input py-1 w-100",
											value: config.india_15_min_demand_api_url || "",
											onChange: (e) => setConfig({
												...config,
												india_15_min_demand_api_url: e.target.value
											}),
											placeholder: "Use {date_from} and {date_to}",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "All State Demand API Template"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											className: "form-control theme-input py-1 w-100",
											value: config.all_state_demand_api_url || "",
											onChange: (e) => setConfig({
												...config,
												all_state_demand_api_url: e.target.value
											}),
											placeholder: "Use {date_text}",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "Generation Outage API Template"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											className: "form-control theme-input py-1 w-100",
											value: config.outage_api_url || "",
											onChange: (e) => setConfig({
												...config,
												outage_api_url: e.target.value
											}),
											placeholder: "Use {date}",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-2 opacity-25" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "fw-bold text-dark mb-2",
										style: {
											fontSize: "0.78rem",
											letterSpacing: "0.03em"
										},
										children: "CURVE FILE CHECKING SETTINGS"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "Curve File Directory"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											className: "form-control theme-input py-1 w-100",
											value: config.curve_file_dir || "",
											onChange: (e) => setConfig({
												...config,
												curve_file_dir: e.target.value
											}),
											placeholder: "\\\\\\\\10.3.95.200\\\\HTTP-Access\\\\Control_Room_Report\\\\curve",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "row g-2 mb-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "col-6",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "form-label small fw-bold text-secondary mb-1",
													children: "Sheet"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													className: "form-control theme-input py-1 w-100",
													value: config.curve_sheet_name || "",
													onChange: (e) => setConfig({
														...config,
														curve_sheet_name: e.target.value
													}),
													placeholder: "30SEC",
													required: true
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "col-6",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "form-label small fw-bold text-secondary mb-1",
													children: "Time Column"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													className: "form-control theme-input py-1 w-100",
													value: config.curve_time_column || "",
													onChange: (e) => setConfig({
														...config,
														curve_time_column: e.target.value
													}),
													placeholder: "C",
													required: true
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "col-6",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "form-label small fw-bold text-secondary mb-1",
													children: "State Columns"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													className: "form-control theme-input py-1 w-100",
													value: config.curve_state_columns || "",
													onChange: (e) => setConfig({
														...config,
														curve_state_columns: e.target.value
													}),
													placeholder: "V:AA",
													required: true
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "col-6",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "form-label small fw-bold text-secondary mb-1",
													children: "ER Column"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													className: "form-control theme-input py-1 w-100",
													value: config.curve_er_column || "",
													onChange: (e) => setConfig({
														...config,
														curve_er_column: e.target.value
													}),
													placeholder: "AE",
													required: true
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "col-12",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "form-label small fw-bold text-secondary mb-1",
													children: "Peak Hour By Month"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													className: "form-control theme-input py-1 w-100",
													value: config.curve_peak_hour_by_month || "",
													onChange: (e) => setConfig({
														...config,
														curve_peak_hour_by_month: e.target.value
													}),
													placeholder: "1:19:00,2:19:00,3:20:00,...",
													required: true
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "col-6",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "form-label small fw-bold text-secondary mb-1",
													children: "Off Peak Hour"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													className: "form-control theme-input py-1 w-100",
													value: config.curve_off_peak_hour || "",
													onChange: (e) => setConfig({
														...config,
														curve_off_peak_hour: e.target.value
													}),
													placeholder: "03:00",
													required: true
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-2 opacity-25" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "fw-bold text-dark mb-2",
										style: {
											fontSize: "0.78rem",
											letterSpacing: "0.03em"
										},
										children: "WBES / SCHEDULE API SETTINGS"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "WBES Endpoint"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "url",
											className: "form-control theme-input py-1 w-100",
											value: config.wbes_url || "",
											onChange: (e) => setConfig({
												...config,
												wbes_url: e.target.value
											}),
											placeholder: "WBES API URL",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "API Key"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											className: "form-control theme-input py-1 w-100",
											value: config.wbes_api_key || "",
											onChange: (e) => setConfig({
												...config,
												wbes_api_key: e.target.value
											}),
											placeholder: "API Key",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "WBES Username"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											className: "form-control theme-input py-1 w-100",
											value: config.wbes_username || "",
											onChange: (e) => setConfig({
												...config,
												wbes_username: e.target.value
											}),
											placeholder: "WBES Username",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "WBES Password"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "password",
											className: "form-control theme-input py-1 w-100",
											value: config.wbes_password || "",
											onChange: (e) => setConfig({
												...config,
												wbes_password: e.target.value
											}),
											placeholder: "WBES Password",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "btn theme-btn-primary w-100 py-1 d-flex align-items-center justify-content-center gap-2 position-sticky bottom-0",
										disabled: savingConfig,
										style: {
											fontSize: "0.82rem",
											zIndex: 2
										},
										children: savingConfig ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "spinner-border spinner-border-sm",
											role: "status"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saving Changes..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Settings" })] })
									})
								]
							})] })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-12 col-lg-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "theme-glass-card p-3 h-100 d-flex flex-column",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "h6 fw-bold mb-0 text-dark",
										children: activeLedger.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "small text-muted mb-0",
										style: { fontSize: "0.72rem" },
										children: activeLedger.description
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "theme-tab-header mb-2",
									children: ledgerTabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: `theme-tab-btn ${activeLedgerTab === tab.key ? "active" : ""}`,
										onClick: () => setActiveLedgerTab(tab.key),
										type: "button",
										children: tab.label
									}, tab.key))
								}),
								loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "d-flex justify-content-center align-items-center flex-grow-1 py-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border text-success",
										role: "status",
										style: {
											width: "2rem",
											height: "2rem",
											color: "#17876D"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "visually-hidden",
											children: "Loading..."
										})
									})
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "table-responsive flex-grow-1",
									style: {
										maxHeight: "310px",
										overflowY: "auto"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "table table-hover align-middle theme-table mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "col",
												style: { padding: "0.6rem 0.8rem" },
												children: "Reporting Date"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "col",
												style: { padding: "0.6rem 0.8rem" },
												children: "Status"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "col",
												style: { padding: "0.6rem 0.8rem" },
												children: "Synced At"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "col",
												style: { padding: "0.6rem 0.8rem" },
												children: "Records"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "col",
												className: "text-end",
												style: { padding: "0.6rem 0.8rem" },
												children: "Sync"
											})
										] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: activeLedger.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "fw-bold text-dark",
												style: {
													fontSize: "0.8rem",
													padding: "0.55rem 0.8rem"
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "d-flex align-items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
														size: 13,
														className: "text-secondary"
													}), row.date]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: { padding: "0.55rem 0.8rem" },
												children: row.status === "SUCCESS" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "theme-badge-success",
													style: {
														padding: "0.25rem 0.65rem",
														fontSize: "0.7rem"
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle, { size: 10 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fetched" })]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "theme-badge-missing",
													style: {
														padding: "0.25rem 0.65rem",
														fontSize: "0.7rem"
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertCircle, { size: 10 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Missing" })]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-secondary",
												style: {
													fontSize: "0.75rem",
													padding: "0.55rem 0.8rem"
												},
												children: formatDateTime(row.fetched_at)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-secondary",
												style: {
													fontSize: "0.75rem",
													padding: "0.55rem 0.8rem"
												},
												children: typeof activeLedger.recordsText === "function" ? activeLedger.recordsText(row) : activeLedger.recordsText
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end",
												style: { padding: "0.55rem 0.8rem" },
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													className: "btn theme-btn-outline theme-btn-mini py-1 px-2.5",
													style: { fontSize: "0.72rem" },
													onClick: () => activeLedger.syncDate(row.date),
													disabled: activeLedger.disabled,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
														size: 9,
														className: "align-text-top"
													})
												})
											})
										] }, `${activeLedger.key}-${row.date}`)) })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 pt-2 border-top border-light d-flex justify-content-end",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "btn theme-btn-outline theme-btn-mini d-flex align-items-center gap-2",
										onClick: activeLedger.reload,
										disabled: loading,
										type: "button",
										title: "Reload selected ledger",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 10 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reload" })]
									})
								}),
								false,
								false
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "theme-glass-card p-3 mt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-center justify-content-between gap-2 mb-3 flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "h6 fw-bold mb-0 text-dark",
						children: "Power System Base Data"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "small text-muted mb-0",
						style: { fontSize: "0.72rem" },
						children: "Date-effective ISTS inlet points, per-capita consumption, and State GNA."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex align-items-center gap-2 flex-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
								className: "form-control theme-input py-1",
								value: powerSystemDate,
								onChange: (value) => {
									setPowerSystemDate(value);
									loadPowerSystemBase(value);
								},
								style: {
									fontSize: "0.75rem",
									width: "150px"
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "btn theme-btn-outline theme-btn-mini d-flex align-items-center gap-2",
								onClick: () => loadPowerSystemBase(powerSystemDate),
								disabled: powerSystemBaseLoading,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
									size: 12,
									className: powerSystemBaseLoading ? "animate-spin-custom" : ""
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Load" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "btn theme-btn-primary theme-btn-mini d-flex align-items-center gap-2",
								onClick: handleSavePowerSystemBase,
								disabled: savingPowerSystemBase || powerSystemBaseLoading,
								children: [savingPowerSystemBase ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "spinner-border spinner-border-sm",
									role: "status"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Base Data" })]
							})
						]
					})]
				}), powerSystemBaseLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "d-flex justify-content-center align-items-center py-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "spinner-border text-success spinner-border-sm",
						role: "status"
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "table-responsive",
					style: {
						maxHeight: "300px",
						overflow: "auto"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "table table-hover align-middle theme-table mb-0",
						style: { minWidth: "760px" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "0.55rem 0.7rem",
									width: "160px"
								},
								children: "State"
							}),
							powerSystemBaseColumns.map(([key, label, width]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "0.55rem 0.7rem",
									width: `${width}px`
								},
								children: label
							}, key)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "0.55rem 0.7rem",
									width: "140px"
								},
								children: "Active From"
							})
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: powerSystemBaseRows.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "fw-bold text-dark",
								style: {
									padding: "0.45rem 0.7rem",
									fontSize: "0.78rem"
								},
								children: row.state
							}),
							powerSystemBaseColumns.map(([key]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								style: { padding: "0.35rem 0.45rem" },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									className: "form-control theme-input py-1",
									value: row[key] ?? "",
									onChange: (e) => updatePowerSystemBaseCell(idx, key, e.target.value),
									style: {
										fontSize: "0.74rem",
										minHeight: "28px"
									}
								})
							}, key)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "text-secondary",
								style: {
									padding: "0.45rem 0.7rem",
									fontSize: "0.73rem"
								},
								children: row.effective_date || "-"
							})
						] }, row.state || idx)) })]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "theme-glass-card p-3 mt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-center justify-content-between gap-2 mb-3 flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "h6 fw-bold mb-0 text-dark",
						children: "PSP Portfolio Source Mapping"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "small text-muted mb-0",
						style: { fontSize: "0.72rem" },
						children: "SCADA own-generation columns and WBES schedule acronyms used for portfolio DSM."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex align-items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "btn theme-btn-outline theme-btn-mini d-flex align-items-center gap-2",
								onClick: handleLoadCurveHeaders,
								disabled: curveHeaderLoading || mappingLoading,
								title: `Read V6:AA6 and AE6 from curve file for ${singleDate}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
									size: 12,
									className: curveHeaderLoading ? "animate-spin-custom" : ""
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Load Curve Headers" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "btn theme-btn-outline theme-btn-mini d-flex align-items-center gap-2",
								onClick: loadPortfolioMapping,
								disabled: mappingLoading,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
									size: 12,
									className: mappingLoading ? "animate-spin-custom" : ""
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reload" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "btn theme-btn-primary theme-btn-mini d-flex align-items-center gap-2",
								onClick: handleSavePortfolioMapping,
								disabled: savingMapping || mappingLoading,
								children: [savingMapping ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "spinner-border spinner-border-sm",
									role: "status"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Mapping" })]
							})
						]
					})]
				}), mappingLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "d-flex justify-content-center align-items-center py-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "spinner-border text-success spinner-border-sm",
						role: "status"
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "table-responsive",
					style: {
						maxHeight: "340px",
						overflow: "auto"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "table table-hover align-middle theme-table mb-0",
						style: { minWidth: "1320px" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "0.55rem 0.7rem",
									width: "150px"
								},
								children: "State"
							}),
							portfolioMappingColumns.map(([key, label, width]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "0.55rem 0.7rem",
									width: `${width}px`
								},
								children: label
							}, key)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "0.55rem 0.7rem",
									width: "190px"
								},
								children: "Frequency Map WBES"
							})
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: portfolioMapping.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "fw-bold text-dark",
								style: {
									padding: "0.45rem 0.7rem",
									fontSize: "0.78rem"
								},
								children: row.name
							}),
							portfolioMappingColumns.map(([key]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								style: { padding: "0.35rem 0.45rem" },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "form-control theme-input py-1",
									value: row[key] || "",
									onChange: (e) => updatePortfolioMappingCell(idx, key, e.target.value),
									style: {
										fontSize: "0.74rem",
										minHeight: "28px"
									}
								})
							}, key)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "text-secondary",
								style: {
									padding: "0.45rem 0.7rem",
									fontSize: "0.73rem"
								},
								children: (row.wbes_candidates || []).join(", ") || "-"
							})
						] }, row.name || idx)) })]
					})
				})]
			})
		]
	}) });
}
export { PSPAdmin as default };
