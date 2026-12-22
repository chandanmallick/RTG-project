import axios from "axios";
import { pageKeyForPath, storedPermissions } from "../auth/pageAccess";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

axios.interceptors.request.use((config) => {
  config.metadata = {
    startTime: performance.now()
  };

  const method = (config.method || "GET").toUpperCase();
  const url = `${config.baseURL || ""}${config.url || ""}`;
  const token = localStorage.getItem("portalToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;

  const isMutation = !["GET", "HEAD", "OPTIONS"].includes(method);
  const isAuthRequest = url.includes("/crew/auth/login") || url.includes("/crew/auth/logout") || url.includes("/crew/auth/admin/access");
  // These narrowly scoped actions are available without page Write access.
  // Their authorization is enforced by the backend against the signed-in user.
  const isWriteWithoutPagePermission =
    url.includes("/crew/notifications/read/") ||
    url.includes("/crew/replacement/notifications/accept/") ||
    url.includes("/crew/replacement/notifications/deny/") ||
    url.includes("/psp/refresh-sources");
  if (isMutation && !isAuthRequest && !isWriteWithoutPagePermission) {
    const access = storedPermissions()[pageKeyForPath()];
    if (access && !access.write) {
      const error = new Error("This page is read-only for your account.");
      error.code = "PAGE_READ_ONLY";
      return Promise.reject(error);
    }
  }

  console.log(`[API REQUEST] ${method} ${url}`);

  return config;
});

axios.interceptors.response.use(
  (response) => {
    const startTime = response.config.metadata?.startTime;
    const durationMs = startTime
      ? Math.round(performance.now() - startTime)
      : 0;
    const method = (response.config.method || "GET").toUpperCase();
    const url = `${response.config.baseURL || ""}${response.config.url || ""}`;

    console.log(
      `[API RESPONSE] ${method} ${url} -> ${response.status} (${durationMs} ms)`
    );

    return response;
  },
  (error) => {
    const config = error.config || {};
    const startTime = config.metadata?.startTime;
    const durationMs = startTime
      ? Math.round(performance.now() - startTime)
      : 0;
    const method = (config.method || "GET").toUpperCase();
    const url = `${config.baseURL || ""}${config.url || ""}`;
    const status = error.response?.status || "NETWORK";

    console.error(
      `[API ERROR] ${method} ${url} -> ${status} (${durationMs} ms)`,
      error
    );

    return Promise.reject(error);
  }
);

const API = {
  apiBaseUrl: BASE_URL,

  getDatabaseSyncReview: async () => {
    const res = await axios.get(`${BASE_URL}/db-sync/review`);
    return res.data;
  },

  refreshDatabaseSyncReview: async () => {
    const res = await axios.post(`${BASE_URL}/db-sync/review/refresh`);
    return res.data;
  },

  commitDatabaseSyncReview: async (rows) => {
    const res = await axios.post(`${BASE_URL}/db-sync/review/commit`, rows);
    return res.data;
  },

  updateDatabaseSyncRtgStatic: async (rows) => {
    const res = await axios.post(`${BASE_URL}/db-sync/review/update-rtg-static`, rows);
    return res.data;
  },

  // =========================================
  // UNIT DATA PREVIEW
  // =========================================

  fetchDbChanges: async () => {

    const res = await axios.get(
      `${BASE_URL}/db-sync/preview`
    );

    return res.data;
  },

  // =========================================
  // UNIT DATA COMMIT
  // =========================================

  commitDbChanges: async (data) => {

    const res = await axios.post(

      `${BASE_URL}/db-sync/commit`,

      data,

      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );

    return res.data;
  },

  // =========================================
  // MAP TABLE PREVIEW
  // =========================================

  previewMapChanges: async () => {

    const res = await axios.get(
      `${BASE_URL}/db-sync/map-preview`
    );

    return res.data;
  },

  // =========================================
  // MAP TABLE COMMIT
  // =========================================

  commitMapChanges: async () => {

    const res = await axios.post(
      `${BASE_URL}/db-sync/map-commit`
    );

    return res.data;
  },

  // =========================================
  // FETCH MAP TABLE
  // =========================================

  fetchMapTable: async () => {

    const res = await axios.get(
      `${BASE_URL}/map-table`
    );

    return res.data;
  },

  // =========================================
  // SAVE MAP TABLE
  // =========================================

  saveMapTable: async (payload) => {

    const res = await axios.post(

      `${BASE_URL}/map-table/update`,

      payload
    );

    return res.data;
  },

  refreshRTGDashboard: async () => {

    console.log(
      "USING NEW API FILE",
      BASE_URL
    );

    return (
      await axios.post(
        `${BASE_URL}/rtg-dashboard/refresh`
      )
    ).data;
  },

  getRTGLiveData: async () => {

    const res = await axios.get(
      `${BASE_URL}/rtg-dashboard/live`
    );

    return res.data;
  },

  getCurrentCRMSOutages: async (refresh = false) => {
    const res = await axios.get(`${BASE_URL}/rtg-dashboard/current-crms-outages`, {
      params: { refresh },
    });
    return res.data;
  },

  getCurrentCRMSTransmissionOutages: async (refresh = false) => {
    const res = await axios.get(`${BASE_URL}/rtg-dashboard/current-crms-transmission-outages`, {
      params: { refresh },
    });
    return res.data;
  },

  getISGSScheduleCheck: async () => {
    const res = await axios.get(`${BASE_URL}/rtg-dashboard/isgs-schedule-check`);
    return res.data;
  },

  runISGSScheduleCheck: async () => {
    const res = await axios.post(`${BASE_URL}/rtg-dashboard/isgs-schedule-check/run`);
    return res.data;
  },

  updateISGSScheduleCheckConfig: async (payload) => {
    const res = await axios.put(`${BASE_URL}/rtg-dashboard/isgs-schedule-check/config`, payload);
    return res.data;
  },

  getRTGTodayTrend: async (dateStr) => {

    const res = await axios.get(
      `${BASE_URL}/rtg-dashboard/trend/today`,
      { params: dateStr ? { date_str: dateStr } : {} }
    );

    return res.data;
  },

  getRTGSnapshotTrend: async (dateStr, historicalOnly = false) => {

    const params = new URLSearchParams();

    if (dateStr) {
      params.append("date_str", dateStr);
    }
    if (historicalOnly) {
      params.append("historical_only", "true");
    }

    const query = params.toString();

    const res = await axios.get(
      `${BASE_URL}/rtg-dashboard/trend/snapshot${query ? `?${query}` : ""}`
    );

    return res.data;
  },

  getRTGHistoricalOptions: async () => {
    const res = await axios.get(`${BASE_URL}/rtg-dashboard/historical/options`);
    return res.data;
  },

  getRTGHistoricalMatrix: async (params) => {
    const res = await axios.get(`${BASE_URL}/rtg-dashboard/historical/matrix`, {
      params,
      paramsSerializer: { indexes: null },
    });
    return res.data;
  },

  downloadRTGHistoricalMatrix: async (params) => {
    const res = await axios.get(`${BASE_URL}/rtg-dashboard/historical/download`, {
      params,
      paramsSerializer: { indexes: null },
      responseType: "blob",
    });
    return res;
  },

  getPipelineStatus: async () => {

    const res = await axios.get(
      `${BASE_URL}/pipeline/status`
    );

    return res.data;
  },

  getOutageCategoryRange: async (payload) => {
    const res = await axios.post(
      `${BASE_URL}/pipeline/outage/category-range`,
      payload
    );
    return res.data;
  },

  getPspStatus: async (startDate, endDate) => {
    let url = `${BASE_URL}/psp/status`;
    if (startDate && endDate) {
      url += `?start_date=${startDate}&end_date=${endDate}`;
    }
    const res = await axios.get(url);
    return res.data;
  },

  getPspSyncProgress: async () => {
    const res = await axios.get(
      `${BASE_URL}/psp/sync-progress`
    );
    return res.data;
  },

  runPspRange: async (startDate, endDate) => {
    const res = await axios.post(
      `${BASE_URL}/psp/run-range`,
      {
        start_date: startDate,
        end_date: endDate
      }
    );
    return res.data;
  },

  syncPspDate: async (dateStr) => {
    const res = await axios.post(
      `${BASE_URL}/psp/sync-date/${dateStr}`
    );
    return res.data;
  },

  getNldcDemandStatus: async (startDate, endDate) => {
    let url = `${BASE_URL}/psp/nldc-demand/status`;
    if (startDate && endDate) {
      url += `?start_date=${startDate}&end_date=${endDate}`;
    }
    const res = await axios.get(url);
    return res.data;
  },

  getNldcDemandSyncProgress: async () => {
    const res = await axios.get(
      `${BASE_URL}/psp/nldc-demand/sync-progress`
    );
    return res.data;
  },

  runNldcDemandRange: async (startDate, endDate) => {
    const res = await axios.post(
      `${BASE_URL}/psp/nldc-demand/run-range`,
      {
        start_date: startDate,
        end_date: endDate
      }
    );
    return res.data;
  },

  syncNldcDemandDate: async (dateStr) => {
    const res = await axios.post(
      `${BASE_URL}/psp/nldc-demand/sync-date/${dateStr}`
    );
    return res.data;
  },

  getNldcDemandTrend: async (startDate, endDate) => {
    const params = new URLSearchParams();
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    const query = params.toString();
    const res = await axios.get(
      `${BASE_URL}/psp/nldc-demand/trend${query ? `?${query}` : ""}`
    );
    return res.data;
  },

  getIndia15MinDemandStatus: async (startDate, endDate) => {
    let url = `${BASE_URL}/psp/india-15-min-demand/status`;
    if (startDate && endDate) {
      url += `?start_date=${startDate}&end_date=${endDate}`;
    }
    const res = await axios.get(url);
    return res.data;
  },

  getIndia15MinDemandSyncProgress: async () => {
    const res = await axios.get(
      `${BASE_URL}/psp/india-15-min-demand/sync-progress`
    );
    return res.data;
  },

  runIndia15MinDemandRange: async (startDate, endDate) => {
    const res = await axios.post(
      `${BASE_URL}/psp/india-15-min-demand/run-range`,
      {
        start_date: startDate,
        end_date: endDate
      }
    );
    return res.data;
  },

  syncIndia15MinDemandDate: async (dateStr) => {
    const res = await axios.post(
      `${BASE_URL}/psp/india-15-min-demand/sync-date/${dateStr}`
    );
    return res.data;
  },

  getIndia15MinGenerationBreakup: async (dateStr) => {
    const params = new URLSearchParams();
    if (dateStr) params.append("date_str", dateStr);
    const query = params.toString();
    const res = await axios.get(
      `${BASE_URL}/psp/india-15-min-demand/generation-breakup${query ? `?${query}` : ""}`
    );
    return res.data;
  },

  getIndia15MinGenerationBreakupRange: async (startDate, endDate) => {
    const params = new URLSearchParams({ start_date: startDate, end_date: endDate });
    const res = await axios.get(
      `${BASE_URL}/psp/india-15-min-demand/generation-breakup-range?${params.toString()}`
    );
    return res.data;
  },

  downloadIndia15MinGenerationBreakup: async (dateStr, endDate = null) => {
    const params = new URLSearchParams();
    if (dateStr && endDate) {
      params.append("start_date", dateStr);
      params.append("end_date", endDate);
    } else if (dateStr) params.append("date_str", dateStr);
    const query = params.toString();
    const res = await axios.get(
      `${BASE_URL}/psp/india-15-min-demand/generation-breakup/export${query ? `?${query}` : ""}`,
      { responseType: "blob" }
    );
    return res.data;
  },

  getAllStateDemandStatus: async (startDate, endDate) => {
    let url = `${BASE_URL}/psp/all-state-demand/status`;
    if (startDate && endDate) {
      url += `?start_date=${startDate}&end_date=${endDate}`;
    }
    const res = await axios.get(url);
    return res.data;
  },

  getAllStateDemandSyncProgress: async () => {
    const res = await axios.get(
      `${BASE_URL}/psp/all-state-demand/sync-progress`
    );
    return res.data;
  },

  runAllStateDemandRange: async (startDate, endDate) => {
    const res = await axios.post(
      `${BASE_URL}/psp/all-state-demand/run-range`,
      {
        start_date: startDate,
        end_date: endDate
      }
    );
    return res.data;
  },

  syncAllStateDemandDate: async (dateStr) => {
    const res = await axios.post(
      `${BASE_URL}/psp/all-state-demand/sync-date/${dateStr}`
    );
    return res.data;
  },

  getPspConfig: async () => {
    const res = await axios.get(
      `${BASE_URL}/psp/config`
    );
    return res.data;
  },

  savePspConfig: async (payload) => {
    const res = await axios.post(
      `${BASE_URL}/psp/config`,
      payload
    );
    return res.data;
  },

  getPspPortfolioMapping: async () => {
    const res = await axios.get(
      `${BASE_URL}/psp/portfolio-mapping`
    );
    return res.data;
  },

  savePspPortfolioMapping: async (payload) => {
    const res = await axios.put(
      `${BASE_URL}/psp/portfolio-mapping`,
      payload,
      {
        headers: { "Content-Type": "application/json" }
      }
    );
    return res.data;
  },

  getPspPowerSystemBase: async (dateStr) => {
    const params = dateStr ? `?date_str=${dateStr}` : '';
    const res = await axios.get(
      `${BASE_URL}/psp/power-system-base${params}`
    );
    return res.data;
  },

  savePspPowerSystemBase: async (payload) => {
    const res = await axios.put(
      `${BASE_URL}/psp/power-system-base`,
      payload,
      {
        headers: { "Content-Type": "application/json" }
      }
    );
    return res.data;
  },

  getPspAnalytics: async () => {
    const res = await axios.get(
      `${BASE_URL}/psp/analytics`
    );
    return res.data;
  },

  getPspEnergyTrend: async (startDate, endDate) => {
    const params = new URLSearchParams();
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    const query = params.toString();
    const res = await axios.get(
      `${BASE_URL}/psp/energy-trend${query ? `?${query}` : ""}`
    );
    return res.data;
  },

  getPspEnergyConsumption: async (dateStr) => {
    const params = dateStr ? `?date_str=${dateStr}` : '';
    const res = await axios.get(
      `${BASE_URL}/psp/energy-consumption${params}`
    );
    return res.data;
  },

  getPspEnergyBreakdown: async (dateStr) => {
    const params = dateStr ? `?date_str=${dateStr}` : '';
    const res = await axios.get(
      `${BASE_URL}/psp/energy-breakdown${params}`
    );
    return res.data;
  },

  getPspStateGenerationSources: async (dateStr) => {
    const params = dateStr ? `?date_str=${dateStr}` : '';
    const res = await axios.get(
      `${BASE_URL}/psp/state-generation-sources${params}`
    );
    return res.data;
  },

  getPspPortfolioBreakdown: async (dateStr) => {
    const params = dateStr ? `?date_str=${dateStr}` : '';
    const res = await axios.get(
      `${BASE_URL}/psp/portfolio-demand-breakdown${params}`
    );
    return res.data;
  },

  getPspHighestRecords: async () => {
    const res = await axios.get(
      `${BASE_URL}/psp/highest-records`
    );
    return res.data;
  },

  getPspPowerPosition: async (dateStr) => {
    const params = dateStr ? `?date_str=${dateStr}` : '';
    const res = await axios.get(
      `${BASE_URL}/psp/power-position${params}`
    );
    return res.data;
  },

  getPspPowerSystemData: async (dateStr) => {
    const params = dateStr ? `?date_str=${dateStr}` : '';
    const res = await axios.get(
      `${BASE_URL}/psp/power-system-data${params}`
    );
    return res.data;
  },

  getMobileBriefing: async (dateStr) => {
    const params = dateStr ? `?date_str=${dateStr}` : "";
    const res = await axios.get(`${BASE_URL}/reports/mobile-briefing${params}`);
    return res.data;
  },

  sendMobileBriefing: async (payload) => {
    const res = await axios.post(`${BASE_URL}/reports/mobile-briefing/send`, payload);
    return res.data;
  },

  getPspReportChecking: async (dateStr, includeCurve = false) => {
    const params = new URLSearchParams();
    if (dateStr) params.append("date_str", dateStr);
    if (includeCurve) params.append("include_curve", "true");
    const query = params.toString();
    const res = await axios.get(
      `${BASE_URL}/psp/report-checking${query ? `?${query}` : ""}`
    );
    return res.data;
  },

  getPspExcelCompare: async (dateStr) => {
    const params = new URLSearchParams();
    if (dateStr) params.append("date_str", dateStr);
    const query = params.toString();
    const res = await axios.get(
      `${BASE_URL}/psp/report-checking/excel-compare${query ? `?${query}` : ""}`
    );
    return res.data;
  },

  getPsp2ACurveDiffTrend: async ({ state, metric, startDate, endDate }) => {
    const params = new URLSearchParams({ state, metric, start_date: startDate, end_date: endDate });
    const res = await axios.get(`${BASE_URL}/psp/report-checking/excel-deep-check/trend?${params.toString()}`);
    return res.data;
  },

  getPspExcelDeepCheck: async (dateStr) => {
    const params = new URLSearchParams();
    if (dateStr) params.append("date_str", dateStr);
    const query = params.toString();
    const res = await axios.get(
      `${BASE_URL}/psp/report-checking/excel-deep-check${query ? `?${query}` : ""}`
    );
    return res.data;
  },

  refreshPspSources: async (dateStr) => {
    const params = new URLSearchParams();
    if (dateStr) params.append("date_str", dateStr);
    const query = params.toString();
    const res = await axios.post(
      `${BASE_URL}/psp/refresh-sources${query ? `?${query}` : ""}`
    );
    return res.data;
  },

  getPspShortageTrend: async (startDate, endDate, state) => {
    const params = new URLSearchParams();
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (state) params.append("state", state);
    const query = params.toString();
    const res = await axios.get(
      `${BASE_URL}/psp/report-checking/shortage-trend${query ? `?${query}` : ""}`
    );
    return res.data;
  },

  getPspFrequencyTrend: async (startDate, endDate) => {
    const params = new URLSearchParams();
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    const query = params.toString();
    const res = await axios.get(
      `${BASE_URL}/psp/report-checking/frequency-trend${query ? `?${query}` : ""}`
    );
    return res.data;
  },

  getPspDemandShortageRange: async (state, startDate, endDate) => {
    const params = new URLSearchParams();
    if (state) params.append("state", state);
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    const query = params.toString();
    const res = await axios.get(
      `${BASE_URL}/psp/report-checking/demand-shortage-range${query ? `?${query}` : ""}`
    );
    return res.data;
  },

  getPspCurveHeaders: async (dateStr) => {
    const params = dateStr ? `?date_str=${dateStr}` : '';
    const res = await axios.get(
      `${BASE_URL}/psp/portfolio-curve-headers${params}`
    );
    return res.data;
  },

  getPspGeneratingStations: async (state, dateStr) => {
    const params = new URLSearchParams();
    if (state) params.append("state", state);
    if (dateStr) params.append("date_str", dateStr);
    const res = await axios.get(
      `${BASE_URL}/psp/power-system-generating-stations?${params.toString()}`
    );
    return res.data;
  },

  getPspLoadshedding: async (dateStr, refresh = false) => {
    const params = new URLSearchParams();
    if (dateStr) params.append("date_str", dateStr);
    if (refresh) params.append("refresh", "true");
    const res = await axios.get(
      `${BASE_URL}/psp/loadshedding?${params.toString()}`
    );
    return res.data;
  },

  getPspGenerationOutageChanges: async (dateStr, refresh = false) => {
    const params = new URLSearchParams();
    if (dateStr) params.append("date_str", dateStr);
    if (refresh) params.append("refresh", "true");
    const res = await axios.get(
      `${BASE_URL}/psp/generation-outage-changes?${params.toString()}`
    );
    return res.data;
  },

  getPspVoltageProfile: async (dateStr) => {
    const params = dateStr ? `?date_str=${dateStr}` : '';
    const res = await axios.get(
      `${BASE_URL}/psp/voltage-profile${params}`
    );
    return res.data;
  },

  getPspVoltageProfileTrend: async (startDate, endDate, stations = []) => {
    const params = new URLSearchParams();
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (stations.length) params.append("stations", stations.join(","));
    const query = params.toString();
    const res = await axios.get(
      `${BASE_URL}/psp/voltage-profile-trend${query ? `?${query}` : ""}`
    );
    return res.data;
  },

  getPspPowerExchange: async (dateStr) => {
    const params = dateStr ? `?date_str=${dateStr}` : '';
    const res = await axios.get(
      `${BASE_URL}/psp/power-exchange${params}`
    );
    return res.data;
  },

  getPspPowerExchangeRange: async (startDate, endDate) => {
    const params = new URLSearchParams();
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    const query = params.toString();
    const res = await axios.get(
      `${BASE_URL}/psp/power-exchange-range${query ? `?${query}` : ""}`
    );
    return res.data;
  },

  getMisDiurnalCurve: async (payload) => {
    const res = await axios.post(`${BASE_URL}/psp/mis/diurnal-curve`, payload);
    return res.data;
  },

  getMisAllIndiaDemandCoverage: async () => {
    const res = await axios.get(`${BASE_URL}/psp/mis/all-india-demand/coverage`);
    return res.data;
  },

  analyzeMisAllIndiaDemand: async (payload) => {
    const res = await axios.post(`${BASE_URL}/psp/mis/all-india-demand/analysis`, payload);
    return res.data;
  },

  getMisPspSnapshotOutput: async (payload) => {
    const res = await axios.post(`${BASE_URL}/psp/mis/psp-snapshot-output`, payload);
    return res.data;
  },

  getMisVoltageNames: async (startDate, endDate) => {
    const params = new URLSearchParams();
    params.append("start_date", startDate);
    params.append("end_date", endDate);
    const res = await axios.get(`${BASE_URL}/psp/mis/voltage-names?${params.toString()}`);
    return res.data;
  },

  getMisVoltageProfile: async (payload) => {
    const res = await axios.post(`${BASE_URL}/psp/mis/voltage-profile`, payload);
    return res.data;
  },

  getMisReactorSwitching: async (payload) => {
    const res = await axios.post(`${BASE_URL}/psp/mis/reactor-switching`, payload);
    return res.data;
  },

  getMisElementNames: async (elementType) => {
    const params = new URLSearchParams();
    params.append("element_type", elementType);
    const res = await axios.get(`${BASE_URL}/psp/mis/element-names?${params.toString()}`);
    return res.data;
  },

  getMisPlannedOutageUnitNames: async (elementType) => {
    const params = new URLSearchParams();
    if (elementType) params.append("element_type", elementType);
    const query = params.toString();
    const res = await axios.get(`${BASE_URL}/psp/mis/planned-outage/unit-names${query ? `?${query}` : ""}`);
    return res.data;
  },

  getMisPlannedOutageEntries: async (elementType = "") => {
    const params = new URLSearchParams();
    if (elementType) params.append("element_type", elementType);
    const query = params.toString();
    const res = await axios.get(`${BASE_URL}/psp/mis/planned-outage/entries${query ? `?${query}` : ""}`);
    return res.data;
  },

  createMisPlannedOutageEntry: async (payload) => {
    const res = await axios.post(`${BASE_URL}/psp/mis/planned-outage/entries`, payload);
    return res.data;
  },

  updateMisPlannedOutageEntry: async (entryId, payload) => {
    const res = await axios.put(`${BASE_URL}/psp/mis/planned-outage/entries/${entryId}`, payload);
    return res.data;
  },

  getMisOutageAnalysis: async (payload) => {
    const res = await axios.post(`${BASE_URL}/psp/mis/outage-analysis`, payload);
    return res.data;
  },

  getOldLogbookHistoricalOutages: async ({ kind = "all", startDate, endDate, search = "", elementType = "", limit = 1000, skip = 0 } = {}) => {
    const params = new URLSearchParams();
    params.append("kind", kind);
    params.append("limit", String(limit));
    params.append("skip", String(skip));
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (search) params.append("search", search);
    if (elementType) params.append("element_type", elementType);
    const res = await axios.get(`${BASE_URL}/old-logbook/historical-outages?${params.toString()}`);
    return res.data;
  },

  downloadOldLogbookExcel: async ({ kind = "all", startDate, endDate, search = "", elementType = "" } = {}) => {
    const params = new URLSearchParams();
    params.append("kind", kind);
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (search) params.append("search", search);
    if (elementType) params.append("element_type", elementType);
    const res = await axios.get(`${BASE_URL}/old-logbook/historical-outages/export?${params.toString()}`, {
      responseType: "blob",
    });
    return res.data;
  },

  getOldLogbookViolationMeta: async () => {
    const res = await axios.get(`${BASE_URL}/old-logbook/violation-messages/meta`);
    return res.data;
  },

  getOldLogbookViolationMessages: async ({ startDate, endDate, search = "", constituent = "", violationTypes = [], subViolationTypes = [], grouping = "daily", matrixGrouping = "daily", limit = 100, skip = 0 } = {}) => {
    const params = new URLSearchParams({
      start_date: startDate,
      end_date: endDate,
      grouping,
      matrix_grouping: matrixGrouping,
      limit: String(limit),
      skip: String(skip),
    });
    if (search) params.append("search", search);
    if (constituent) params.append("constituent", constituent);
    violationTypes.forEach((value) => params.append("violation_type", value));
    subViolationTypes.forEach((value) => params.append("sub_violation_type", value));
    const res = await axios.get(`${BASE_URL}/old-logbook/violation-messages?${params.toString()}`);
    return res.data;
  },

  downloadOldLogbookViolationExcel: async ({ startDate, endDate, search = "", constituent = "", violationTypes = [], subViolationTypes = [], grouping = "daily", matrixGrouping = "daily" } = {}) => {
    const params = new URLSearchParams({ start_date: startDate, end_date: endDate, grouping, matrix_grouping: matrixGrouping });
    if (search) params.append("search", search);
    if (constituent) params.append("constituent", constituent);
    violationTypes.forEach((value) => params.append("violation_type", value));
    subViolationTypes.forEach((value) => params.append("sub_violation_type", value));
    return (await axios.get(`${BASE_URL}/old-logbook/violation-messages/export?${params.toString()}`, {
      responseType: "blob",
    })).data;
  },

  downloadOldLogbookViolationPdf: async ({ startDate, endDate, search = "", constituent = "", violationTypes = [], subViolationTypes = [], matrixGrouping = "daily" } = {}) => {
    const params = new URLSearchParams({ start_date: startDate, end_date: endDate, matrix_grouping: matrixGrouping });
    if (search) params.append("search", search);
    if (constituent) params.append("constituent", constituent);
    violationTypes.forEach((value) => params.append("violation_type", value));
    subViolationTypes.forEach((value) => params.append("sub_violation_type", value));
    return (await axios.get(`${BASE_URL}/old-logbook/violation-messages/export-pdf?${params.toString()}`, {
      responseType: "blob",
    })).data;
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
      if (value !== undefined && value !== null && value !== "") params.set(name, String(value));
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
  downloadOutageMlDataset: async (format = "csv") => (
    await axios.get(`${BASE_URL}/outage-ml/dataset/export?format=${format}`, { responseType: "blob" })
  ).data,
  downloadOutageMlVersion: async (id) => (
    await axios.get(`${BASE_URL}/outage-ml/versions/${id}/download`, { responseType: "blob" })
  ).data,

  // =========================================
  // FREQUENCY REPORT
  // =========================================

  validatePspVoltageDump: async (file) => {
    const form = new FormData();
    form.append("file", file);
    const res = await axios.post(`${BASE_URL}/data-validation/psp-voltage/validate`, form);
    return res.data;
  },

  generatePspVoltageReport: async (reportDate) => (
    await axios.post(`${BASE_URL}/data-validation/psp-voltage/generate`, { reportDate })
  ).data,

  previewPspVoltageMail: async (reportId) => (
    await axios.post(`${BASE_URL}/data-validation/psp-voltage/mail-preview`, { reportId })
  ).data,

  sendPspVoltageMail: async (reportId, draft = {}) => (
    await axios.post(`${BASE_URL}/data-validation/psp-voltage/send-mail`, { reportId, ...draft })
  ).data,

  downloadPspVoltageValidation: async (reportId) => {
    const res = await axios.get(`${BASE_URL}/data-validation/psp-voltage/${reportId}/excel`, { responseType: "blob" });
    return res.data;
  },

  getFrequencyPlantMapping: async () => {
    const res = await axios.get(`${BASE_URL}/frequency/plant-mapping`);
    return res.data;
  },

  getScheduleDataGenerators: async () => (await axios.get(`${BASE_URL}/frequency/schedule-data/generators`)).data,
  getScheduleData: async (params) => (await axios.get(`${BASE_URL}/frequency/schedule-data`, { params })).data,
  getScheduleDataRaw: async (params) => (await axios.get(`${BASE_URL}/frequency/schedule-data/raw`, { params })).data,
  getScheduleDataActual: async (params) => (await axios.get(`${BASE_URL}/frequency/schedule-data/actual`, { params })).data,
  exportScheduleDataExcel: async (payload) => (
    await axios.post(`${BASE_URL}/frequency/schedule-data/export-excel`, payload, { responseType: "blob" })
  ).data,
  sendScheduleDataChartMail: async (payload) => (
    await axios.post(`${BASE_URL}/frequency/schedule-data/send-chart-mail`, payload)
  ).data,

  getFrequencyReportData: async (date) => {
    const res = await axios.get(`${BASE_URL}/frequency/report-data?date=${date}`);
    return res.data;
  },

  uploadScadaFile: async (file) => {
    const form = new FormData();
    form.append("file", file);
    const res = await axios.post(`${BASE_URL}/frequency/upload-scada`, form);
    return res.data;
  },

  saveFrequencyPlantMapping: async (payload) => {
    const res = await axios.put(`${BASE_URL}/frequency/plant-mapping`, payload, {
      headers: { "Content-Type": "application/json" }
    });
    return res.data;
  },

  getFrequencyCrmsMessages: async (startTime, endTime) => {
    const res = await axios.get(`${BASE_URL}/frequency/crms-messages`, {
      params: {
        start_time: startTime,
        end_time: endTime,
        _t: Date.now()
      }
    });
    return res.data;
  },

  getFrequencyMessageTimeline: async (ranges) => {
    const res = await axios.post(`${BASE_URL}/frequency/message-timeline`, { ranges });
    return res.data;
  },

  getFrequencyCrmsTransmissionLines: async (startTime, endTime) => {
    const res = await axios.get(`${BASE_URL}/frequency/crms-transmission-lines`, {
      params: { start_time: startTime, end_time: endTime, _t: Date.now() },
    });
    return res.data;
  },

  exportFrequencyExcel: async (payload) => {
    const res = await axios.post(`${BASE_URL}/frequency/export-excel`, payload, {
      headers: { "Content-Type": "application/json" },
      responseType: "blob"
    });
    return res.data;
  },

  checkRtgStatus: async (startTime, endTime) => {
    const res = await axios.get(`${BASE_URL}/frequency/check-rtg-status`, {
      params: {
        start_time: startTime,
        end_time: endTime,
        _t: Date.now()
      }
    });
    return res.data;
  },

  processFrequencyReport: async (startTime, endTime, entities, file) => {
    const cleanedEntities = (entities || []).map(e => {
      const { series, statistics, ...rest } = e;
      return rest;
    });
    const form = new FormData();
    form.append("start_time", startTime);
    form.append("end_time", endTime);
    form.append("entities", JSON.stringify(cleanedEntities));
    form.append("file", file);
    const res = await axios.post(`${BASE_URL}/frequency/process-report`, form);
    return res.data;
  },

  downloadFrequencyDocx: async (payload) => {
    const res = await axios.post(`${BASE_URL}/frequency/download-docx`, payload, {
      headers: { "Content-Type": "application/json" },
      responseType: "blob"
    });
    return res.data;
  },

  downloadFrequencyPdf: async (payload) => {
    const res = await axios.post(`${BASE_URL}/frequency/download-pdf`, payload, {
      headers: { "Content-Type": "application/json" },
      responseType: "blob"
    });
    return res.data;
  },

  downloadFrequencyExcel: async (payload) => {
    const res = await axios.post(`${BASE_URL}/frequency/download-excel`, payload, {
      headers: { "Content-Type": "application/json" },
      responseType: "blob"
    });
    return res.data;
  },

  getRawData: async (plantId, date, source, wbesName) => {
    const res = await axios.get(`${BASE_URL}/frequency/raw-data`, {
      params: {
        plant_id: plantId,
        date: date,
        source: source,
        wbes_name: wbesName
      }
    });
    return res.data;
  },

  saveRawData: async (payload) => {
    const res = await axios.post(`${BASE_URL}/frequency/raw-data`, payload, {
      headers: { "Content-Type": "application/json" }
    });
    return res.data;
  },

  uploadTempFile: async (file) => {
    const form = new FormData();
    form.append("file", file);
    const res = await axios.post(`${BASE_URL}/frequency/upload-temp-file`, form);
    return res.data;
  },

  getCurveFrequencySeries: async (startDate, endDate, signal, refresh = false) => (
    await axios.get(`${BASE_URL}/frequency/curve-series`, {
      params: { start_date: startDate, end_date: endDate, refresh }, signal,
    })
  ).data,

  downloadCurveFrequencyExcel: async (startDate, endDate, points = null) => {
    const res = await axios.post(`${BASE_URL}/frequency/curve-series/export-excel`, {
      start_date: startDate,
      end_date: endDate,
      points: points && points.length ? points : undefined,
    }, {
      responseType: "blob",
    });
    return res.data;
  },

  checkFrequencyPeriods: async (periods, signal) => (
    await axios.post(`${BASE_URL}/frequency/analysis/check-periods`, { periods }, { signal })
  ).data,

  exportMapping: async () => {
    const res = await axios.get(`${BASE_URL}/frequency/export-mapping`, {
      responseType: "blob"
    });
    return res.data;
  },

  importMapping: async (file) => {
    const form = new FormData();
    form.append("file", file);
    const res = await axios.post(`${BASE_URL}/frequency/import-mapping`, form);
    return res.data;
  },

  getAvailableDates: async () => {
    const res = await axios.get(`${BASE_URL}/frequency/available-dates`);
    return res.data;
  },

  getFrequencyEvents: async () => {
    const res = await axios.get(`${BASE_URL}/frequency/events`);
    return res.data;
  },

  uploadFrequencyAnalysis: async (file) => {
    const form = new FormData(); form.append("file", file);
    return (await axios.post(`${BASE_URL}/frequency/analysis/upload`, form)).data;
  },
  createFrequencyAnalysisSession: async (fileId) => (await axios.post(`${BASE_URL}/frequency/analysis/from-temp`, { file_id: fileId })).data,
  runFrequencyAnalysis: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/run`, payload)).data,
  runLongPeriodPlot: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/long-period-plot`, payload)).data,
  exportLongPeriodPlot: async (payload) => (await axios.post(`${BASE_URL}/frequency/analysis/long-period-export`, payload, { responseType: "blob" })).data,
  consolidateFrequencyAnalysis: async (sources, event_type = "low") => (await axios.post(`${BASE_URL}/frequency/analysis/consolidate`, { sources, event_type })).data,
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


  getSavedFrequencyAnalysis: async (eventIds, refresh = false) => (
    await axios.post(`${BASE_URL}/frequency/events/report-analysis`, { event_ids: eventIds, refresh })
  ).data,

  exportSavedFrequencyReport: async (payload) => (
    await axios.post(`${BASE_URL}/frequency/events/report-export`, payload, { responseType: payload.format === "html" ? "json" : "blob" })
  ).data,

  getStackedFrequencyEvents: async (payload) => {
    const res = await axios.post(`${BASE_URL}/frequency/events/stacked-comparison`, payload, {
      headers: { "Content-Type": "application/json" }
    });
    return res.data;
  },

  createFrequencyEvent: async (payload) => {
    const res = await axios.post(`${BASE_URL}/frequency/events`, payload, {
      headers: { "Content-Type": "application/json" }
    });
    return res.data;
  },

  deleteFrequencyEvent: async (eventId) => {
    const res = await axios.delete(`${BASE_URL}/frequency/events/${encodeURIComponent(eventId)}`);
    return res.data;
  },

  resyncSource: async (payload) => {
    const res = await axios.post(`${BASE_URL}/frequency/resync-source`, payload);
    return res.data;
  },

  createFrequencyReportJob: async (fileId, startTime, endTime, entities, eventId = "", eventType = "low", includeGenerationComparison = false) => {
    const clean = (entities || []).map(e => {
      const { series, statistics, ...rest } = e;
      return rest;
    });
    const res = await axios.post(`${BASE_URL}/frequency/process-report-job`, {
      file_id: fileId,
      start_time: startTime,
      end_time: endTime,
      entities: clean,
      event_id: eventId || "",
      event_type: eventType || "low",
      include_generation_comparison: !!includeGenerationComparison
    }, {
      headers: { "Content-Type": "application/json" }
    });
    return res.data;
  },

  getSSEUrl: (jobId) => {
    return `${BASE_URL}/frequency/process-report-sse?job_id=${encodeURIComponent(jobId)}`;
  },

  getDsoMaster: async () => {
    const res = await axios.get(`${BASE_URL}/dso-reports/master`);
    return res.data;
  },

  getSriReport: async (reportDate) => {
    const res = await axios.get(`${BASE_URL}/sri/report`, { params: { report_date: reportDate } });
    return res.data;
  },

  saveSriReport: async (reportDate, sections) => {
    const res = await axios.put(`${BASE_URL}/sri/report/${reportDate}`, { sections });
    return res.data;
  },

  resetSriReport: async (reportDate) => {
    const res = await axios.delete(`${BASE_URL}/sri/report/${reportDate}/edits`);
    return res.data;
  },

  downloadSriReport: async (reportDate, format) => {
    const res = await axios.get(`${BASE_URL}/sri/export.${format}`, {
      params: { report_date: reportDate },
      responseType: "blob",
    });
    return res.data;
  },

  saveDsoMaster: async (limits) => {
    const res = await axios.put(`${BASE_URL}/dso-reports/master`, { limits });
    return res.data;
  },

  getDsoReport: async (reportType, reportDate) => {
    const res = await axios.get(`${BASE_URL}/dso-reports/${reportType}/${reportDate}`);
    return res.data;
  },

  fetchDsoCrmsOutageData: async (reportType, reportDate) => {
    const res = await axios.post(`${BASE_URL}/dso-reports/${reportType}/${reportDate}/fetch-crms`);
    return res.data;
  },

  saveDsoReport: async (reportType, reportDate, payload) => {
    const res = await axios.put(`${BASE_URL}/dso-reports/${reportType}/${reportDate}`, payload);
    return res.data;
  },

  processDsoReport: async ({ reportType, reportDate, importantEvents, sicName, overwrite = false, file }) => {
    const form = new FormData();
    form.append("report_type", reportType);
    form.append("report_date", reportDate);
    form.append("important_events", importantEvents || "");
    form.append("sic_name", sicName || "");
    form.append("overwrite", overwrite ? "true" : "false");
    form.append("file", file);
    const res = await axios.post(`${BASE_URL}/dso-reports/process`, form);
    return res.data;
  },

  getDsoSyncConfig: async () => {
    const res = await axios.get(`${BASE_URL}/dso-reports/sync-config`);
    return res.data;
  },

  saveDsoSyncConfig: async (sourcePath) => {
    const res = await axios.put(`${BASE_URL}/dso-reports/sync-config`, {
      source_path: sourcePath,
    });
    return res.data;
  },

  syncDsoReport: async ({ reportType, reportDate, importantEvents, sicName, overwrite = true }) => {
    const form = new FormData();
    form.append("report_type", reportType);
    form.append("report_date", reportDate);
    form.append("important_events", importantEvents || "");
    form.append("sic_name", sicName || "");
    form.append("overwrite", overwrite ? "true" : "false");
    const res = await axios.post(`${BASE_URL}/dso-reports/sync`, form);
    return res.data;
  },

  deleteDsoReport: async (reportType, reportDate) => {
    const res = await axios.delete(`${BASE_URL}/dso-reports/${reportType}/${reportDate}`);
    return res.data;
  },

  getIndiaOneMinuteDates: async () => {
    const res = await axios.get(`${BASE_URL}/dso-reports/india-1-min/dates`);
    return res.data;
  },

  getIndiaOneMinuteData: async (dataDate) => {
    const res = await axios.get(`${BASE_URL}/dso-reports/india-1-min/data/${dataDate}`);
    return res.data;
  },

  uploadIndiaOneMinuteData: async (file) => {
    const form = new FormData();
    form.append("file", file);
    const res = await axios.post(`${BASE_URL}/dso-reports/india-1-min/upload`, form);
    return res.data;
  },

  dsoReportExcelUrl: (reportType, reportDate) => (
    `${BASE_URL}/dso-reports/${reportType}/${reportDate}/excel`
  ),

  dsoReportPdfUrl: (reportType, reportDate) => (
    `${BASE_URL}/dso-reports/${reportType}/${reportDate}/pdf`
  ),

  getPlantDeviationStatic: async (reportDate, refresh = false) => {
    const res = await axios.get(`${BASE_URL}/plant-deviation/static`, {
      params: { report_date: reportDate, refresh },
    });
    return res.data;
  },

  getPlantDeviationDayAhead: async (reportDate, refresh = false) => {
    const res = await axios.get(`${BASE_URL}/plant-deviation/day-ahead`, {
      params: { report_date: reportDate, refresh },
    });
    return res.data;
  },

  downloadPlantDeviationDayAhead: async (reportDate) => {
    const res = await axios.get(`${BASE_URL}/plant-deviation/day-ahead/excel`, {
      params: { report_date: reportDate },
      responseType: "blob",
    });
    return res.data;
  },

  savePlantDeviationDayAhead: async (payload) => {
    const res = await axios.put(`${BASE_URL}/plant-deviation/day-ahead/save`, payload);
    return res.data;
  },

  getPlantDeviationAllIndia: async (reportDate, fetchMail = false) => {
    const res = await axios.get(`${BASE_URL}/plant-deviation/all-india`, {
      params: { report_date: reportDate, fetch_mail: fetchMail },
    });
    return res.data;
  },

  downloadPlantDeviationAllIndia: async (reportDate) => {
    const res = await axios.get(`${BASE_URL}/plant-deviation/all-india/excel`, {
      params: { report_date: reportDate },
      responseType: "blob",
    });
    return res.data;
  },

  savePlantDeviationEdit: async (plantId, payload) => {
    const res = await axios.put(
      `${BASE_URL}/plant-deviation/static/edits/${encodeURIComponent(plantId)}`,
      payload,
    );
    return res.data;
  },

  savePlantDeviationEdits: async (payload) => {
    const res = await axios.put(`${BASE_URL}/plant-deviation/static/edits`, payload);
    return res.data;
  },

  downloadPlantDeviationStatic: async (reportDate) => {
    const res = await axios.get(`${BASE_URL}/plant-deviation/static/excel`, {
      params: { report_date: reportDate },
      responseType: "blob",
    });
    return res.data;
  },

  // Power System Grid Map APIs
  getPowerGridData: async () => {
    const res = await axios.get(`${BASE_URL}/power-map/data`);
    return res.data;
  },

  getPowerGridStatus: async () => {
    const res = await axios.get(`${BASE_URL}/power-map/status`);
    return res.data;
  },

  syncPowerGridLive: async () => {
    const res = await axios.post(`${BASE_URL}/power-map/sync-live`);
    return res.data;
  },

  importPowerGridData: async (payload) => {
    const res = await axios.post(`${BASE_URL}/power-map/import`, payload);
    return res.data;
  },

  importPowerGridFile: async (file) => {
    const form = new FormData();
    form.append("file", file);
    const res = await axios.post(`${BASE_URL}/power-map/import-file`, form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  resetPowerGridData: async () => {
    const res = await axios.post(`${BASE_URL}/power-map/reset`);
    return res.data;
  },

  downloadPowerGridGeoJsonUrl: () => `${BASE_URL}/power-map/export`,

  // CRMS Codebook Master Data Mapping APIs
  getCRMSCodebookElements: async (elementType = "AC_TRANSMISSION_LINE_CIRCUIT") => {
    const res = await axios.get(`${BASE_URL}/power-map/crms-elements`, {
      params: { elementType },
    });
    return res.data;
  },

  getCRMSMappings: async () => {
    const res = await axios.get(`${BASE_URL}/power-map/crms-mappings`);
    return res.data;
  },

  saveCRMSMappings: async (mappings) => {
    const res = await axios.post(`${BASE_URL}/power-map/crms-mappings`, { mappings });
    return res.data;
  },

  autoMatchCRMSElements: async (elementType = "AC_TRANSMISSION_LINE_CIRCUIT") => {
    const res = await axios.post(`${BASE_URL}/power-map/crms-auto-match`, null, {
      params: { elementType },
    });
    return res.data;
  },

  // NASA POWER Weather & Temperature APIs
  getWeatherCities: async () => {
    const res = await axios.get(`${BASE_URL}/weather/cities`);
    return res.data;
  },

  getNasaPowerWeather: async ({ latitude, longitude, start = "20240101", end = "20241231", parameters = "T2M,T2MDEW,T2MWET,TS,T2M_RANGE,T2M_MAX,T2M_MIN", cityName = null, refresh = false }) => {
    const res = await axios.get(`${BASE_URL}/weather/nasa-power/point`, {
      params: {
        latitude,
        longitude,
        start,
        end,
        parameters,
        city_name: cityName,
        refresh,
      },
    });
    return res.data;
  },

  getBatchNasaWeather: async (locations, start = "20240101", end = "20241231") => {
    const res = await axios.post(`${BASE_URL}/weather/nasa-power/batch`, {
      locations,
      start,
      end,
    });
    return res.data;
  },

  getNasaPowerExportUrl: (latitude, longitude, start = "20240101", end = "20241231", parameters = "T2M,T2MDEW,T2MWET,TS,T2M_RANGE,T2M_MAX,T2M_MIN") => {
    return `${BASE_URL}/weather/nasa-power/export?latitude=${latitude}&longitude=${longitude}&start=${start}&end=${end}&parameters=${parameters}`;
  },

  saveWeatherDataset: async (payload) => {
    const res = await axios.post(`${BASE_URL}/weather/saved`, payload);
    return res.data;
  },

  getSavedWeatherSummary: async () => {
    const res = await axios.get(`${BASE_URL}/weather/saved/summary`);
    return res.data;
  },

  getSavedWeatherRecords: async (params) => {
    const res = await axios.get(`${BASE_URL}/weather/saved/records`, { params });
    return res.data;
  },

  deleteSavedWeatherRecords: async (params) => {
    const res = await axios.delete(`${BASE_URL}/weather/saved`, { params });
    return res.data;
  },
};

export default API;
