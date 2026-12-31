from fastapi import APIRouter

from crew_legacy.api.admin_api import router as admin_router
from crew_legacy.api.admin_leave_duty_report import router as admin_leave_duty_report_router
from crew_legacy.api.admin_backfill import router as admin_backfill_router
from crew_legacy.api.auth import router as auth_router
from crew_legacy.api.dashboard import dashboard_router
from crew_legacy.api.leave_api import router as leave_router
from crew_legacy.api.mail_settings import router as mail_settings_router
from crew_legacy.api.notification_api import router as notification_router
from crew_legacy.api.profile import router as profile_router
from crew_legacy.api.replacement import router as replacement_router
from crew_legacy.api.replacement_stack_api import router as replacement_stack_router
from crew_legacy.api.roster_api import router as roster_router
from crew_legacy.api.training_assignment import router as training_assignment_router
from crew_legacy.api.training_holiday_api import router as training_holiday_router
from crew_legacy.api.morning_presentation import router as morning_presentation_router
from crew_legacy.api.crew_threads import router as crew_threads_router
from crew_legacy.api.audit_trail import router as audit_trail_router
from crew_legacy.api.sports_api import router as sports_router
from crew_legacy.api.special_events import router as special_events_router
from crew_legacy.api.operations_api import router as operations_router
from crew_legacy.api.google_sheet_api import router as google_sheet_router


router = APIRouter(prefix="/api/crew")
router.include_router(admin_router, prefix="/admin")
router.include_router(admin_leave_duty_report_router, prefix="/admin")
router.include_router(admin_backfill_router)
router.include_router(auth_router, prefix="/auth")
router.include_router(dashboard_router)
router.include_router(leave_router, prefix="/leave")
router.include_router(mail_settings_router, prefix="/admin/mail-settings")
router.include_router(notification_router, prefix="/notifications")
router.include_router(profile_router, prefix="/profile")
router.include_router(replacement_router, prefix="/replacement")
router.include_router(replacement_stack_router)
router.include_router(roster_router, prefix="/roster")
router.include_router(training_assignment_router, prefix="/training-assign")
router.include_router(training_holiday_router, prefix="/Training_holiday")
router.include_router(morning_presentation_router)
router.include_router(crew_threads_router, prefix="/threads")
router.include_router(audit_trail_router, prefix="/audit-trail")
router.include_router(sports_router, prefix="/sports")
router.include_router(operations_router, prefix="/operations")

router.include_router(special_events_router, prefix="/special-events")
router.include_router(google_sheet_router)
