import { B as storedPermissions, V as axios, z as pageKeyForPath } from "./index-GYm6gZE8.js";
// src/services/api.js
var BASE_URL = "/api";
axios.interceptors.request.use((config) => {
	config.metadata = { startTime: performance.now() };
	const method = (config.method || "GET").toUpperCase();
	const url = `${config.baseURL || ""}${config.url || ""}`;
	const token = localStorage.getItem("portalToken");
	if (token) config.headers.Authorization = `Bearer ${token}`;
	const isMutation = ![
		"GET",
		"HEAD",
		"OPTIONS"
	].includes(method);
	const isAuthRequest = url.includes("/crew/auth/login") || url.includes("/crew/auth/logout") || url.includes("/crew/auth/admin/access");
	const isWriteWithoutPagePermission = url.includes("/crew/notifications/read/") || url.includes("/crew/replacement/notifications/accept/") || url.includes("/crew/replacement/notifications/deny/") || url.includes("/psp/refresh-sources");
	if (isMutation && !isAuthRequest && !isWriteWithoutPagePermission) {
		const access = storedPermissions()[pageKeyForPath()];
		if (access && !access.write) {
			const error = /* @__PURE__ */ new Error("This page is read-only for your account.");
			error.code = "PAGE_READ_ONLY";
			return Promise.reject(error);
		}
	}
	console.log(`[API REQUEST] ${method} ${url}`);
	return config;
});
axios.interceptors.response.use((response) => {
	const startTime = response.config.metadata?.startTime;
	const durationMs = startTime ? Math.round(performance.now() - startTime) : 0;
	const method = (response.config.method || "GET").toUpperCase();
	const url = `${response.config.baseURL || ""}${response.config.url || ""}`;
	console.log(`[API RESPONSE] ${method} ${url} -> ${response.status} (${durationMs} ms)`);
	return response;
}, (error) => {
	const config = error.config || {};
	const startTime = config.metadata?.startTime;
	const durationMs = startTime ? Math.round(performance.now() - startTime) : 0;
	const method = (config.method || "GET").toUpperCase();
	const url = `${config.baseURL || ""}${config.url || ""}`;
	const status = error.response?.status || "NETWORK";
	console.error(`[API ERROR] ${method} ${url} -> ${status} (${durationMs} ms)`, error);
	return Promise.reject(error);
});
var API = {
	apiBaseUrl: BASE_URL,
	getDatabaseSyncReview: async () => {
		return (await axios.get(`${BASE_URL}/db-sync/review`)).data;
	},
	refreshDatabaseSyncReview: async () => {
		return (await axios.post(`${BASE_URL}/db-sync/review/refresh`)).data;
	},
	commitDatabaseSyncReview: async (rows) => {
		return (await axios.post(`${BASE_URL}/db-sync/review/commit`, rows)).data;
	},
	updateDatabaseSyncRtgStatic: async (rows) => {
		return (await axios.post(`${BASE_URL}/db-sync/review/update-rtg-static`, rows)).data;
	},
	fetchDbChanges: async () => {
		return (await axios.get(`${BASE_URL}/db-sync/preview`)).data;
	},
	commitDbChanges: async (data) => {
		return (await axios.post(`${BASE_URL}/db-sync/commit`, data, { headers: { "Content-Type": "application/json" } })).data;
	},
	previewMapChanges: async () => {
		return (await axios.get(`${BASE_URL}/db-sync/map-preview`)).data;
	},
	commitMapChanges: async () => {
		return (await axios.post(`${BASE_URL}/db-sync/map-commit`)).data;
	},
	fetchMapTable: async () => {
		return (await axios.get(`${BASE_URL}/map-table`)).data;
	},
	saveMapTable: async (payload) => {
		return (await axios.post(`${BASE_URL}/map-table/update`, payload)).data;
	},
	refreshRTGDashboard: async () => {
		console.log("USING NEW API FILE", BASE_URL);
		return (await axios.post(`${BASE_URL}/rtg-dashboard/refresh`)).data;
	},
	getRTGLiveData: async () => {
		return (await axios.get(`${BASE_URL}/rtg-dashboard/live`)).data;
	},
	getCurrentCRMSOutages: async (refresh = false) => {
		return (await axios.get(`${BASE_URL}/rtg-dashboard/current-crms-outages`, { params: { refresh } })).data;
	},
	getCurrentCRMSTransmissionOutages: async (refresh = false) => {
		return (await axios.get(`${BASE_URL}/rtg-dashboard/current-crms-transmission-outages`, { params: { refresh } })).data;
	},
	getISGSScheduleCheck: async () => {
		return (await axios.get(`${BASE_URL}/rtg-dashboard/isgs-schedule-check`)).data;
	},
	runISGSScheduleCheck: async () => {
		return (await axios.post(`${BASE_URL}/rtg-dashboard/isgs-schedule-check/run`)).data;
	},
	updateISGSScheduleCheckConfig: async (payload) => {
		return (await axios.put(`${BASE_URL}/rtg-dashboard/isgs-schedule-check/config`, payload)).data;
	},
	getRTGTodayTrend: async (dateStr) => {
		return (await axios.get(`${BASE_URL}/rtg-dashboard/trend/today`, { params: dateStr ? { date_str: dateStr } : {} })).data;
	},
	getRTGSnapshotTrend: async (dateStr, historicalOnly = false) => {
		const params = new URLSearchParams();
		if (dateStr) params.append("date_str", dateStr);
		if (historicalOnly) params.append("historical_only", "true");
		const query = params.toString();
		return (await axios.get(`${BASE_URL}/rtg-dashboard/trend/snapshot${query ? `?${query}` : ""}`)).data;
	},
	getRTGHistoricalOptions: async () => {
		return (await axios.get(`${BASE_URL}/rtg-dashboard/historical/options`)).data;
	},
	getRTGHistoricalMatrix: async (params) => {
		return (await axios.get(`${BASE_URL}/rtg-dashboard/historical/matrix`, {
			params,
			paramsSerializer: { indexes: null }
		})).data;
	},
	downloadRTGHistoricalMatrix: async (params) => {
		return await axios.get(`${BASE_URL}/rtg-dashboard/historical/download`, {
			params,
			paramsSerializer: { indexes: null },
			responseType: "blob"
		});
	},
	getPipelineStatus: async () => {
		return (await axios.get(`${BASE_URL}/pipeline/status`)).data;
	},
	getOutageCategoryRange: async (payload) => {
		return (await axios.post(`${BASE_URL}/pipeline/outage/category-range`, payload)).data;
	},
	getPspStatus: async (startDate, endDate) => {
		let url = `${BASE_URL}/psp/status`;
		if (startDate && endDate) url += `?start_date=${startDate}&end_date=${endDate}`;
		return (await axios.get(url)).data;
	},
	getPspSyncProgress: async () => {
		return (await axios.get(`${BASE_URL}/psp/sync-progress`)).data;
	},
	runPspRange: async (startDate, endDate) => {
		return (await axios.post(`${BASE_URL}/psp/run-range`, {
			start_date: startDate,
			end_date: endDate
		})).data;
	},
	syncPspDate: async (dateStr) => {
		return (await axios.post(`${BASE_URL}/psp/sync-date/${dateStr}`)).data;
	},
	getNldcDemandStatus: async (startDate, endDate) => {
		let url = `${BASE_URL}/psp/nldc-demand/status`;
		if (startDate && endDate) url += `?start_date=${startDate}&end_date=${endDate}`;
		return (await axios.get(url)).data;
	},
	getNldcDemandSyncProgress: async () => {
		return (await axios.get(`${BASE_URL}/psp/nldc-demand/sync-progress`)).data;
	},
	runNldcDemandRange: async (startDate, endDate) => {
		return (await axios.post(`${BASE_URL}/psp/nldc-demand/run-range`, {
			start_date: startDate,
			end_date: endDate
		})).data;
	},
	syncNldcDemandDate: async (dateStr) => {
		return (await axios.post(`${BASE_URL}/psp/nldc-demand/sync-date/${dateStr}`)).data;
	},
	getNldcDemandTrend: async (startDate, endDate) => {
		const params = new URLSearchParams();
		if (startDate) params.append("start_date", startDate);
		if (endDate) params.append("end_date", endDate);
		const query = params.toString();
		return (await axios.get(`${BASE_URL}/psp/nldc-demand/trend${query ? `?${query}` : ""}`)).data;
	},
	getIndia15MinDemandStatus: async (startDate, endDate) => {
		let url = `${BASE_URL}/psp/india-15-min-demand/status`;
		if (startDate && endDate) url += `?start_date=${startDate}&end_date=${endDate}`;
		return (await axios.get(url)).data;
	},
	getIndia15MinDemandSyncProgress: async () => {
		return (await axios.get(`${BASE_URL}/psp/india-15-min-demand/sync-progress`)).data;
	},
	runIndia15MinDemandRange: async (startDate, endDate) => {
		return (await axios.post(`${BASE_URL}/psp/india-15-min-demand/run-range`, {
			start_date: startDate,
			end_date: endDate
		})).data;
	},
	syncIndia15MinDemandDate: async (dateStr) => {
		return (await axios.post(`${BASE_URL}/psp/india-15-min-demand/sync-date/${dateStr}`)).data;
	},
	getIndia15MinGenerationBreakup: async (dateStr) => {
		const params = new URLSearchParams();
		if (dateStr) params.append("date_str", dateStr);
		const query = params.toString();
		return (await axios.get(`${BASE_URL}/psp/india-15-min-demand/generation-breakup${query ? `?${query}` : ""}`)).data;
	},
	getIndia15MinGenerationBreakupRange: async (startDate, endDate) => {
		const params = new URLSearchParams({
			start_date: startDate,
			end_date: endDate
		});
		return (await axios.get(`${BASE_URL}/psp/india-15-min-demand/generation-breakup-range?${params.toString()}`)).data;
	},
	downloadIndia15MinGenerationBreakup: async (dateStr, endDate = null) => {
		const params = new URLSearchParams();
		if (dateStr && endDate) {
			params.append("start_date", dateStr);
			params.append("end_date", endDate);
		} else if (dateStr) params.append("date_str", dateStr);
		const query = params.toString();
		return (await axios.get(`${BASE_URL}/psp/india-15-min-demand/generation-breakup/export${query ? `?${query}` : ""}`, { responseType: "blob" })).data;
	},
	getAllStateDemandStatus: async (startDate, endDate) => {
		let url = `${BASE_URL}/psp/all-state-demand/status`;
		if (startDate && endDate) url += `?start_date=${startDate}&end_date=${endDate}`;
		return (await axios.get(url)).data;
	},
	getAllStateDemandSyncProgress: async () => {
		return (await axios.get(`${BASE_URL}/psp/all-state-demand/sync-progress`)).data;
	},
	runAllStateDemandRange: async (startDate, endDate) => {
		return (await axios.post(`${BASE_URL}/psp/all-state-demand/run-range`, {
			start_date: startDate,
			end_date: endDate
		})).data;
	},
	syncAllStateDemandDate: async (dateStr) => {
		return (await axios.post(`${BASE_URL}/psp/all-state-demand/sync-date/${dateStr}`)).data;
	},
	getPspConfig: async () => {
		return (await axios.get(`${BASE_URL}/psp/config`)).data;
	},
	savePspConfig: async (payload) => {
		return (await axios.post(`${BASE_URL}/psp/config`, payload)).data;
	},
	getPspPortfolioMapping: async () => {
		return (await axios.get(`${BASE_URL}/psp/portfolio-mapping`)).data;
	},
	savePspPortfolioMapping: async (payload) => {
		return (await axios.put(`${BASE_URL}/psp/portfolio-mapping`, payload, { headers: { "Content-Type": "application/json" } })).data;
	},
	getPspPowerSystemBase: async (dateStr) => {
		const params = dateStr ? `?date_str=${dateStr}` : "";
		return (await axios.get(`${BASE_URL}/psp/power-system-base${params}`)).data;
	},
	savePspPowerSystemBase: async (payload) => {
		return (await axios.put(`${BASE_URL}/psp/power-system-base`, payload, { headers: { "Content-Type": "application/json" } })).data;
	},
	getPspAnalytics: async () => {
		return (await axios.get(`${BASE_URL}/psp/analytics`)).data;
	},
	getPspEnergyTrend: async (startDate, endDate) => {
		const params = new URLSearchParams();
		if (startDate) params.append("start_date", startDate);
		if (endDate) params.append("end_date", endDate);
		const query = params.toString();
		return (await axios.get(`${BASE_URL}/psp/energy-trend${query ? `?${query}` : ""}`)).data;
	},
	getPspEnergyConsumption: async (dateStr) => {
		const params = dateStr ? `?date_str=${dateStr}` : "";
		return (await axios.get(`${BASE_URL}/psp/energy-consumption${params}`)).data;
	},
	getPspEnergyBreakdown: async (dateStr) => {
		const params = dateStr ? `?date_str=${dateStr}` : "";
		return (await axios.get(`${BASE_URL}/psp/energy-breakdown${params}`)).data;
	},
	getPspStateGenerationSources: async (dateStr) => {
		const params = dateStr ? `?date_str=${dateStr}` : "";
		return (await axios.get(`${BASE_URL}/psp/state-generation-sources${params}`)).data;
	},
	getPspPortfolioBreakdown: async (dateStr) => {
		const params = dateStr ? `?date_str=${dateStr}` : "";
		return (await axios.get(`${BASE_URL}/psp/portfolio-demand-breakdown${params}`)).data;
	},
	getPspHighestRecords: async () => {
		return (await axios.get(`${BASE_URL}/psp/highest-records`)).data;
	},
	getPspPowerPosition: async (dateStr) => {
		const params = dateStr ? `?date_str=${dateStr}` : "";
		return (await axios.get(`${BASE_URL}/psp/power-position${params}`)).data;
	},
	getPspPowerSystemData: async (dateStr) => {
		const params = dateStr ? `?date_str=${dateStr}` : "";
		return (await axios.get(`${BASE_URL}/psp/power-system-data${params}`)).data;
	},
	getMobileBriefing: async (dateStr) => {
		const params = dateStr ? `?date_str=${dateStr}` : "";
		return (await axios.get(`${BASE_URL}/reports/mobile-briefing${params}`)).data;
	},
	sendMobileBriefing: async (payload) => {
		return (await axios.post(`${BASE_URL}/reports/mobile-briefing/send`, payload)).data;
	},
	getPspReportChecking: async (dateStr, includeCurve = false) => {
		const params = new URLSearchParams();
		if (dateStr) params.append("date_str", dateStr);
		if (includeCurve) params.append("include_curve", "true");
		const query = params.toString();
		return (await axios.get(`${BASE_URL}/psp/report-checking${query ? `?${query}` : ""}`)).data;
	},
	getPspExcelCompare: async (dateStr) => {
		const params = new URLSearchParams();
		if (dateStr) params.append("date_str", dateStr);
		const query = params.toString();
		return (await axios.get(`${BASE_URL}/psp/report-checking/excel-compare${query ? `?${query}` : ""}`)).data;
	},
	getPspExcelDeepCheck: async (dateStr) => {
		const params = new URLSearchParams();
		if (dateStr) params.append("date_str", dateStr);
		const query = params.toString();
		return (await axios.get(`${BASE_URL}/psp/report-checking/excel-deep-check${query ? `?${query}` : ""}`)).data;
	},
	refreshPspSources: async (dateStr) => {
		const params = new URLSearchParams();
		if (dateStr) params.append("date_str", dateStr);
		const query = params.toString();
		return (await axios.post(`${BASE_URL}/psp/refresh-sources${query ? `?${query}` : ""}`)).data;
	},
	getPspShortageTrend: async (startDate, endDate, state) => {
		const params = new URLSearchParams();
		if (startDate) params.append("start_date", startDate);
		if (endDate) params.append("end_date", endDate);
		if (state) params.append("state", state);
		const query = params.toString();
		return (await axios.get(`${BASE_URL}/psp/report-checking/shortage-trend${query ? `?${query}` : ""}`)).data;
	},
	getPspFrequencyTrend: async (startDate, endDate) => {
		const params = new URLSearchParams();
		if (startDate) params.append("start_date", startDate);
		if (endDate) params.append("end_date", endDate);
		const query = params.toString();
		return (await axios.get(`${BASE_URL}/psp/report-checking/frequency-trend${query ? `?${query}` : ""}`)).data;
	},
	getPspCurveHeaders: async (dateStr) => {
		const params = dateStr ? `?date_str=${dateStr}` : "";
		return (await axios.get(`${BASE_URL}/psp/portfolio-curve-headers${params}`)).data;
	},
	getPspGeneratingStations: async (state, dateStr) => {
		const params = new URLSearchParams();
		if (state) params.append("state", state);
		if (dateStr) params.append("date_str", dateStr);
		return (await axios.get(`${BASE_URL}/psp/power-system-generating-stations?${params.toString()}`)).data;
	},
	getPspLoadshedding: async (dateStr, refresh = false) => {
		const params = new URLSearchParams();
		if (dateStr) params.append("date_str", dateStr);
		if (refresh) params.append("refresh", "true");
		return (await axios.get(`${BASE_URL}/psp/loadshedding?${params.toString()}`)).data;
	},
	getPspGenerationOutageChanges: async (dateStr, refresh = false) => {
		const params = new URLSearchParams();
		if (dateStr) params.append("date_str", dateStr);
		if (refresh) params.append("refresh", "true");
		return (await axios.get(`${BASE_URL}/psp/generation-outage-changes?${params.toString()}`)).data;
	},
	getPspVoltageProfile: async (dateStr) => {
		const params = dateStr ? `?date_str=${dateStr}` : "";
		return (await axios.get(`${BASE_URL}/psp/voltage-profile${params}`)).data;
	},
	getPspVoltageProfileTrend: async (startDate, endDate, stations = []) => {
		const params = new URLSearchParams();
		if (startDate) params.append("start_date", startDate);
		if (endDate) params.append("end_date", endDate);
		if (stations.length) params.append("stations", stations.join(","));
		const query = params.toString();
		return (await axios.get(`${BASE_URL}/psp/voltage-profile-trend${query ? `?${query}` : ""}`)).data;
	},
	getPspPowerExchange: async (dateStr) => {
		const params = dateStr ? `?date_str=${dateStr}` : "";
		return (await axios.get(`${BASE_URL}/psp/power-exchange${params}`)).data;
	},
	getPspPowerExchangeRange: async (startDate, endDate) => {
		const params = new URLSearchParams();
		if (startDate) params.append("start_date", startDate);
		if (endDate) params.append("end_date", endDate);
		const query = params.toString();
		return (await axios.get(`${BASE_URL}/psp/power-exchange-range${query ? `?${query}` : ""}`)).data;
	},
	getMisDiurnalCurve: async (payload) => {
		return (await axios.post(`${BASE_URL}/psp/mis/diurnal-curve`, payload)).data;
	},
	getMisPspSnapshotOutput: async (payload) => {
		return (await axios.post(`${BASE_URL}/psp/mis/psp-snapshot-output`, payload)).data;
	},
	getMisVoltageNames: async (startDate, endDate) => {
		const params = new URLSearchParams();
		params.append("start_date", startDate);
		params.append("end_date", endDate);
		return (await axios.get(`${BASE_URL}/psp/mis/voltage-names?${params.toString()}`)).data;
	},
	getMisVoltageProfile: async (payload) => {
		return (await axios.post(`${BASE_URL}/psp/mis/voltage-profile`, payload)).data;
	},
	getMisReactorSwitching: async (payload) => {
		return (await axios.post(`${BASE_URL}/psp/mis/reactor-switching`, payload)).data;
	},
	getMisElementNames: async (elementType) => {
		const params = new URLSearchParams();
		params.append("element_type", elementType);
		return (await axios.get(`${BASE_URL}/psp/mis/element-names?${params.toString()}`)).data;
	},
	getMisPlannedOutageUnitNames: async (elementType) => {
		const params = new URLSearchParams();
		if (elementType) params.append("element_type", elementType);
		const query = params.toString();
		return (await axios.get(`${BASE_URL}/psp/mis/planned-outage/unit-names${query ? `?${query}` : ""}`)).data;
	},
	getMisPlannedOutageEntries: async (elementType = "") => {
		const params = new URLSearchParams();
		if (elementType) params.append("element_type", elementType);
		const query = params.toString();
		return (await axios.get(`${BASE_URL}/psp/mis/planned-outage/entries${query ? `?${query}` : ""}`)).data;
	},
	createMisPlannedOutageEntry: async (payload) => {
		return (await axios.post(`${BASE_URL}/psp/mis/planned-outage/entries`, payload)).data;
	},
	updateMisPlannedOutageEntry: async (entryId, payload) => {
		return (await axios.put(`${BASE_URL}/psp/mis/planned-outage/entries/${entryId}`, payload)).data;
	},
	getMisOutageAnalysis: async (payload) => {
		return (await axios.post(`${BASE_URL}/psp/mis/outage-analysis`, payload)).data;
	},
	getOldLogbookHistoricalOutages: async ({ kind = "all", startDate, endDate, search = "", elementType = "", limit = 1e3, skip = 0 } = {}) => {
		const params = new URLSearchParams();
		params.append("kind", kind);
		params.append("limit", String(limit));
		params.append("skip", String(skip));
		if (startDate) params.append("start_date", startDate);
		if (endDate) params.append("end_date", endDate);
		if (search) params.append("search", search);
		if (elementType) params.append("element_type", elementType);
		return (await axios.get(`${BASE_URL}/old-logbook/historical-outages?${params.toString()}`)).data;
	},
	downloadOldLogbookExcel: async ({ kind = "all", startDate, endDate, search = "", elementType = "" } = {}) => {
		const params = new URLSearchParams();
		params.append("kind", kind);
		if (startDate) params.append("start_date", startDate);
		if (endDate) params.append("end_date", endDate);
		if (search) params.append("search", search);
		if (elementType) params.append("element_type", elementType);
		return (await axios.get(`${BASE_URL}/old-logbook/historical-outages/export?${params.toString()}`, { responseType: "blob" })).data;
	},
	getOldLogbookViolationMeta: async () => {
		return (await axios.get(`${BASE_URL}/old-logbook/violation-messages/meta`)).data;
	},
	getOldLogbookViolationMessages: async ({ startDate, endDate, search = "", constituent = "", violationTypes = [], subViolationTypes = [], grouping = "daily", matrixGrouping = "daily", limit = 100, skip = 0 } = {}) => {
		const params = new URLSearchParams({
			start_date: startDate,
			end_date: endDate,
			grouping,
			matrix_grouping: matrixGrouping,
			limit: String(limit),
			skip: String(skip)
		});
		if (search) params.append("search", search);
		if (constituent) params.append("constituent", constituent);
		violationTypes.forEach((value) => params.append("violation_type", value));
		subViolationTypes.forEach((value) => params.append("sub_violation_type", value));
		return (await axios.get(`${BASE_URL}/old-logbook/violation-messages?${params.toString()}`)).data;
	},
	downloadOldLogbookViolationExcel: async ({ startDate, endDate, search = "", constituent = "", violationTypes = [], subViolationTypes = [], grouping = "daily", matrixGrouping = "daily" } = {}) => {
		const params = new URLSearchParams({
			start_date: startDate,
			end_date: endDate,
			grouping,
			matrix_grouping: matrixGrouping
		});
		if (search) params.append("search", search);
		if (constituent) params.append("constituent", constituent);
		violationTypes.forEach((value) => params.append("violation_type", value));
		subViolationTypes.forEach((value) => params.append("sub_violation_type", value));
		return (await axios.get(`${BASE_URL}/old-logbook/violation-messages/export?${params.toString()}`, { responseType: "blob" })).data;
	},
	downloadOldLogbookViolationPdf: async ({ startDate, endDate, search = "", constituent = "", violationTypes = [], subViolationTypes = [], matrixGrouping = "daily" } = {}) => {
		const params = new URLSearchParams({
			start_date: startDate,
			end_date: endDate,
			matrix_grouping: matrixGrouping
		});
		if (search) params.append("search", search);
		if (constituent) params.append("constituent", constituent);
		violationTypes.forEach((value) => params.append("violation_type", value));
		subViolationTypes.forEach((value) => params.append("sub_violation_type", value));
		return (await axios.get(`${BASE_URL}/old-logbook/violation-messages/export-pdf?${params.toString()}`, { responseType: "blob" })).data;
	},
	getOutageMlOverview: async () => (await axios.get(`${BASE_URL}/outage-ml/overview`)).data,
	getOutageMlTaxonomy: async () => (await axios.get(`${BASE_URL}/outage-ml/taxonomy`)).data,
	createOutageMlTaxonomy: async (payload) => (await axios.post(`${BASE_URL}/outage-ml/taxonomy`, payload)).data,
	updateOutageMlTaxonomy: async (id, payload) => (await axios.put(`${BASE_URL}/outage-ml/taxonomy/${id}`, payload)).data,
	archiveOutageMlTaxonomy: async (id) => (await axios.delete(`${BASE_URL}/outage-ml/taxonomy/${id}`)).data,
	importOutageMlOldLogbook: async () => (await axios.post(`${BASE_URL}/outage-ml/import-old-logbook`)).data,
	getOutageMlRecords: async (filters = {}) => {
		const params = new URLSearchParams();
		Object.entries(filters).forEach(([name, value]) => {
			if (value !== void 0 && value !== null && value !== "") params.set(name, String(value));
		});
		return (await axios.get(`${BASE_URL}/outage-ml/records?${params.toString()}`)).data;
	},
	updateOutageMlRecord: async (id, payload) => (await axios.put(`${BASE_URL}/outage-ml/records/${id}`, payload)).data,
	updateOutageMlRecords: async (payload) => (await axios.put(`${BASE_URL}/outage-ml/records`, payload)).data,
	updateOutageMlFilteredUse: async (payload) => (await axios.post(`${BASE_URL}/outage-ml/records/bulk-use`, payload)).data,
	trainOutageMlModels: async (payload) => (await axios.post(`${BASE_URL}/outage-ml/train`, payload)).data,
	getOutageMlVersions: async () => (await axios.get(`${BASE_URL}/outage-ml/versions`)).data,
	activateOutageMlVersion: async (id) => (await axios.put(`${BASE_URL}/outage-ml/versions/${id}/activate`)).data,
	archiveOutageMlVersion: async (id) => (await axios.put(`${BASE_URL}/outage-ml/versions/${id}/archive`)).data,
	predictOutageMl: async (payload) => (await axios.post(`${BASE_URL}/outage-ml/predict`, payload)).data,
	downloadOutageMlDataset: async (format = "csv") => (await axios.get(`${BASE_URL}/outage-ml/dataset/export?format=${format}`, { responseType: "blob" })).data,
	downloadOutageMlVersion: async (id) => (await axios.get(`${BASE_URL}/outage-ml/versions/${id}/download`, { responseType: "blob" })).data,
	validatePspVoltageDump: async (file) => {
		const form = new FormData();
		form.append("file", file);
		return (await axios.post(`${BASE_URL}/data-validation/psp-voltage/validate`, form)).data;
	},
	generatePspVoltageReport: async (reportDate) => (await axios.post(`${BASE_URL}/data-validation/psp-voltage/generate`, { reportDate })).data,
	previewPspVoltageMail: async (reportId) => (await axios.post(`${BASE_URL}/data-validation/psp-voltage/mail-preview`, { reportId })).data,
	sendPspVoltageMail: async (reportId, draft = {}) => (await axios.post(`${BASE_URL}/data-validation/psp-voltage/send-mail`, {
		reportId,
		...draft
	})).data,
	downloadPspVoltageValidation: async (reportId) => {
		return (await axios.get(`${BASE_URL}/data-validation/psp-voltage/${reportId}/excel`, { responseType: "blob" })).data;
	},
	getFrequencyPlantMapping: async () => {
		return (await axios.get(`${BASE_URL}/frequency/plant-mapping`)).data;
	},
	getScheduleDataGenerators: async () => (await axios.get(`${BASE_URL}/frequency/schedule-data/generators`)).data,
	getScheduleData: async (params) => (await axios.get(`${BASE_URL}/frequency/schedule-data`, { params })).data,
	getScheduleDataRaw: async (params) => (await axios.get(`${BASE_URL}/frequency/schedule-data/raw`, { params })).data,
	getScheduleDataActual: async (params) => (await axios.get(`${BASE_URL}/frequency/schedule-data/actual`, { params })).data,
	exportScheduleDataExcel: async (payload) => (await axios.post(`${BASE_URL}/frequency/schedule-data/export-excel`, payload, { responseType: "blob" })).data,
	sendScheduleDataChartMail: async (payload) => (await axios.post(`${BASE_URL}/frequency/schedule-data/send-chart-mail`, payload)).data,
	getFrequencyReportData: async (date) => {
		return (await axios.get(`${BASE_URL}/frequency/report-data?date=${date}`)).data;
	},
	uploadScadaFile: async (file) => {
		const form = new FormData();
		form.append("file", file);
		return (await axios.post(`${BASE_URL}/frequency/upload-scada`, form)).data;
	},
	saveFrequencyPlantMapping: async (payload) => {
		return (await axios.put(`${BASE_URL}/frequency/plant-mapping`, payload, { headers: { "Content-Type": "application/json" } })).data;
	},
	getFrequencyCrmsMessages: async (startTime, endTime) => {
		return (await axios.get(`${BASE_URL}/frequency/crms-messages`, { params: {
			start_time: startTime,
			end_time: endTime,
			_t: Date.now()
		} })).data;
	},
	getFrequencyMessageTimeline: async (ranges) => {
		return (await axios.post(`${BASE_URL}/frequency/message-timeline`, { ranges })).data;
	},
	getFrequencyCrmsTransmissionLines: async (startTime, endTime) => {
		return (await axios.get(`${BASE_URL}/frequency/crms-transmission-lines`, { params: {
			start_time: startTime,
			end_time: endTime,
			_t: Date.now()
		} })).data;
	},
	exportFrequencyExcel: async (payload) => {
		return (await axios.post(`${BASE_URL}/frequency/export-excel`, payload, {
			headers: { "Content-Type": "application/json" },
			responseType: "blob"
		})).data;
	},
	checkRtgStatus: async (startTime, endTime) => {
		return (await axios.get(`${BASE_URL}/frequency/check-rtg-status`, { params: {
			start_time: startTime,
			end_time: endTime,
			_t: Date.now()
		} })).data;
	},
	processFrequencyReport: async (startTime, endTime, entities, file) => {
		const cleanedEntities = (entities || []).map((e) => {
			const { series, statistics, ...rest } = e;
			return rest;
		});
		const form = new FormData();
		form.append("start_time", startTime);
		form.append("end_time", endTime);
		form.append("entities", JSON.stringify(cleanedEntities));
		form.append("file", file);
		return (await axios.post(`${BASE_URL}/frequency/process-report`, form)).data;
	},
	downloadFrequencyDocx: async (payload) => {
		return (await axios.post(`${BASE_URL}/frequency/download-docx`, payload, {
			headers: { "Content-Type": "application/json" },
			responseType: "blob"
		})).data;
	},
	downloadFrequencyPdf: async (payload) => {
		return (await axios.post(`${BASE_URL}/frequency/download-pdf`, payload, {
			headers: { "Content-Type": "application/json" },
			responseType: "blob"
		})).data;
	},
	downloadFrequencyExcel: async (payload) => {
		return (await axios.post(`${BASE_URL}/frequency/download-excel`, payload, {
			headers: { "Content-Type": "application/json" },
			responseType: "blob"
		})).data;
	},
	getRawData: async (plantId, date, source, wbesName) => {
		return (await axios.get(`${BASE_URL}/frequency/raw-data`, { params: {
			plant_id: plantId,
			date,
			source,
			wbes_name: wbesName
		} })).data;
	},
	saveRawData: async (payload) => {
		return (await axios.post(`${BASE_URL}/frequency/raw-data`, payload, { headers: { "Content-Type": "application/json" } })).data;
	},
	uploadTempFile: async (file) => {
		const form = new FormData();
		form.append("file", file);
		return (await axios.post(`${BASE_URL}/frequency/upload-temp-file`, form)).data;
	},
	getCurveFrequencySeries: async (startDate, endDate, signal, refresh = false) => (await axios.get(`${BASE_URL}/frequency/curve-series`, {
		params: {
			start_date: startDate,
			end_date: endDate,
			refresh
		},
		signal
	})).data,
	downloadCurveFrequencyExcel: async (startDate, endDate, points = null) => {
		return (await axios.post(`${BASE_URL}/frequency/curve-series/export-excel`, {
			start_date: startDate,
			end_date: endDate,
			points: points && points.length ? points : void 0
		}, { responseType: "blob" })).data;
	},
	checkFrequencyPeriods: async (periods, signal) => (await axios.post(`${BASE_URL}/frequency/analysis/check-periods`, { periods }, { signal })).data,
	exportMapping: async () => {
		return (await axios.get(`${BASE_URL}/frequency/export-mapping`, { responseType: "blob" })).data;
	},
	importMapping: async (file) => {
		const form = new FormData();
		form.append("file", file);
		return (await axios.post(`${BASE_URL}/frequency/import-mapping`, form)).data;
	},
	getAvailableDates: async () => {
		return (await axios.get(`${BASE_URL}/frequency/available-dates`)).data;
	},
	getFrequencyEvents: async () => {
		return (await axios.get(`${BASE_URL}/frequency/events`)).data;
	},
	uploadFrequencyAnalysis: async (file) => {
		const form = new FormData();
		form.append("file", file);
		return (await axios.post(`${BASE_URL}/frequency/analysis/upload`, form)).data;
	},
	createFrequencyAnalysisSession: async (fileId) => (await axios.post(`${BASE_URL}/frequency/analysis/from-temp`, { file_id: fileId })).data,
	runFrequencyAnalysis: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/run`, payload)).data,
	runLongPeriodPlot: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/long-period-plot`, payload)).data,
	exportLongPeriodPlot: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/long-period-export`, payload, { responseType: "blob" })).data,
	consolidateFrequencyAnalysis: async (sources, event_type = "low") => (await axios.post(`${BASE_URL}/frequency/analysis/consolidate`, {
		sources,
		event_type
	})).data,
	fetchFrequencySources: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/fetch-sources`, payload)).data,
	savePreparedFrequencyEvents: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/save-periods`, payload)).data,
	getFrequencyAnalysisTable: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/table`, payload)).data,
	getFrequencyAnalysisChart: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/chart`, payload)).data,
	exportFrequencyAnalysis: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/export`, payload, { responseType: payload.format === "html" ? "json" : "blob" })).data,
	getOdFrequencyPlots: async (sessionToken) => (await axios.get(`${BASE_URL}/frequency/analysis/od-frequency/${encodeURIComponent(sessionToken)}`)).data,
	downloadOdFrequencyStatistics: async (sessionToken) => (await axios.get(`${BASE_URL}/frequency/analysis/od-frequency-download/${encodeURIComponent(sessionToken)}/statistics`, { responseType: "blob" })).data,
	downloadOdFrequencyZip: async (sessionToken) => (await axios.get(`${BASE_URL}/frequency/analysis/od-frequency-download/${encodeURIComponent(sessionToken)}/zip`, { responseType: "blob" })).data,
	downloadOdFrequencyPlot: async (sessionToken, state) => (await axios.get(`${BASE_URL}/frequency/analysis/od-frequency-download/${encodeURIComponent(sessionToken)}/plot/${encodeURIComponent(state)}`, { responseType: "blob" })).data,
	getFrequencyEventTables: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/event-tables`, payload)).data,
	downloadFrequencyEventTablesExcel: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/event-tables/excel`, payload, { responseType: "blob" })).data,
	getFrequencyCurves: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/frequency-curves`, payload)).data,
	downloadFrequencyCurvePlot: async (curveType, payload) => (await axios.post(`${BASE_URL}/frequency/analysis/frequency-curves/download/${encodeURIComponent(curveType)}`, payload, { responseType: "blob" })).data,
	getContinuousDrawal: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/continuous-drawal`, payload)).data,
	getStateHeatmaps: async (sessionToken) => (await axios.get(`${BASE_URL}/frequency/analysis/state-heatmaps/${encodeURIComponent(sessionToken)}`)).data,
	downloadStateHeatmapPlot: async (sessionToken, state) => (await axios.get(`${BASE_URL}/frequency/analysis/state-heatmaps-download/${encodeURIComponent(sessionToken)}/plot/${encodeURIComponent(state)}`, { responseType: "blob" })).data,
	downloadStateHeatmapsZip: async (sessionToken) => (await axios.get(`${BASE_URL}/frequency/analysis/state-heatmaps-download/${encodeURIComponent(sessionToken)}/zip`, { responseType: "blob" })).data,
	downloadStateHeatmapsExcel: async (sessionToken) => (await axios.get(`${BASE_URL}/frequency/analysis/state-heatmaps-download/${encodeURIComponent(sessionToken)}/excel`, { responseType: "blob" })).data,
	releaseFrequencyAnalysis: async (token) => (await axios.delete(`${BASE_URL}/frequency/analysis/session/${encodeURIComponent(token)}`)).data,
	getSavedFrequencyAnalysis: async (eventIds, refresh = false) => (await axios.post(`${BASE_URL}/frequency/events/report-analysis`, {
		event_ids: eventIds,
		refresh
	})).data,
	exportSavedFrequencyReport: async (payload) => (await axios.post(`${BASE_URL}/frequency/events/report-export`, payload, { responseType: payload.format === "html" ? "json" : "blob" })).data,
	getStackedFrequencyEvents: async (payload) => {
		return (await axios.post(`${BASE_URL}/frequency/events/stacked-comparison`, payload, { headers: { "Content-Type": "application/json" } })).data;
	},
	createFrequencyEvent: async (payload) => {
		return (await axios.post(`${BASE_URL}/frequency/events`, payload, { headers: { "Content-Type": "application/json" } })).data;
	},
	deleteFrequencyEvent: async (eventId) => {
		return (await axios.delete(`${BASE_URL}/frequency/events/${encodeURIComponent(eventId)}`)).data;
	},
	resyncSource: async (payload) => {
		return (await axios.post(`${BASE_URL}/frequency/resync-source`, payload)).data;
	},
	createFrequencyReportJob: async (fileId, startTime, endTime, entities, eventId = "", eventType = "low", includeGenerationComparison = false) => {
		const clean = (entities || []).map((e) => {
			const { series, statistics, ...rest } = e;
			return rest;
		});
		return (await axios.post(`${BASE_URL}/frequency/process-report-job`, {
			file_id: fileId,
			start_time: startTime,
			end_time: endTime,
			entities: clean,
			event_id: eventId || "",
			event_type: eventType || "low",
			include_generation_comparison: !!includeGenerationComparison
		}, { headers: { "Content-Type": "application/json" } })).data;
	},
	getSSEUrl: (jobId) => {
		return `${BASE_URL}/frequency/process-report-sse?job_id=${encodeURIComponent(jobId)}`;
	},
	getDsoMaster: async () => {
		return (await axios.get(`${BASE_URL}/dso-reports/master`)).data;
	},
	getSriReport: async (reportDate) => {
		return (await axios.get(`${BASE_URL}/sri/report`, { params: { report_date: reportDate } })).data;
	},
	saveSriReport: async (reportDate, sections) => {
		return (await axios.put(`${BASE_URL}/sri/report/${reportDate}`, { sections })).data;
	},
	resetSriReport: async (reportDate) => {
		return (await axios.delete(`${BASE_URL}/sri/report/${reportDate}/edits`)).data;
	},
	downloadSriReport: async (reportDate, format) => {
		return (await axios.get(`${BASE_URL}/sri/export.${format}`, {
			params: { report_date: reportDate },
			responseType: "blob"
		})).data;
	},
	saveDsoMaster: async (limits) => {
		return (await axios.put(`${BASE_URL}/dso-reports/master`, { limits })).data;
	},
	getDsoReport: async (reportType, reportDate) => {
		return (await axios.get(`${BASE_URL}/dso-reports/${reportType}/${reportDate}`)).data;
	},
	fetchDsoCrmsOutageData: async (reportType, reportDate) => {
		return (await axios.post(`${BASE_URL}/dso-reports/${reportType}/${reportDate}/fetch-crms`)).data;
	},
	saveDsoReport: async (reportType, reportDate, payload) => {
		return (await axios.put(`${BASE_URL}/dso-reports/${reportType}/${reportDate}`, payload)).data;
	},
	processDsoReport: async ({ reportType, reportDate, importantEvents, sicName, overwrite = false, file }) => {
		const form = new FormData();
		form.append("report_type", reportType);
		form.append("report_date", reportDate);
		form.append("important_events", importantEvents || "");
		form.append("sic_name", sicName || "");
		form.append("overwrite", overwrite ? "true" : "false");
		form.append("file", file);
		return (await axios.post(`${BASE_URL}/dso-reports/process`, form)).data;
	},
	getDsoSyncConfig: async () => {
		return (await axios.get(`${BASE_URL}/dso-reports/sync-config`)).data;
	},
	saveDsoSyncConfig: async (sourcePath) => {
		return (await axios.put(`${BASE_URL}/dso-reports/sync-config`, { source_path: sourcePath })).data;
	},
	syncDsoReport: async ({ reportType, reportDate, importantEvents, sicName, overwrite = true }) => {
		const form = new FormData();
		form.append("report_type", reportType);
		form.append("report_date", reportDate);
		form.append("important_events", importantEvents || "");
		form.append("sic_name", sicName || "");
		form.append("overwrite", overwrite ? "true" : "false");
		return (await axios.post(`${BASE_URL}/dso-reports/sync`, form)).data;
	},
	deleteDsoReport: async (reportType, reportDate) => {
		return (await axios.delete(`${BASE_URL}/dso-reports/${reportType}/${reportDate}`)).data;
	},
	getIndiaOneMinuteDates: async () => {
		return (await axios.get(`${BASE_URL}/dso-reports/india-1-min/dates`)).data;
	},
	getIndiaOneMinuteData: async (dataDate) => {
		return (await axios.get(`${BASE_URL}/dso-reports/india-1-min/data/${dataDate}`)).data;
	},
	uploadIndiaOneMinuteData: async (file) => {
		const form = new FormData();
		form.append("file", file);
		return (await axios.post(`${BASE_URL}/dso-reports/india-1-min/upload`, form)).data;
	},
	dsoReportExcelUrl: (reportType, reportDate) => `${BASE_URL}/dso-reports/${reportType}/${reportDate}/excel`,
	dsoReportPdfUrl: (reportType, reportDate) => `${BASE_URL}/dso-reports/${reportType}/${reportDate}/pdf`,
	getPlantDeviationStatic: async (reportDate, refresh = false) => {
		return (await axios.get(`${BASE_URL}/plant-deviation/static`, { params: {
			report_date: reportDate,
			refresh
		} })).data;
	},
	getPlantDeviationDayAhead: async (reportDate, refresh = false) => {
		return (await axios.get(`${BASE_URL}/plant-deviation/day-ahead`, { params: {
			report_date: reportDate,
			refresh
		} })).data;
	},
	downloadPlantDeviationDayAhead: async (reportDate) => {
		return (await axios.get(`${BASE_URL}/plant-deviation/day-ahead/excel`, {
			params: { report_date: reportDate },
			responseType: "blob"
		})).data;
	},
	savePlantDeviationDayAhead: async (payload) => {
		return (await axios.put(`${BASE_URL}/plant-deviation/day-ahead/save`, payload)).data;
	},
	getPlantDeviationAllIndia: async (reportDate, fetchMail = false) => {
		return (await axios.get(`${BASE_URL}/plant-deviation/all-india`, { params: {
			report_date: reportDate,
			fetch_mail: fetchMail
		} })).data;
	},
	downloadPlantDeviationAllIndia: async (reportDate) => {
		return (await axios.get(`${BASE_URL}/plant-deviation/all-india/excel`, {
			params: { report_date: reportDate },
			responseType: "blob"
		})).data;
	},
	savePlantDeviationEdit: async (plantId, payload) => {
		return (await axios.put(`${BASE_URL}/plant-deviation/static/edits/${encodeURIComponent(plantId)}`, payload)).data;
	},
	savePlantDeviationEdits: async (payload) => {
		return (await axios.put(`${BASE_URL}/plant-deviation/static/edits`, payload)).data;
	},
	downloadPlantDeviationStatic: async (reportDate) => {
		return (await axios.get(`${BASE_URL}/plant-deviation/static/excel`, {
			params: { report_date: reportDate },
			responseType: "blob"
		})).data;
	},
	getPowerGridData: async () => {
		return (await axios.get(`${BASE_URL}/power-map/data`)).data;
	},
	getPowerGridStatus: async () => {
		return (await axios.get(`${BASE_URL}/power-map/status`)).data;
	},
	syncPowerGridLive: async () => {
		return (await axios.post(`${BASE_URL}/power-map/sync-live`)).data;
	},
	importPowerGridData: async (payload) => {
		return (await axios.post(`${BASE_URL}/power-map/import`, payload)).data;
	},
	importPowerGridFile: async (file) => {
		const form = new FormData();
		form.append("file", file);
		return (await axios.post(`${BASE_URL}/power-map/import-file`, form, { headers: { "Content-Type": "multipart/form-data" } })).data;
	},
	resetPowerGridData: async () => {
		return (await axios.post(`${BASE_URL}/power-map/reset`)).data;
	},
	downloadPowerGridGeoJsonUrl: () => `${BASE_URL}/power-map/export`,
	getCRMSCodebookElements: async (elementType = "AC_TRANSMISSION_LINE_CIRCUIT") => {
		return (await axios.get(`${BASE_URL}/power-map/crms-elements`, { params: { elementType } })).data;
	},
	getCRMSMappings: async () => {
		return (await axios.get(`${BASE_URL}/power-map/crms-mappings`)).data;
	},
	saveCRMSMappings: async (mappings) => {
		return (await axios.post(`${BASE_URL}/power-map/crms-mappings`, { mappings })).data;
	},
	autoMatchCRMSElements: async (elementType = "AC_TRANSMISSION_LINE_CIRCUIT") => {
		return (await axios.post(`${BASE_URL}/power-map/crms-auto-match`, null, { params: { elementType } })).data;
	},
	getWeatherCities: async () => {
		return (await axios.get(`${BASE_URL}/weather/cities`)).data;
	},
	getNasaPowerWeather: async ({ latitude, longitude, start = "20240101", end = "20241231", parameters = "T2M,T2MDEW,T2MWET,TS,T2M_RANGE,T2M_MAX,T2M_MIN", cityName = null, refresh = false }) => {
		return (await axios.get(`${BASE_URL}/weather/nasa-power/point`, { params: {
			latitude,
			longitude,
			start,
			end,
			parameters,
			city_name: cityName,
			refresh
		} })).data;
	},
	getBatchNasaWeather: async (locations, start = "20240101", end = "20241231") => {
		return (await axios.post(`${BASE_URL}/weather/nasa-power/batch`, {
			locations,
			start,
			end
		})).data;
	},
	getNasaPowerExportUrl: (latitude, longitude, start = "20240101", end = "20241231", parameters = "T2M,T2MDEW,T2MWET,TS,T2M_RANGE,T2M_MAX,T2M_MIN") => {
		return `${BASE_URL}/weather/nasa-power/export?latitude=${latitude}&longitude=${longitude}&start=${start}&end=${end}&parameters=${parameters}`;
	}
};
export { API as t };
