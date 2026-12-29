export const ROUTE_PAGE_KEYS = {
  "/rtg-dashboard": "rtg_dashboard",
  "/psp-dashboard": "psp_dashboard",
  "/psp-report-checking": "psp_report_checking",
  "/frequency-report": "frequency_report",
  "/analytics/data-validation": "data_validation",
  "/outage-analysis": "outage_analysis",
  "/outage-analysis/ml-training": "outage_analysis",
  "/analytics/power-map": "outage_analysis",
  "/analytics/weather-data": "outage_analysis",
  "/analytics/presentations": "outage_analysis",
  "/mis-report": "mis_report",
  "/mis/nldc-plots": "nldc_plots",
  "/mis/schedule-data": "schedule_data",
  "/report-preparation/dso-evening": "dso_evening_report",
  "/report-preparation/sri": "sri_report",
  "/report-preparation/dso-morning": "dso_morning_report",
  "/report-preparation/plant-deviation": "plant_deviation_report",
  "/report-preparation/psp-highlights": "psp_highlights_report",
  "/old-logbook": "old_logbook",
  "/database-sync": "database_sync",
  "/psp-admin": "psp_admin",
  "/admin/psp-settings": "psp_admin",
  "/admin/user-access": "user_access",
  "/admin/mail-settings": "mail_settings",
  "/admin/audit-trail": "audit_trail",
  "/admin/leave-duty-report": "admin_leave_duty_report",
  "/admin/past-comp-off": "crew_setup",
  "/crew/dashboard": "crew_dashboard",
  "/crew/dash-test": "crew_dashboard",
  "/crew/operations": "crew_dashboard",
  "/crew/sports": "crew_sports",
  "/crew/calendar": "crew_calendar",
  "/crew/roster": "crew_roster",
  "/crew/morning-presentation": "crew_presentation",
  "/crew/leave": "crew_leave",
  "/crew/replacement": "crew_replacement",
  "/crew/special-events": "crew_compact_matrix",
  "/crew/training": "crew_training",
  "/crew/threads": "crew_threads",
  "/crew/reports": "crew_reports",
  "/crew/setup": "crew_setup",
  "/crew/employees": "crew_employees",
  "/crew/dropdowns": "crew_admin",
  "/crew/duty-leave-types": "crew_admin",
  "/crew/shift-history": "crew_admin",
  "/crew/organization": "crew_admin",
  "/crew/organization-master": "crew_admin",
  "/crew/login-audit": "crew_admin",
  "/crew/profile": "profile",
};

export const pageKeyForPath = (pathname = window.location.pathname) => (
  ROUTE_PAGE_KEYS[pathname] || (pathname.startsWith("/crew/") ? "crew_dashboard" : "rtg_dashboard")
);

export const storedPermissions = () => {
  try {
    return JSON.parse(localStorage.getItem("portalPermissions") || "{}");
  } catch {
    return {};
  }
};
