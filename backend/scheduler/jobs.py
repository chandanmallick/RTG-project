from apscheduler.schedulers.background import (
    BackgroundScheduler
)

from datetime import date, datetime, timedelta
from zoneinfo import ZoneInfo

from services.pipeline_runner import (
    PipelineRunner
)

from services.rtg_dashboard_service import (
    RTGDashboardService
)

from services.pipeline_logger import (
    PipelineLogger
)

from services.psp_service import PSPService
from services.db_handler import MongoService
from crew_legacy.api.replacement import auto_accept_pending_duty_notifications
from crew_legacy.api.morning_presentation import send_morning_presentation_reminders
from crew_legacy.services.leave_reminder_service import scan_and_send_leave_approval_reminders
from crew_legacy.services.approval_reminder_service import scan_and_send_all_pending_approval_reminders
from crew_legacy.services.replacement_roster_service import auto_allocate_d5_replacements

scheduler = BackgroundScheduler()


def run_dso_shared_folder_sync(report_type):
    from routes.dso_report_routes import sync_dso_report_from_folder

    local_date = datetime.now(ZoneInfo("Asia/Kolkata")).date()
    report_day = local_date - timedelta(days=1) if report_type == "morning" else local_date
    revision_id = f"DSO_{report_type.upper()}_{local_date:%Y%m%d_%H%M%S}"
    try:
        result = sync_dso_report_from_folder(
            report_type=report_type,
            report_date=report_day.isoformat(),
            overwrite=True,
        )
        PipelineLogger().log(
            revision_id=revision_id,
            pipeline_type="DSO_REPORT",
            process_name=f"DSO_{report_type.upper()}_SHARED_FOLDER_SYNC",
            status="SUCCESS",
            message=f"Processed {result['source_file']}",
            extra_data={"report_type": report_type, "report_date": report_day.isoformat()},
        )
        return result
    except Exception as exc:
        PipelineLogger().log(
            revision_id=revision_id,
            pipeline_type="DSO_REPORT",
            process_name=f"DSO_{report_type.upper()}_SHARED_FOLDER_SYNC",
            status="FAILED",
            message=str(exc),
            extra_data={"report_type": report_type, "report_date": report_day.isoformat()},
        )
        raise


def run_er_plant_deviation_sync():
    from routes.plant_deviation_routes import sync_er_day_ahead_report

    report_date = datetime.now(ZoneInfo("Asia/Kolkata")).date().isoformat()
    revision_id = f"ER_PLANT_DEVIATION_{datetime.now(ZoneInfo('Asia/Kolkata')):%Y%m%d_%H%M%S}"
    try:
        result = sync_er_day_ahead_report(report_date)
        PipelineLogger().log(
            revision_id=revision_id,
            pipeline_type="PLANT_DEVIATION",
            process_name="ER_MOP_NETWORK_SYNC_1130",
            status="SUCCESS",
            message=f"Processed ER network report for {report_date}",
            extra_data={"report_date": report_date, "rows": result.get("rows", 0)},
        )
        return result
    except Exception as exc:
        PipelineLogger().log(
            revision_id=revision_id,
            pipeline_type="PLANT_DEVIATION",
            process_name="ER_MOP_NETWORK_SYNC_1130",
            status="FAILED",
            message=str(exc),
            extra_data={"report_date": report_date},
        )
        raise


scheduler.add_job(
    run_dso_shared_folder_sync,
    trigger="cron",
    hour=7,
    minute=30,
    timezone="Asia/Kolkata",
    kwargs={"report_type": "morning"},
    id="dso_morning_shared_folder_0730",
    max_instances=1,
    coalesce=True,
    misfire_grace_time=1800,
    replace_existing=True,
)

scheduler.add_job(
    run_er_plant_deviation_sync,
    trigger="cron",
    hour=11,
    minute=30,
    timezone="Asia/Kolkata",
    id="er_mop_network_sync_1130",
    max_instances=1,
    coalesce=True,
    misfire_grace_time=1800,
    replace_existing=True,
)

scheduler.add_job(
    run_dso_shared_folder_sync,
    trigger="cron",
    hour=17,
    minute=30,
    timezone="Asia/Kolkata",
    kwargs={"report_type": "evening"},
    id="dso_evening_shared_folder_1730",
    max_instances=1,
    coalesce=True,
    misfire_grace_time=1800,
    replace_existing=True,
)

scheduler.add_job(
    auto_accept_pending_duty_notifications,
    trigger="interval",
    minutes=1,
    id="crew_replacement_auto_accept",
    max_instances=1,
    coalesce=True,
    misfire_grace_time=120,
    replace_existing=True,
)

scheduler.add_job(
    send_morning_presentation_reminders,
    trigger="cron",
    hour="8,13,17",
    minute=0,
    timezone="Asia/Kolkata",
    id="morning_presentation_d1_reminders",
    max_instances=1,
    coalesce=True,
    misfire_grace_time=1800,
    replace_existing=True,
)

scheduler.add_job(
    scan_and_send_leave_approval_reminders,
    trigger="cron",
    hour="9,16",
    minute=0,
    timezone="Asia/Kolkata",
    id="leave_approval_twice_daily_reminders",
    max_instances=1,
    coalesce=True,
    misfire_grace_time=3600,
    replace_existing=True,
)

scheduler.add_job(
    scan_and_send_all_pending_approval_reminders,
    trigger="cron",
    hour="9,16",
    minute=15,
    timezone="Asia/Kolkata",
    id="all_pending_approvals_reminders",
    max_instances=1,
    coalesce=True,
    misfire_grace_time=3600,
    replace_existing=True,
)


scheduler.add_job(
    auto_allocate_d5_replacements,
    trigger="cron",
    hour=7,
    minute=0,
    timezone="Asia/Kolkata",
    id="replacement_roster_d5_allocation",
    max_instances=1,
    coalesce=True,
    misfire_grace_time=3600,
    replace_existing=True,
)


def run_auto_daily_mobile_briefing_job():
    """
    Automated Daily Briefing HTML Report dispatch at 08:00 hrs (Asia/Kolkata).
    Generates the HTML briefing (Mobile View) and dispatches email to configured recipients
    from Admin Module (admin/mail-settings).
    """
    import asyncio
    import logging
    from services.mobile_briefing_service import build_mobile_briefing_data, generate_mobile_briefing_html
    from crew_legacy.admin_logic.notification_service import workflow_mail_templates, replacement_mail_settings, send_email

    local_logger = logging.getLogger("daily_mobile_briefing_auto")
    revision_id = f"BRIEFING_AUTO_{datetime.now(ZoneInfo('Asia/Kolkata')):%Y%m%d_%H%M%S}"

    try:
        data = asyncio.run(build_mobile_briefing_data())
        rendered_html = generate_mobile_briefing_html(data)
        report_date = data.get("date_formatted") or data.get("date")

        templates = workflow_mail_templates()
        briefing_tmpl = templates.get("daily_mobile_briefing") or {}
        mail_settings = replacement_mail_settings()

        if not briefing_tmpl.get("enabled", True):
            local_logger.info("Daily mobile briefing workflow email is disabled in mail settings. Skipping auto send.")
            return {"success": False, "message": "Workflow disabled in mail settings"}

        to_raw = briefing_tmpl.get("recipients") or ""
        cc_raw = briefing_tmpl.get("ccRecipients") or ""
        to_list = [addr.strip() for addr in to_raw.replace(";", ",").split(",") if addr.strip()]
        cc_list = [addr.strip() for addr in cc_raw.replace(";", ",").split(",") if addr.strip()]

        if not to_list:
            rep_mb = str(mail_settings.get("reportMailbox") or "").strip()
            if rep_mb:
                to_list = [rep_mb]

        if not to_list:
            local_logger.warning("No recipient mail addresses configured for daily mobile briefing. Skipping auto send.")
            return {"success": False, "message": "No recipients configured in admin/mail-settings"}

        subject_tmpl = briefing_tmpl.get("subjectTemplate") or "Daily Power System & Crew Briefing - {report_date}"
        subject = subject_tmpl.replace("{report_date}", report_date)

        send_result = send_email(
            to_list=to_list,
            subject=subject,
            body=rendered_html,
            html=True,
            cc_list=cc_list if cc_list else None,
            sender=mail_settings.get("sender"),
            enabled=True,
        )

        PipelineLogger().log(
            revision_id=revision_id,
            pipeline_type="MOBILE_BRIEFING",
            process_name="AUTO_0800_HTML_BRIEFING",
            status="SUCCESS",
            message=f"Dispatched Daily Mobile Briefing HTML report for {report_date} to {len(to_list)} recipients",
            extra_data={"report_date": report_date, "recipients": to_list, "cc": cc_list},
        )
        return {"success": True, "date": report_date, "recipients": to_list}
    except Exception as exc:
        local_logger.error(f"Auto daily mobile briefing job failed: {exc}", exc_info=True)
        PipelineLogger().log(
            revision_id=revision_id,
            pipeline_type="MOBILE_BRIEFING",
            process_name="AUTO_0800_HTML_BRIEFING",
            status="FAILED",
            message=str(exc),
            extra_data={},
        )
        return {"success": False, "error": str(exc)}


scheduler.add_job(
    run_auto_daily_mobile_briefing_job,
    trigger="cron",
    hour=8,
    minute=0,
    timezone="Asia/Kolkata",
    id="daily_mobile_briefing_auto_0800",
    max_instances=1,
    coalesce=True,
    misfire_grace_time=1800,
    replace_existing=True,
)

PSP_DAILY_SOURCE_STATUS_COLLECTION = "psp_daily_source_sync_status"

PSP_DAILY_DEMAND_SOURCES = {
    "nldc_demand": {
        "label": "NLDC Demand",
        "fetch": PSPService.fetch_and_save_nldc_demand_date
    },
    "india_15_min_demand": {
        "label": "15 Min Data",
        "fetch": PSPService.fetch_and_save_india_15_min_demand_date
    },
    "all_state_demand": {
        "label": "State Demand",
        "fetch": PSPService.fetch_and_save_all_state_demand_date
    }
}


def run_rtg_dashboard_snapshot_job():

    try:

        count = (
            RTGDashboardService
            .fetch_snapshot()
        )

        PipelineLogger().log(
            revision_id=None,
            pipeline_type="RTG_DASHBOARD",
            process_name="RTG_DASHBOARD_SNAPSHOT",
            status="SUCCESS",
            message=(
                f"{count} records inserted "
                "into rtg_dashboard_snapshot"
            ),
            extra_data={
                "interval_minutes": 15
            }
        )

    except Exception as e:

        PipelineLogger().log(
            revision_id=None,
            pipeline_type="RTG_DASHBOARD",
            process_name="RTG_DASHBOARD_SNAPSHOT",
            status="FAILED",
            message=str(e),
            extra_data={
                "interval_minutes": 15
            }
        )


def run_isgs_schedule_reconciliation_job():
    from routes.rtg_dashboard_routes import run_scheduled_isgs_schedule_check
    try:
        return run_scheduled_isgs_schedule_check()
    except Exception as exc:
        PipelineLogger().log(
            revision_id=None,
            pipeline_type="RTG_DASHBOARD",
            process_name="ISGS_SCHEDULE_RECONCILIATION",
            status="FAILED",
            message=str(exc),
            extra_data={"base_interval_minutes": 15},
        )
        return {"success": False, "message": str(exc)}

scheduler.add_job(

    PipelineRunner.run_schedule_pipeline,

    trigger="interval",

    minutes=5,

    max_instances=1,

    coalesce=True,

    misfire_grace_time=60
)

scheduler.add_job(

    PipelineRunner.run_outage_pipeline,

    trigger="interval",

    minutes=15,

    id="outage_pipeline_15min",

    max_instances=1,

    coalesce=True,
    
    misfire_grace_time=300,

    replace_existing=True
)

scheduler.add_job(
    run_isgs_schedule_reconciliation_job,
    trigger="interval",
    minutes=15,
    id="isgs_schedule_reconciliation_15min",
    max_instances=1,
    coalesce=True,
    misfire_grace_time=300,
    next_run_time=datetime.now() + timedelta(seconds=90),
    replace_existing=True,
)

scheduler.add_job(

    run_rtg_dashboard_snapshot_job,

    trigger="interval",

    minutes=15,

    id="rtg_dashboard_snapshot_15min",

    max_instances=1,

    coalesce=True,

    misfire_grace_time=300,

    next_run_time=datetime.now(),

    replace_existing=True
)


def run_psp_daily_job():
    logger = PipelineLogger()
    revision_id = (
        "PSP_DAILY_"
        + datetime.now().strftime("%Y%m%d_%H%M%S")
    )

    try:
        from datetime import date
        yesterday = date.today() - timedelta(days=1)
        from routes.psp_routes import refresh_psp_operational_sources
        results = refresh_psp_operational_sources(yesterday)
        failed = {
            key: value
            for key, value in results.items()
            if not value.get("success")
        }
        logger.log(
            revision_id=revision_id,
            pipeline_type="PSP",
            process_name="PSP_DAILY_REFRESH",
            status="FAILED" if failed else "SUCCESS",
            message=(
                "PSP daily refresh completed with failures"
                if failed
                else "PSP daily refresh completed"
            ),
            extra_data={
                "date": yesterday.isoformat(),
                "results": results,
                "failed": failed,
            }
        )
    except Exception as e:
        logger.log(
            revision_id=revision_id,
            pipeline_type="PSP",
            process_name="PSP_DAILY_REFRESH",
            status="FAILED",
            message=str(e),
            extra_data={
                "error_type": type(e).__name__,
            }
        )
        raise


def run_single_psp_daily_source(source_key: str, target_date: date):
    source = PSP_DAILY_DEMAND_SOURCES[source_key]

    try:
        result = source["fetch"](target_date)
        success = bool(result.get("success"))
        return {
            "success": success,
            "label": source["label"],
            "records": result.get("records"),
            "message": result.get("message") or (
                f"{source['label']} synced"
                if success
                else f"{source['label']} sync failed"
            )
        }
    except Exception as exc:
        return {
            "success": False,
            "label": source["label"],
            "message": str(exc),
            "error_type": type(exc).__name__
        }


def save_psp_daily_source_status(
    target_date: date,
    revision_id: str,
    mode: str,
    results: dict,
    previous_results: dict = None
):
    merged_results = {
        **(previous_results or {}),
        **results
    }
    failed = {
        key: value
        for key, value in merged_results.items()
        if not value.get("success")
    }
    status = "FAILED" if failed else "SUCCESS"
    now_text = datetime.now().isoformat()
    db = MongoService()
    db.db[PSP_DAILY_SOURCE_STATUS_COLLECTION].update_one(
        {"_id": target_date.isoformat()},
        {
            "$set": {
                "date": target_date.isoformat(),
                "status": status,
                "results": merged_results,
                "failed": failed,
                "last_mode": mode,
                "last_revision_id": revision_id,
                "last_run_at": now_text
            },
            "$push": {
                "attempts": {
                    "mode": mode,
                    "revision_id": revision_id,
                    "run_at": now_text,
                    "results": results
                }
            }
        },
        upsert=True
    )
    return merged_results, failed, status


def run_psp_daily_demand_sources_job(retry_failed_only: bool = False):
    logger = PipelineLogger()
    target_date = date.today() - timedelta(days=1)
    mode = "RETRY_FAILED" if retry_failed_only else "DAILY_FULL"
    revision_id = (
        "PSP_DAILY_DEMAND_SOURCES_"
        + mode
        + "_"
        + datetime.now().strftime("%Y%m%d_%H%M%S")
    )

    previous_results = {}
    source_keys = list(PSP_DAILY_DEMAND_SOURCES.keys())

    if retry_failed_only:
        status_doc = MongoService().db[
            PSP_DAILY_SOURCE_STATUS_COLLECTION
        ].find_one(
            {"_id": target_date.isoformat()}
        )
        previous_results = (status_doc or {}).get("results") or {}
        failed = (status_doc or {}).get("failed") or {}
        source_keys = [
            key
            for key in failed.keys()
            if key in PSP_DAILY_DEMAND_SOURCES
        ]

        if not source_keys:
            logger.log(
                revision_id=revision_id,
                pipeline_type="PSP",
                process_name="PSP_DAILY_DEMAND_SOURCES_RETRY",
                status="SUCCESS",
                message="No failed PSP daily demand sources found for 11 AM retry.",
                extra_data={
                    "date": target_date.isoformat(),
                    "previous_status": (status_doc or {}).get("status")
                }
            )
            return {
                "success": True,
                "date": target_date.isoformat(),
                "message": "No failed sources to retry.",
                "retried": []
            }

    results = {}
    for source_key in source_keys:
        results[source_key] = run_single_psp_daily_source(
            source_key,
            target_date
        )

    merged_results, failed, status = save_psp_daily_source_status(
        target_date=target_date,
        revision_id=revision_id,
        mode=mode,
        results=results,
        previous_results=previous_results
    )

    logger.log(
        revision_id=revision_id,
        pipeline_type="PSP",
        process_name=(
            "PSP_DAILY_DEMAND_SOURCES_RETRY"
            if retry_failed_only
            else "PSP_DAILY_DEMAND_SOURCES"
        ),
        status=status,
        message=(
            "PSP daily demand source retry completed with failures"
            if retry_failed_only and failed
            else "PSP daily demand source retry completed"
            if retry_failed_only
            else "PSP daily demand source sync completed with failures"
            if failed
            else "PSP daily demand source sync completed"
        ),
        extra_data={
            "date": target_date.isoformat(),
            "mode": mode,
            "results": merged_results,
            "failed": failed,
            "source_keys": source_keys
        }
    )

    return {
        "success": status == "SUCCESS",
        "date": target_date.isoformat(),
        "mode": mode,
        "results": merged_results,
        "failed": failed
    }


scheduler.add_job(
    run_psp_daily_job,

    trigger="cron",

    hour=7,

    minute=20,

    timezone="Asia/Kolkata",

    id="psp_daily_0720am",

    replace_existing=True
)

scheduler.add_job(
    run_psp_daily_demand_sources_job,

    trigger="cron",

    hour=9,

    minute=30,

    timezone="Asia/Kolkata",

    id="psp_daily_demand_sources_0930",

    max_instances=1,

    coalesce=True,

    misfire_grace_time=1800,

    replace_existing=True
)

scheduler.add_job(
    run_psp_daily_demand_sources_job,

    trigger="cron",

    hour=10,

    minute=30,

    timezone="Asia/Kolkata",

    id="psp_daily_demand_sources_1030_retry",

    kwargs={
        "retry_failed_only": True
    },

    max_instances=1,

    coalesce=True,

    misfire_grace_time=1800,

    replace_existing=True
)

scheduler.add_job(
    run_psp_daily_job,

    trigger="cron",

    hour=21,

    minute=0,

    id="psp_daily_9pm",

    replace_existing=True
)


def run_weather_d2_daily_sync():
    """Daily 10:00 AM IST job: fetch D-2 real NASA POWER daily weather for all dropdown cities and save to weather_saved_data."""
    from datetime import date, datetime, timedelta, timezone
    from pymongo import ASCENDING, UpdateOne
    from services.weather_service import WeatherService
    from services.db_handler import MongoService

    target = date.today() - timedelta(days=2)
    target_compact = target.strftime("%Y%m%d")
    target_iso = target.isoformat()
    ws = WeatherService()
    col = MongoService().db["weather_saved_data"]
    col.create_index([("city_key", ASCENDING), ("date", ASCENDING)], unique=True)
    now_iso = datetime.now(timezone.utc).isoformat()
    saved_cities = 0
    for city in ws.get_cities():
        if city.get("state") == "Reference Coordinates":
            continue
        name = city["name"]
        lat = round(float(city["latitude"]), 4)
        lon = round(float(city["longitude"]), 4)
        ck = f"{name.strip().upper()}:{lat}:{lon}"
        try:
            res = ws.fetch_nasa_power_data(
                latitude=lat,
                longitude=lon,
                start=target_compact,
                end=target_compact,
                city_name=name,
                force_refresh=True,
            )
            if res.get("source") != "nasa_power_live":
                print(f"[weather_d2_sync] skipped {name} for {target_iso} (source={res.get('source')})", flush=True)
                continue
            ops = []
            for rec in (res.get("daily_records") or []):
                d_str = str(rec.get("date") or "").strip()
                if not d_str or rec.get("t2m") in (None, -999):
                    continue
                ops.append(UpdateOne(
                    {"city_key": ck, "date": d_str},
                    {"$set": {
                        "city_key": ck,
                        "city_name": name,
                        "latitude": lat,
                        "longitude": lon,
                        "date": d_str,
                        "date_raw": rec.get("date_raw") or d_str.replace("-", ""),
                        "t2m": rec.get("t2m"),
                        "t2m_max": rec.get("t2m_max"),
                        "t2m_min": rec.get("t2m_min"),
                        "t2m_range": rec.get("t2m_range"),
                        "t2mdew": rec.get("t2mdew"),
                        "t2mwet": rec.get("t2mwet"),
                        "ts": rec.get("ts"),
                        "source": "nasa_power_live",
                        "saved_at": now_iso,
                    }},
                    upsert=True,
                ))
            if ops:
                col.bulk_write(ops, ordered=False)
                saved_cities += 1
        except Exception as exc:
            print(f"[weather_d2_sync] failed {name} for {target_iso}: {exc}", flush=True)
    print(f"[weather_d2_sync] completed D-2 ({target_iso}): saved={saved_cities} cities", flush=True)


scheduler.add_job(
    run_weather_d2_daily_sync,
    trigger="cron",
    hour=10,
    minute=0,
    timezone="Asia/Kolkata",
    id="weather_nasa_daily_10am_d2",
    max_instances=1,
    coalesce=True,
    misfire_grace_time=3600,
    replace_existing=True,
)
