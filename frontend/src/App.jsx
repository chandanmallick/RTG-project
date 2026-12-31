import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
// import TableColumnSearchEnhancer from "./components/ui/TableColumnSearchEnhancer";
import CrewLegacyShell from "./components/crew/CrewLegacyShell";
import ProtectedRoute from "./auth/ProtectedRoute";

const DatabaseSync = lazy(() => import("./pages/DatabaseSync"));
const HomePage = lazy(() => import("./pages/HomePage"));
const RTGDashboard = lazy(() => import("./pages/RTGDashboard"));
const PSPDashboard = lazy(() => import("./pages/PSPDashboard"));
const PSPAdmin = lazy(() => import("./pages/PSPAdmin"));
const PSPReportChecking = lazy(() => import("./pages/PSPReportChecking"));
const FrequencyReport = lazy(() => import("./pages/FrequencyReport/index"));
const DataValidation = lazy(() => import("./pages/DataValidation"));
const MISReport = lazy(() => import("./pages/MISReport"));
const NLDCPlots = lazy(() => import("./pages/NLDCPlots"));
const ScheduleData = lazy(() => import("./pages/ScheduleData"));
const DSOReportPreparation = lazy(() => import("./pages/DSOReportPreparation"));
const SRIReport = lazy(() => import("./pages/SRIReport"));
const DSOMorningReport = lazy(() => import("./pages/DSOMorningReport"));
const PlantDeviationMOP = lazy(() => import("./pages/PlantDeviationMOP"));
const OutageAnalysis = lazy(() => import("./pages/OutageAnalysis"));
const WeatherData = lazy(() => import("./pages/WeatherData"));
const Presentations = lazy(() => import("./pages/Presentations"));
const OutageMLTraining = lazy(() => import("./pages/OutageMLTraining"));
const WestBengalPowerMap = lazy(() => import("./pages/WestBengalPowerMap"));
const OldLogbook = lazy(() => import("./pages/OldLogbook"));
const CrewCalendar = lazy(() => import("./pages/crew/CrewCalendar"));
const CrewDutyRoster = lazy(() => import("./pages/crew/CrewDutyRoster"));
const MorningPresentationRoster = lazy(() => import("./pages/crew/MorningPresentationRoster"));
const CrewSetup = lazy(() => import("./pages/crew/CrewSetup"));
const CrewOperations = lazy(() => import("./pages/crew/CrewOperations"));
const SportsManagement = lazy(() => import("./pages/crew/SportsManagement"));
const CrewDashboard = lazy(() => import("./crewLegacy/DashTest"));
const CrewLeave = lazy(() => import("./crewLegacy/LeaveManagement"));
const CrewReplacement = lazy(() => import("./crewLegacy/ReplacementManagement"));
const SpecialEventsPage = lazy(() => import("./pages/crew/SpecialEventsPage"));
const CrewTraining = lazy(() => import("./crewLegacy/TrainingHolidayMaster"));
const CrewThreads = lazy(() => import("./pages/crew/CrewThreads"));
const CrewActivityReport = lazy(() => import("./pages/crew/CrewActivityReport"));
const CrewEmployees = lazy(() => import("./crewLegacy/EmployeeMaster"));
const CrewDropdowns = lazy(() => import("./crewLegacy/dropdownmaster"));
const CrewDutyLeaveTypes = lazy(() => import("./crewLegacy/DutyLeaveMaster"));
const CrewShiftHistory = lazy(() => import("./crewLegacy/ShiftHistoryAdmin"));
const CrewOrganization = lazy(() => import("./crewLegacy/DepartmentChart"));
const CrewOrganizationMaster = lazy(() => import("./crewLegacy/OrganizationMaster"));
const CrewProfile = lazy(() => import("./crewLegacy/Profile"));
const CrewLoginAudit = lazy(() => import("./crewLegacy/AdminLoginHistory"));
const Login = lazy(() => import("./pages/Login"));
const UserAccessControl = lazy(() => import("./pages/UserAccessControl"));
const MailSettings = lazy(() => import("./pages/MailSettings"));
const PoolLeaveSettingsPage = lazy(() => import("./pages/PoolLeaveSettingsPage"));
const AuditTrail = lazy(() => import("./pages/AuditTrail"));
const AdminLeaveDutyReport = lazy(() => import("./pages/AdminLeaveDutyReport"));
const PastCompOffAdmin = lazy(() => import("./pages/PastCompOffAdmin"));
const DailyMobileBriefing = lazy(() => import("./pages/DailyMobileBriefing"));

const protectedPage = (pageKey, element) => <ProtectedRoute pageKey={pageKey}>{element}</ProtectedRoute>;

function PageLoader() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      background: "#F8FAFC",
      color: "#0F172A",
      fontWeight: 900,
    }}>
      Loading module...
    </div>
  );
}

export default function App() {

  return (

    <BrowserRouter>
      {/* <TableColumnSearchEnhancer /> */}

      <Suspense fallback={<PageLoader />}>
      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/public/crew-calendar" element={<CrewCalendar publicView />} />

        <Route
          path="/"
          element={
            <ProtectedRoute pageKey="rtg_dashboard">
              <HomePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/database-sync"
          element={protectedPage("database_sync", <DatabaseSync />)}
        />

        <Route
          path="/rtg-dashboard"
          element={protectedPage("rtg_dashboard", <RTGDashboard />)}
        />

        <Route
          path="/psp-dashboard"
          element={protectedPage("psp_dashboard", <PSPDashboard />)}
        />

        <Route
          path="/psp-admin"
          element={protectedPage("psp_admin", <PSPAdmin />)}
        />

        <Route
          path="/admin/psp-settings"
          element={protectedPage("psp_admin", <PSPAdmin />)}
        />

        <Route
          path="/psp-report-checking"
          element={protectedPage("psp_report_checking", <PSPReportChecking />)}
        />

        <Route
          path="/frequency-report"
          element={protectedPage("frequency_report", <FrequencyReport />)}
        />

        <Route
          path="/analytics/data-validation"
          element={protectedPage("data_validation", <DataValidation />)}
        />

        <Route
          path="/mis-report"
          element={protectedPage("mis_report", <MISReport />)}
        />

        <Route
          path="/mis/nldc-plots"
          element={protectedPage("nldc_plots", <NLDCPlots />)}
        />

        <Route
          path="/mis/schedule-data"
          element={protectedPage("schedule_data", <ScheduleData />)}
        />

        <Route
          path="/report-preparation/dso-evening"
          element={protectedPage("dso_evening_report", <DSOReportPreparation reportType="evening" />)}
        />

        <Route
          path="/report-preparation/sri"
          element={protectedPage("sri_report", <SRIReport />)}
        />

        <Route
          path="/report-preparation/dso-morning"
          element={protectedPage("dso_morning_report", <DSOMorningReport />)}
        />

        <Route
          path="/report-preparation/plant-deviation"
          element={protectedPage("plant_deviation_report", <PlantDeviationMOP />)}
        />

        <Route
          path="/report-preparation/psp-highlights"
          element={protectedPage("psp_highlights_report", <PSPDashboard highlightsOnly />)}
        />

        <Route
          path="/reports/mobile-briefing"
          element={protectedPage("psp_report_checking", <DailyMobileBriefing />)}
        />

        <Route
          path="/outage-analysis"
          element={protectedPage("outage_analysis", <OutageAnalysis />)}
        />

        <Route
          path="/outage-analysis/ml-training"
          element={protectedPage("outage_analysis", <OutageMLTraining />)}
        />

        <Route
          path="/analytics/power-map"
          element={protectedPage("outage_analysis", <WestBengalPowerMap />)}
        />
        <Route
          path="/analytics/weather-data"
          element={protectedPage("outage_analysis", <WeatherData />)}
        />
        <Route
          path="/analytics/presentations"
          element={protectedPage("outage_analysis", <Presentations />)}
        />

        <Route
          path="/old-logbook"
          element={protectedPage("old_logbook", <OldLogbook />)}
        />

        <Route
          path="/crew"
          element={<Navigate to="/crew/dashboard" replace />}
        />

        <Route
          path="/crew/calendar"
          element={protectedPage("crew_calendar", <CrewCalendar />)}
        />

        {/* USER REQUIREMENT: crew/operations page is not required anymore. (it should be part of admin) */}
        <Route
          path="/crew/operations"
          element={<Navigate to="/crew/dashboard" replace />}
        />
        <Route
          path="/crew/sports"
          element={protectedPage("crew_sports", <SportsManagement />)}
        />

        <Route
          path="/crew/roster"
          element={protectedPage("crew_roster", <CrewDutyRoster />)}
        />

        <Route
          path="/crew/morning-presentation"
          element={protectedPage("crew_presentation", <CrewLegacyShell><MorningPresentationRoster /></CrewLegacyShell>)}
        />

        <Route
          path="/crew/setup"
          element={protectedPage("crew_setup", <CrewSetup />)}
        />

        <Route path="/crew/user-context" element={<Navigate to="/admin/user-access" replace />} />
        <Route path="/admin/user-access" element={protectedPage("user_access", <UserAccessControl />)} />
        <Route path="/admin/mail-settings" element={protectedPage("mail_settings", <MailSettings />)} />
        <Route path="/admin/pool-settings" element={protectedPage("crew_setup", <PoolLeaveSettingsPage />)} />
        <Route path="/admin/audit-trail" element={protectedPage("audit_trail", <AuditTrail />)} />
        <Route path="/admin/leave-duty-report" element={protectedPage("admin_leave_duty_report", <Navigate to="/crew/reports?tab=leave-duty-segregation" replace />)} />
        <Route path="/admin/past-comp-off" element={protectedPage("crew_setup", <PastCompOffAdmin />)} />
        <Route path="/crew/dashboard" element={protectedPage("crew_dashboard", <CrewLegacyShell><CrewDashboard /></CrewLegacyShell>)} />
        <Route path="/crew/dash-test" element={protectedPage("crew_dashboard", <CrewLegacyShell><CrewDashboard /></CrewLegacyShell>)} />
        <Route path="/crew/dash-test-preview" element={<div className="ui-kit-app"><CrewDashboard demo /></div>} />
        <Route path="/crew/leave" element={protectedPage("crew_leave", <CrewLegacyShell><CrewLeave /></CrewLegacyShell>)} />
        <Route
          path="/crew/replacement"
          element={(
            <ProtectedRoute pageKey="crew_replacement" allowWorkflowAccess>
              <CrewLegacyShell><CrewReplacement /></CrewLegacyShell>
            </ProtectedRoute>
          )}
        />
        <Route
          path="/crew/replacement-roster"
          element={(
            <ProtectedRoute pageKey="crew_replacement" allowWorkflowAccess>
              <CrewLegacyShell><CrewReplacement initialWorkflow="roster" /></CrewLegacyShell>
            </ProtectedRoute>
          )}
        />
        <Route
          path="/crew/special-events"
          element={(
            <ProtectedRoute pageKey="crew_roster" allowWorkflowAccess>
              <CrewLegacyShell><SpecialEventsPage /></CrewLegacyShell>
            </ProtectedRoute>
          )}
        />
        <Route
          path="/crew/training"
          element={(
            <ProtectedRoute pageKey="crew_training" allowWorkflowAccess>
              <CrewLegacyShell><CrewTraining /></CrewLegacyShell>
            </ProtectedRoute>
          )}
        />
        <Route path="/crew/threads" element={protectedPage("crew_threads", <CrewLegacyShell><CrewThreads /></CrewLegacyShell>)} />
        <Route path="/crew/reports" element={protectedPage("crew_reports", <CrewActivityReport />)} />
        <Route path="/crew/employees" element={protectedPage("crew_employees", <CrewLegacyShell><CrewEmployees /></CrewLegacyShell>)} />
        <Route path="/crew/dropdowns" element={protectedPage("crew_admin", <CrewLegacyShell><CrewDropdowns /></CrewLegacyShell>)} />
        <Route path="/crew/duty-leave-types" element={protectedPage("crew_admin", <CrewLegacyShell><CrewDutyLeaveTypes /></CrewLegacyShell>)} />
        <Route path="/crew/shift-history" element={protectedPage("crew_admin", <CrewLegacyShell><CrewShiftHistory /></CrewLegacyShell>)} />
        <Route path="/crew/organization" element={protectedPage("crew_admin", <CrewLegacyShell><CrewOrganization /></CrewLegacyShell>)} />
        <Route path="/crew/organization-master" element={protectedPage("crew_admin", <CrewLegacyShell><CrewOrganizationMaster /></CrewLegacyShell>)} />
        <Route path="/crew/profile" element={protectedPage("profile", <CrewLegacyShell><CrewProfile /></CrewLegacyShell>)} />
        <Route path="/crew/login-audit" element={protectedPage("crew_admin", <CrewLegacyShell><CrewLoginAudit /></CrewLegacyShell>)} />
        <Route path="/crew/*" element={<Navigate to="/crew/dashboard" replace />} />

      </Routes>
      </Suspense>

    </BrowserRouter>
  );
}
