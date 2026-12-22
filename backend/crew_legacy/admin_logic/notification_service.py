import os
from pathlib import Path
import logging
from datetime import datetime
import threading

import urllib.parse
import time
import requests
from requests.adapters import HTTPAdapter

from crew_legacy.database.database_mongo import (
    duty_notification_collection,
    mail_notification_settings_collection,
)

TRUTHY = {"1", "true", "yes", "on"}
logger = logging.getLogger(__name__)

_graph_session = requests.Session()
_graph_session.mount("https://", HTTPAdapter(pool_connections=10, pool_maxsize=10))
_graph_token_lock = threading.Lock()
_graph_token_cache = {"key": None, "token": None, "expires_at": 0.0}


def _get_graph_access_token(tenant_id: str, client_id: str, client_secret: str, force_refresh: bool = False):
    cache_key = (tenant_id, client_id)
    now = time.time()
    with _graph_token_lock:
        if (
            not force_refresh
            and _graph_token_cache["key"] == cache_key
            and _graph_token_cache["token"]
            and now < _graph_token_cache["expires_at"]
        ):
            return _graph_token_cache["token"], None

        token_response = _graph_session.post(
            f"https://login.microsoftonline.com/{tenant_id}/oauth2/v2.0/token",
            data={
                "grant_type": "client_credentials",
                "client_id": client_id,
                "client_secret": client_secret,
                "scope": "https://graph.microsoft.com/.default",
            },
            timeout=20,
        )
        token_payload = token_response.json() if token_response.content else {}
        if token_response.status_code != 200:
            aad_codes = token_payload.get("error_codes") or []
            safe_code = aad_codes[0] if aad_codes else token_payload.get("error") or "unknown"
            return None, f"Microsoft Graph authentication failed (HTTP {token_response.status_code}, {safe_code})"
        access_token = token_payload.get("access_token")
        if not access_token:
            raise RuntimeError("Microsoft Graph did not return an access token")
        expires_in = int(token_payload.get("expires_in") or 3600)
        _graph_token_cache["key"] = cache_key
        _graph_token_cache["token"] = access_token
        _graph_token_cache["expires_at"] = now + max(60, expires_in - 120)
        return access_token, None
REPLACEMENT_MAIL_SETTINGS_ID = "replacement_duty_mail"
MAIL_TEMPLATE_SETTINGS_ID = "workflow_mail_templates"
LEGACY_REPLACEMENT_SUBJECT = "Replacement Duty Request - {shift_name} - {date}"
LEGACY_REPLACEMENT_BODY = (
    "{replacement_person} is requested to perform {shift_name} duty on {date} "
    "in place of {leave_person}."
)
DEFAULT_REPLACEMENT_SUBJECT = "Replacement Duty Assigned - {shift_name} - {date}"
DEFAULT_REPLACEMENT_BODY = (
    "A replacement duty has been assigned.\n\n"
    "Replacement employee: {replacement_person}\n"
    "Duty: {shift_name}\n"
    "Duty Date(s): {date}\n"
    "In place of: {leave_person}\n"
    "Group: {group_name}\n\n"
    "Please check the duty calendar for details.\n"
    "To convey any difficulty to perform duty, it may be conveyed via \"COMPASS\" Portal login. Crew Management Dashboard: {dashboard_url}"
)
DEFAULT_ACTING_SIC_SUBJECT = "Acting Shift-in-Charge Designated - {group_name} - {date}"
DEFAULT_ACTING_SIC_BODY = (
    "You have been designated as Acting Shift-in-Charge (Acting SIC).\n\n"
    "Acting SIC: {replacement_person}\n"
    "Group: {group_name}\n"
    "Duty Date(s): {date}\n"
    "In place of: {leave_person}\n"
    "Shift / Purpose: {shift_name}\n\n"
    "Please check the duty calendar for details.\n"
    "To convey any difficulty to perform duty, it may be conveyed via \"COMPASS\" Portal login. Crew Management Dashboard: {dashboard_url}"
)
DEFAULT_REPLACEMENT_SWAPPED_SUBJECT = "Replacement Duty Swapped - {shift_name} on {date}"
DEFAULT_REPLACEMENT_SWAPPED_BODY = (
    "Dear Sir/Madam,\n\n"
    "Your replacement duty assignment has been swapped with another replacement duty.\n\n"
    "New Assignment Details:\n"
    "• Employee: {replacement_person}\n"
    "• New Duty Date(s): {date}\n"
    "• Shift: {shift_name}\n"
    "• In place of: {leave_person}\n"
    "• Group: {group_name}\n\n"
    "Previous Assignment:\n"
    "• Previous Date / Shift: {old_date} ({old_shift_name})\n"
    "• In place of: {old_leave_person}\n\n"
    "Swapped with: {swapped_with_person}\n"
    "Reason / Remarks: {reason}\n\n"
    "Please check the COMPASS duty calendar for details.\n"
    "To convey any difficulty to perform duty, it may be conveyed via \"COMPASS\" Portal login. Crew Management Dashboard: {dashboard_url}"
)


WORKFLOW_MAIL_DEFAULTS = {
    "schedule_data_charts": {
        "label": "Schedule data chart report",
        "enabled": False,
        "recipients": "",
        "ccRecipients": "",
        "subjectTemplate": "Schedule, Actual & Deviation Charts - {report_date}",
        "bodyTemplate": (
            "Dear Sir/Madam,<br><br>"
            "Please find attached the generator-wise Schedule, Actual and "
            "Deviation chart report for <strong>{report_date}</strong>."
        ),
    },
    "psp_voltage_discrepancy": {
        "label": "PSP Voltage discrepancy report",
        "enabled": False,
        "recipients": "",
        "ccRecipients": "",
        "subjectTemplate": "PSP Voltage Discrepancy Report - {report_date}",
        "bodyTemplate": (
            "Dear Sir/Madam,<br><br>"
            "Please find below the PSP voltage data discrepancies for <strong>{report_date}</strong>. "
            "The report contains {issue_station_count} affected substation(s) and {issue_block_count} issue block(s)."
        ),
    },
    "daily_mobile_briefing": {
        "label": "Daily Mobile Briefing (Crew & PSP)",
        "enabled": True,
        "recipients": "",
        "ccRecipients": "",
        "subjectTemplate": "Daily Power System & Crew Briefing - {report_date}",
        "bodyTemplate": (
            "Dear Officers,<br><br>"
            "Please find below the live Daily Power System & Crew Briefing for <strong>{report_date}</strong>, "
            "including the 4-Day Crew Duty Schedule, Regional Energy & Demand Comparison Tiles, Energy Composition, "
            "State-wise Generation & UI, and All-Time Record Comparisons."
        ),
    },
    "replacement_assigned": {
        "label": "Replacement duty assigned",
        "enabled": True,
        "subjectTemplate": DEFAULT_REPLACEMENT_SUBJECT,
        "bodyTemplate": DEFAULT_REPLACEMENT_BODY,
    },
    "acting_sic_assigned": {
        "label": "Acting Shift-in-Charge designated",
        "enabled": True,
        "subjectTemplate": DEFAULT_ACTING_SIC_SUBJECT,
        "bodyTemplate": DEFAULT_ACTING_SIC_BODY,
    },
    "replacement_revoked": {
        "label": "Replacement duty revoked / cancelled",
        "enabled": True,
        "subjectTemplate": "Replacement Duty Revoked / Cancelled - {shift_name} - {date}",
        "bodyTemplate": (
            "Dear {replacement_name},\n\n"
            "Please be informed that your previously assigned replacement duty has been revoked / cancelled.\n\n"
            "Employee: {replacement_person}\n"
            "Revoked Duty: {shift_name}\n"
            "Date: {date}\n"
            "Originally in place of: {leave_person}\n"
            "Group: {group_name}\n"
            "Reason: {reason}\n\n"
            "You are not required to perform this replacement duty. Please check the COMPASS Portal Duty Calendar for the updated schedule: {dashboard_url}"
        ),
    },
    "replacement_swapped": {
        "label": "Replacement duty swapped",
        "enabled": True,
        "subjectTemplate": DEFAULT_REPLACEMENT_SWAPPED_SUBJECT,
        "bodyTemplate": DEFAULT_REPLACEMENT_SWAPPED_BODY,
    },
    "leave_applied": {
        "label": "Leave application submitted to SIC",
        "enabled": True,
        "subjectTemplate": "Leave application for SIC review - {employee_name}",
        "bodyTemplate": "{employee_name} ({employee_id}) applied for {leave_count} leave day(s): {leave_dates}. Group: {group_name}.\nReason: {reason}",
    },
    "leave_sic_forwarded": {
        "label": "Leave approved and forwarded by SIC",
        "enabled": True,
        "subjectTemplate": "Leave Approved and Forwarded by SIC",
        "bodyTemplate": "Leave approved by SIC and forwarded for final approval.\n\nName: {employee_name}\nEmployee ID: {employee_id}\nDate: {leave_date}\nType: {leave_type}\nReason: {reason}\nRemarks: {comment}",
    },
    "leave_sic_rejected": {
        "label": "Leave rejected by SIC",
        "enabled": True,
        "subjectTemplate": "Leave Rejected by SIC",
        "bodyTemplate": "Your leave has been rejected by SIC.\n\nDate: {leave_date}\nType: {leave_type}\nReason: {reason}\nRejection Remarks: {comment}",
    },
    "leave_reporting_applied": {
        "label": "Non-shift leave submitted to Reporting Officer",
        "enabled": True,
        "subjectTemplate": "Leave application for Reporting Officer approval - {employee_name}",
        "bodyTemplate": "{employee_name} ({employee_id}) applied for {leave_count} leave day(s): {leave_dates}.\nReason: {reason}",
    },
    "leave_reporting_forwarded": {
        "label": "Non-shift leave forwarded in reporting hierarchy",
        "enabled": True,
        "subjectTemplate": "Leave forwarded for organization approval",
        "bodyTemplate": "Leave for {employee_name} ({employee_id}) on {leave_date} awaits the next configured approval.\nReason: {reason}\nRemarks: {comment}",
    },
    "leave_reporting_rejected": {
        "label": "Non-shift leave rejected by Reporting Officer",
        "enabled": True,
        "subjectTemplate": "Leave Rejected by Reporting Officer",
        "bodyTemplate": "Your leave has been rejected by the Reporting Officer.\n\nDate: {leave_date}\nType: {leave_type}\nReason: {reason}\nRejection Remarks: {comment}",
    },
    "leave_hierarchy_approved": {
        "label": "Non-shift leave finally approved",
        "enabled": True,
        "subjectTemplate": "Leave Finally Approved",
        "bodyTemplate": "Leave has received final approval from the reporting hierarchy.\n\nName: {employee_name}\nEmployee ID: {employee_id}\nDate: {leave_date}\nType: {leave_type}\nReason: {reason}\nRemarks: {comment}",
    },
    "leave_hierarchy_rejected": {
        "label": "Non-shift leave rejected in reporting hierarchy",
        "enabled": True,
        "subjectTemplate": "Leave Rejected",
        "bodyTemplate": "Your leave has been rejected in the reporting hierarchy.\n\nDate: {leave_date}\nType: {leave_type}\nReason: {reason}\nRejection Remarks: {comment}",
    },
    "leave_dic_approved": {
        "label": "Leave finally approved by DIC",
        "enabled": True,
        "subjectTemplate": "Leave Finally Approved by DIC",
        "bodyTemplate": "Leave has received final approval from the DIC.\n\nName: {employee_name}\nEmployee ID: {employee_id}\nDate: {leave_date}\nType: {leave_type}\nReason: {reason}\nRemarks: {comment}",
    },
    "leave_dic_rejected": {
        "label": "Leave rejected by DIC",
        "enabled": True,
        "subjectTemplate": "Leave Rejected",
        "bodyTemplate": "Your leave has been rejected.\n\nDate: {leave_date}\nType: {leave_type}\nReason: {reason}\nRejection Remarks: {comment}",
    },
    "training_approved": {
        "label": "Training nomination finally approved",
        "enabled": True,
        "subjectTemplate": "Training approved - {training_name}",
        "bodyTemplate": (
            "Training nomination has been approved.\n\n"
            "Employee: {employee_name} ({employee_id})\n"
            "Training: {training_name}\nPeriod: {training_period}\n"
            "Location: {training_location}\nAdjacent OFF: {adjacent_off}"
        ),
    },
    "training_adjacent_off_approved": {
        "label": "Training adjacent OFF finally approved",
        "enabled": True,
        "subjectTemplate": "Training adjacent OFF approved - {training_name}",
        "bodyTemplate": (
            "Adjacent OFF has been approved.\n\n"
            "Employee: {employee_name} ({employee_id})\n"
            "Training: {training_name}\nPeriod: {training_period}\n"
            "Location: {training_location}\nApproved OFF: {adjacent_off}"
        ),
    },
    "leave_approval_reminder": {
        "label": "Leave approval pending reminder",
        "enabled": True,
        "subjectTemplate": "Reminder: Leave Approval Pending ({urgency_tag}) - {employee_name}",
        "bodyTemplate": (
            "Dear Sir/Madam,\n\n"
            "This is a reminder that the following leave application has been pending approval for {pending_days} day(s):\n\n"
            "Employee: {employee_name} ({employee_id})\n"
            "Leave Date: {leave_date}\n"
            "Leave Type: {leave_type}\n"
            "Urgency Tag: {urgency_tag}\n"
            "Current Stage: {approval_stage}\n"
            "Status: {final_status}\n"
            "Applied On: {applied_date}\n"
            "Reason: {reason}\n\n"
            "Please review and take appropriate action on the duty calendar/portal."
        ),
    },
}


def workflow_mail_templates():
    stored = mail_notification_settings_collection.find_one(
        {"_id": MAIL_TEMPLATE_SETTINGS_ID}, {"_id": 0}
    ) or {}
    stored_templates = stored.get("templates") or {}
    legacy_replacement = mail_notification_settings_collection.find_one(
        {"_id": REPLACEMENT_MAIL_SETTINGS_ID}, {"_id": 0}
    ) or {}
    result = {}
    for key, defaults in WORKFLOW_MAIL_DEFAULTS.items():
        custom = stored_templates.get(key) or {}
        if key == "replacement_assigned" and not custom:
            legacy_subject = legacy_replacement.get("subjectTemplate")
            legacy_body = legacy_replacement.get("bodyTemplate")
            custom = {
                "enabled": legacy_replacement.get("enabled", defaults["enabled"]),
                "subjectTemplate": (
                    defaults["subjectTemplate"]
                    if legacy_subject == LEGACY_REPLACEMENT_SUBJECT
                    else legacy_subject
                ),
                "bodyTemplate": (
                    defaults["bodyTemplate"]
                    if legacy_body == LEGACY_REPLACEMENT_BODY
                    else legacy_body
                ),
            }
        if key == "replacement_assigned" and custom:
            custom = dict(custom)
            if custom.get("subjectTemplate") == LEGACY_REPLACEMENT_SUBJECT:
                custom["subjectTemplate"] = defaults["subjectTemplate"]
            if custom.get("bodyTemplate") == LEGACY_REPLACEMENT_BODY:
                custom["bodyTemplate"] = defaults["bodyTemplate"]
        result[key] = {
            "key": key,
            "label": defaults["label"],
            "enabled": bool(custom.get("enabled", defaults["enabled"])),
            "subjectTemplate": custom.get("subjectTemplate") or defaults["subjectTemplate"],
            "bodyTemplate": custom.get("bodyTemplate") or defaults["bodyTemplate"],
            "recipients": custom.get("recipients", defaults.get("recipients", "")),
            "ccRecipients": custom.get("ccRecipients", defaults.get("ccRecipients", "")),
        }
    return result


BACKEND_ENV_FILE = Path(__file__).resolve().parents[2] / ".env"


def _runtime_env_value(key: str) -> str:
    """Read admin-managed settings from disk so every Uvicorn worker sees updates."""
    try:
        if BACKEND_ENV_FILE.exists():
            with BACKEND_ENV_FILE.open(encoding="utf-8") as env_file:
                for raw_line in env_file:
                    line = raw_line.strip()
                    if not line or line.startswith("#") or "=" not in line:
                        continue
                    stored_key, stored_value = line.split("=", 1)
                    if stored_key.strip() == key:
                        return stored_value.strip().strip('"').strip("'")
    except OSError:
        pass
    return str(os.getenv(key, "")).strip()


def graph_credentials_configured():
    return all(
        _runtime_env_value(key)
        for key in ("CREW_GRAPH_TENANT_ID", "CREW_GRAPH_CLIENT_ID", "CREW_GRAPH_CLIENT_SECRET")
    )


def replacement_mail_settings():
    stored = mail_notification_settings_collection.find_one(
        {"_id": REPLACEMENT_MAIL_SETTINGS_ID},
        {"_id": 0},
    ) or {}
    return {
        "enabled": stored.get(
            "enabled",
            os.getenv("CREW_EMAIL_ENABLED", "0").strip().lower() in TRUTHY,
        ),
        "sender": str(stored.get("sender") or os.getenv("CREW_GRAPH_SENDER", "")).strip(),
        "reportMailbox": str(stored.get("reportMailbox") or os.getenv("CREW_GRAPH_REPORT_MAILBOX", "")).strip(),
        "plantReportInboxEnabled": bool(stored.get("plantReportInboxEnabled", False)),
        "subjectTemplate": stored.get("subjectTemplate") or DEFAULT_REPLACEMENT_SUBJECT,
        "bodyTemplate": stored.get("bodyTemplate") or DEFAULT_REPLACEMENT_BODY,
    }


def public_replacement_mail_settings():
    settings = replacement_mail_settings()
    tenant_id = _runtime_env_value("CREW_GRAPH_TENANT_ID")
    client_id = _runtime_env_value("CREW_GRAPH_CLIENT_ID")

    def masked_hint(value):
        if not value:
            return ""
        return ("*" * max(4, len(value) - 4)) + value[-4:]

    return {
        **settings,
        "provider": "Microsoft Graph",
        "credentialsConfigured": graph_credentials_configured(),
        "tenantConfigured": bool(tenant_id),
        "tenantHint": masked_hint(tenant_id),
        "clientConfigured": bool(client_id),
        "clientHint": masked_hint(client_id),
        "secretConfigured": bool(_runtime_env_value("CREW_GRAPH_CLIENT_SECRET")),
    }


def _clean_recipients(to_list):
    recipients = []
    seen = set()
    for value in to_list or []:
        email = str(value or "").strip()
        key = email.lower()
        if not email or "@" not in email or key in seen:
            continue
        seen.add(key)
        recipients.append(email)
    return recipients


def send_email(to_list, subject, body, *, html=False, sender=None, enabled=None, attachments=None, cc_list=None):
    """Send mail through Microsoft Graph without exposing credentials or tokens."""
    recipients = _clean_recipients(to_list)
    recipient_keys = {value.lower() for value in recipients}
    cc_recipients = [value for value in _clean_recipients(cc_list) if value.lower() not in recipient_keys]
    mail_cfg = None
    if enabled is None:
        env_enabled = os.getenv("CREW_EMAIL_ENABLED")
        if env_enabled is not None and env_enabled.strip() != "":
            enabled = env_enabled.strip().lower() in TRUTHY
        else:
            mail_cfg = replacement_mail_settings()
            enabled = bool(mail_cfg.get("enabled"))
    if not enabled:
        return {"status": "disabled", "recipientCount": len(recipients)}
    if not recipients:
        return {"status": "skipped", "recipientCount": 0, "error": "No recipient email address is configured"}
    if not graph_credentials_configured():
        return {"status": "failed", "recipientCount": len(recipients), "error": "Microsoft Graph credentials are not configured"}

    tenant_id = _runtime_env_value("CREW_GRAPH_TENANT_ID")
    client_id = _runtime_env_value("CREW_GRAPH_CLIENT_ID")
    client_secret = _runtime_env_value("CREW_GRAPH_CLIENT_SECRET")
    sender_address = str(sender or os.getenv("CREW_GRAPH_SENDER", "")).strip()
    if not sender_address:
        mail_cfg = mail_cfg if mail_cfg is not None else replacement_mail_settings()
        sender_address = str(mail_cfg.get("sender") or "").strip()
    if not sender_address:
        return {"status": "failed", "recipientCount": len(recipients), "error": "Sender mailbox is not configured"}

    try:
        access_token, token_err = _get_graph_access_token(tenant_id, client_id, client_secret)
        if token_err:
            return {
                "status": "failed",
                "recipientCount": len(recipients),
                "error": token_err,
            }

        graph_attachments = []
        for attachment in attachments or []:
            content = str(attachment.get("contentBytes") or "").strip()
            if not content:
                continue
            graph_attachments.append({
                "@odata.type": "#microsoft.graph.fileAttachment",
                "name": str(attachment.get("name") or "attachment"),
                "contentType": str(attachment.get("contentType") or "application/octet-stream"),
                "contentBytes": content,
            })
        _SYSTEM_MAIL_NOTE = "This is system generated mail. In case of any reply, please mail to Chandan Mallick & Bilash Achari"
        body_text = str(body or "")
        if "This is system generated mail." not in body_text:
            if html:
                note_html = (
                    '<hr style="border:none;border-top:1px solid #cbd5e1;margin:16px 0 8px 0;"/>'
                    '<p style="font-size:12px;color:#475569;margin:0;">'
                    '<em>This is system generated mail. In case of any reply, please mail to Chandan Mallick &amp; Bilash Achari</em>'
                    '</p>'
                )
                if "</body>" in body_text.lower():
                    idx = body_text.lower().rfind("</body>")
                    body_text = body_text[:idx] + note_html + body_text[idx:]
                else:
                    body_text = body_text + note_html
            else:
                body_text = f"{body_text}\n\n---\n{_SYSTEM_MAIL_NOTE}"

        message = {
            "subject": str(subject or "Duty notification"),
            "body": {"contentType": "HTML" if html else "Text", "content": body_text},
            "toRecipients": [
                {"emailAddress": {"address": email}}
                for email in recipients
            ],
        }
        if cc_recipients:
            message["ccRecipients"] = [
                {"emailAddress": {"address": email}}
                for email in cc_recipients
            ]
        if graph_attachments:
            message["attachments"] = graph_attachments
        encoded_sender = urllib.parse.quote(sender_address)
        endpoint = f"https://graph.microsoft.com/v1.0/users/{encoded_sender}/sendMail"
        req_headers = {"Authorization": f"Bearer {access_token}", "Content-Type": "application/json"}
        payload = {
            "message": message,
            "saveToSentItems": True,
        }

        # Send with retry for timeouts (payloads like mobile briefing can be 70KB+)
        message_response = None
        for attempt in range(2):
            try:
                message_response = _graph_session.post(
                    endpoint,
                    headers=req_headers,
                    json=payload,
                    timeout=60,
                )
                if message_response.status_code == 401 and attempt == 0:
                    fresh_token, fresh_err = _get_graph_access_token(
                        tenant_id, client_id, client_secret, force_refresh=True
                    )
                    if fresh_token and not fresh_err:
                        req_headers["Authorization"] = f"Bearer {fresh_token}"
                        continue
                break
            except requests.exceptions.Timeout:
                if attempt == 0:
                    time.sleep(1.5)
                    continue
                raise
            except requests.RequestException:
                raise

        if message_response is not None and message_response.status_code != 202:
            # Fallback attempt without saveToSentItems if 400 or 403 occurred on save
            if message_response.status_code in {400, 403}:
                try:
                    payload["saveToSentItems"] = False
                    retry_resp = _graph_session.post(
                        endpoint,
                        headers=req_headers,
                        json=payload,
                        timeout=60,
                    )
                    if retry_resp.status_code == 202:
                        return {"status": "sent", "recipientCount": len(recipients), "ccRecipientCount": len(cc_recipients), "subject": subject, "body": body, "sentAt": datetime.utcnow().isoformat()}
                except Exception:
                    pass

            try:
                graph_error = (message_response.json().get("error") or {})
            except (ValueError, AttributeError):
                graph_error = {}
            safe_code = str(graph_error.get("code") or "unknown")[:80]
            safe_message = " ".join(str(graph_error.get("message") or "").split())[:240]
            detail = f", {safe_code}"
            if safe_message:
                detail += f": {safe_message}"
            logger.error(f"Graph sendMail error: status={message_response.status_code}, code={safe_code}, msg={safe_message}")
            return {
                "status": "failed",
                "recipientCount": len(recipients),
                "error": f"Microsoft Graph returned HTTP {message_response.status_code}{detail}",
            }
        return {"status": "sent", "recipientCount": len(recipients), "ccRecipientCount": len(cc_recipients), "subject": subject, "body": body, "sentAt": datetime.utcnow().isoformat()}
    except requests.RequestException as exc:
        logger.error(f"Microsoft Graph sendMail RequestException: {exc}", exc_info=True)
        status_code = getattr(getattr(exc, "response", None), "status_code", None)
        resp_text = ""
        if getattr(exc, "response", None) is not None:
            try:
                resp_text = f" - {exc.response.text[:140]}"
            except Exception:
                pass
        if isinstance(exc, requests.exceptions.Timeout):
            err_detail = "Request timed out after 60s connecting to Microsoft Graph."
        elif status_code:
            err_detail = f"HTTP {status_code}{resp_text}"
        else:
            err_detail = f"{type(exc).__name__}: {str(exc)[:140]}"
        return {"status": "failed", "recipientCount": len(recipients), "error": f"Microsoft Graph request failed: {err_detail}"}
    except Exception as exc:
        logger.error(f"Unexpected send_email exception: {exc}", exc_info=True)
        return {"status": "failed", "recipientCount": len(recipients), "error": str(exc)[:180]}


class _TemplateValues(dict):
    def __missing__(self, key):
        return "{" + key + "}"


def send_replacement_duty_email(to_list, values):
    settings = replacement_mail_settings()
    templates = workflow_mail_templates()
    if (values or {}).get("is_acting_elevation") or (values or {}).get("isActingSIC"):
        template = templates.get("acting_sic_assigned") or WORKFLOW_MAIL_DEFAULTS["acting_sic_assigned"]
    else:
        template = templates.get("replacement_assigned") or WORKFLOW_MAIL_DEFAULTS["replacement_assigned"]
    rendered_dict = dict(values or {})
    if not rendered_dict.get("dashboard_url"):
        base_url = os.getenv("CREW_FRONTEND_URL", "http://localhost:5173").rstrip("/")
        rendered_dict["dashboard_url"] = f"{base_url}/crew/dashboard"
    rendered_values = _TemplateValues({key: str(value or "") for key, value in rendered_dict.items()})
    try:
        subject = str(template["subjectTemplate"]).format_map(rendered_values)
        body = str(template["bodyTemplate"]).format_map(rendered_values)
        rejection_prompt = rendered_dict.get("rejection_prompt")
        if rejection_prompt and rejection_prompt not in body:
            body = f"{body.rstrip()}\n\n{rejection_prompt}"
    except (KeyError, ValueError):
        return {"status": "failed", "recipientCount": len(_clean_recipients(to_list)), "error": "Mail template is invalid"}
    return send_email(
        to_list,
        subject,
        body,
        sender=settings.get("sender"),
        enabled=bool(settings.get("enabled")) and bool(template.get("enabled")),
    )


def _resolve_previous_duty_mail(rendered_dict: dict, rendered_values: dict) -> tuple[str, str, str]:
    """Resolve the previous duty email subject, body, and timestamp for trailing reply threading."""
    prev_subject = str(rendered_dict.get("previous_subject") or "").strip()
    prev_body = str(rendered_dict.get("previous_body") or "").strip()
    prev_sent_at = str(rendered_dict.get("previous_sent_at") or "").strip()

    if not prev_subject or not prev_body:
        emp_id = str(rendered_dict.get("employee_id") or rendered_dict.get("replacement_employee_id") or "").strip()
        if not emp_id:
            import re as _re
            m = _re.search(r"Employee ID\s+([A-Za-z0-9_-]+)", str(rendered_dict.get("replacement_person") or ""))
            if m:
                emp_id = m.group(1).strip()
        raw_date = str(rendered_dict.get("raw_date") or "").strip()
        if not raw_date:
            date_text = str(rendered_dict.get("date") or "").split(",")[0].strip()
            for fmt in ("%Y-%m-%d", "%d-%b-%Y"):
                try:
                    raw_date = datetime.strptime(date_text, fmt).strftime("%Y-%m-%d")
                    break
                except Exception:
                    continue

        if emp_id and raw_date:
            try:
                notif_doc = duty_notification_collection.find_one(
                    {"employeeId": emp_id, "date": raw_date},
                    sort=[("createdAt", -1)],
                )
                if notif_doc:
                    md = notif_doc.get("mailDelivery") or {}
                    if not prev_subject and md.get("subject"):
                        prev_subject = str(md["subject"]).strip()
                    if not prev_body and md.get("body"):
                        prev_body = str(md["body"]).strip()
                    if not prev_sent_at and (md.get("sentAt") or md.get("attemptedAt") or notif_doc.get("createdAt")):
                        ts = md.get("sentAt") or md.get("attemptedAt") or notif_doc.get("createdAt")
                        prev_sent_at = ts.strftime("%d-%b-%Y %H:%M UTC") if isinstance(ts, datetime) else str(ts)
            except Exception:
                pass

    # Fallback: reconstruct the original assignment email from the template if not stored
    if not prev_subject or not prev_body:
        templates = workflow_mail_templates()
        is_acting = bool(rendered_dict.get("is_acting_sic") or rendered_dict.get("isActingSIC") or rendered_dict.get("is_acting_elevation"))
        orig_tpl = (
            templates.get("acting_sic_assigned") or WORKFLOW_MAIL_DEFAULTS["acting_sic_assigned"]
            if is_acting
            else templates.get("replacement_assigned") or WORKFLOW_MAIL_DEFAULTS["replacement_assigned"]
        )
        if not prev_subject:
            try:
                prev_subject = str(orig_tpl["subjectTemplate"]).format_map(rendered_values)
            except Exception:
                prev_subject = f"Replacement Duty Assigned - {rendered_values.get('shift_name', 'Shift')} - {rendered_values.get('date', '')}"
        if not prev_body:
            try:
                prev_body = str(orig_tpl["bodyTemplate"]).format_map(rendered_values)
            except Exception:
                prev_body = (
                    f"Replacement employee: {rendered_values.get('replacement_person', '')}\n"
                    f"Duty: {rendered_values.get('shift_name', '')}\n"
                    f"Date: {rendered_values.get('date', '')}\n"
                    f"In place of: {rendered_values.get('leave_person', '')}\n"
                    f"Group: {rendered_values.get('group_name', '')}"
                )

    return prev_subject, prev_body, prev_sent_at


def send_replacement_revoked_email(to_list, values):
    settings = replacement_mail_settings()
    template = workflow_mail_templates().get("replacement_revoked") or WORKFLOW_MAIL_DEFAULTS["replacement_revoked"]
    rendered_dict = dict(values or {})
    if not rendered_dict.get("dashboard_url"):
        base_url = os.getenv("CREW_FRONTEND_URL", "http://10.3.230.60:3001").rstrip("/")
        rendered_dict["dashboard_url"] = f"{base_url}/crew/dashboard"
    if not rendered_dict.get("reason"):
        rendered_dict["reason"] = "Duty revoked / roster reallocated by Administrator"
    rendered_values = _TemplateValues({key: str(value or "") for key, value in rendered_dict.items()})
    try:
        base_subject = str(template["subjectTemplate"]).format_map(rendered_values)
        body = str(template["bodyTemplate"]).format_map(rendered_values)
    except (KeyError, ValueError):
        return {"status": "failed", "recipientCount": len(_clean_recipients(to_list)), "error": "Mail template is invalid"}

    # Thread cancellation email as a reply to the previous duty notification with trailing quote
    prev_subject, prev_body, prev_sent_at = _resolve_previous_duty_mail(rendered_dict, rendered_values)
    if prev_subject:
        clean_prev = prev_subject[3:].strip() if prev_subject.lower().startswith("re:") else prev_subject
        subject = f"Re: {clean_prev}"
    else:
        subject = base_subject

    if prev_body:
        sent_line = f"Sent: {prev_sent_at}\n" if prev_sent_at else ""
        trailing = (
            "\n\n"
            "------------------------------------------------------------\n"
            "Previous Duty Assignment (Trailing Record)\n"
            f"From: COMPASS Portal ({settings.get('sender') or 'alerts_erldc'})\n"
            f"{sent_line}"
            f"Subject: {prev_subject}\n\n"
            f"{prev_body}\n"
            "------------------------------------------------------------"
        )
        body = f"{body.rstrip()}{trailing}"

    res = send_email(
        to_list,
        subject,
        body,
        sender=settings.get("sender"),
        enabled=bool(settings.get("enabled")) and bool(template.get("enabled", True)),
    )
    if isinstance(res, dict):
        res["threadedReply"] = True
        res["previousSubject"] = prev_subject
    return res


def send_replacement_swapped_email(to_list, values):
    settings = replacement_mail_settings()
    template = workflow_mail_templates().get("replacement_swapped") or WORKFLOW_MAIL_DEFAULTS["replacement_swapped"]
    rendered_dict = dict(values or {})
    if not rendered_dict.get("dashboard_url"):
        base_url = os.getenv("CREW_FRONTEND_URL", "http://10.3.230.60:3001").rstrip("/")
        rendered_dict["dashboard_url"] = f"{base_url}/crew/dashboard"
    if not rendered_dict.get("reason"):
        rendered_dict["reason"] = "Operational duty swap between replacement employees"
    rendered_values = _TemplateValues({key: str(value or "") for key, value in rendered_dict.items()})
    try:
        subject = str(template["subjectTemplate"]).format_map(rendered_values)
        body = str(template["bodyTemplate"]).format_map(rendered_values)
    except (KeyError, ValueError):
        return {"status": "failed", "recipientCount": len(_clean_recipients(to_list)), "error": "Mail template is invalid"}
    return send_email(
        to_list,
        subject,
        body,
        sender=settings.get("sender"),
        enabled=bool(settings.get("enabled")) and bool(template.get("enabled", True)),
    )


def _split_csv_emails(raw):
    if not raw:
        return []
    if isinstance(raw, (list, tuple, set)):
        return [str(x or "").strip() for x in raw if str(x or "").strip()]
    return [part.strip() for part in str(raw).replace(";", ",").split(",") if part.strip()]


def send_workflow_email(template_key, to_list, values, *, force_email=False):
    settings = replacement_mail_settings()
    template = workflow_mail_templates().get(template_key)
    if not template:
        return {"status": "skipped", "recipientCount": 0, "error": "Unknown workflow mail template"}
    merged_to = _clean_recipients(list(to_list or []) + _split_csv_emails(template.get("recipients")))
    cc_list = _clean_recipients(_split_csv_emails(template.get("ccRecipients")))
    rendered = _TemplateValues({key: str(value or "") for key, value in (values or {}).items()})
    try:
        subject = str(template["subjectTemplate"]).format_map(rendered)
        body = str(template["bodyTemplate"]).format_map(rendered)
    except (KeyError, ValueError):
        return {"status": "failed", "recipientCount": len(merged_to), "error": "Mail template is invalid"}
    is_enabled = True if force_email else (bool(settings.get("enabled")) and bool(template.get("enabled")))
    return send_email(
        merged_to, subject, body, sender=settings.get("sender"),
        enabled=is_enabled, cc_list=cc_list or None,
    )


def send_teams(message):
    webhook_url = os.getenv("CREW_TEAMS_WEBHOOK_URL", "").strip()
    if not webhook_url:
        return
    try:
        requests.post(webhook_url, json={"text": message}, timeout=10)
    except requests.RequestException:
        pass


def send_app_notification(employee_ids, title, message, ref_id=None, action=None, type="GENERAL"):
    now = datetime.utcnow()
    docs = [
        {
            "employeeId": emp_id,
            "title": title,
            "message": message,
            "refId": ref_id,
            "action": action,
            "type": type,
            "status": "Unread",
            "createdAt": now,
        }
        for emp_id in (employee_ids or [])
        if emp_id
    ]
    if docs:
        duty_notification_collection.insert_many(docs)


def notify_all(
    email_list=None,
    employee_ids=None,
    subject=None,
    message=None,
    ref_id=None,
    action=None,
    type="GENERAL",
    template_key=None,
    template_values=None,
    force_email=False,
):
    mail_result = {"status": "skipped", "recipientCount": 0, "error": "No email recipients supplied"}
    if email_list or (template_key and _split_csv_emails((workflow_mail_templates().get(template_key) or {}).get("recipients"))):
        try:
            if template_key:
                mail_result = send_workflow_email(
                    template_key, email_list or [], template_values or {}, force_email=force_email
                )
            else:
                settings = replacement_mail_settings()
                mail_result = send_email(
                    email_list, subject, message, sender=settings.get("sender"),
                    enabled=True if force_email else bool(settings.get("enabled")),
                )
            if mail_result.get("status") != "sent":
                logger.warning(
                    "Workflow mail not sent (key=%s, type=%s, status=%s, recipients=%s, error=%s)",
                    template_key, type, mail_result.get("status"),
                    mail_result.get("recipientCount"), mail_result.get("error"),
                )
        except Exception as exc:
            # Notifications run after the business record is committed. A
            # delivery failure must not make the API report that operation as
            # failed and tempt the user to submit the same record again.
            logger.exception("Mail notification failed for %s", template_key or type)
            mail_result = {
                "status": "failed",
                "recipientCount": len(_clean_recipients(email_list)),
                "error": str(exc)[:180],
            }
    if employee_ids:
        try:
            send_app_notification(
                employee_ids,
                subject,
                message,
                ref_id=ref_id,
                action=action,
                type=type,
            )
        except Exception:
            logger.exception("Portal notification failed for %s", type)
    try:
        send_teams(f"{subject}\n\n{message}")
    except Exception:
        logger.exception("Teams notification failed for %s", type)
    return mail_result


def _prewarm_graph_token() -> None:
    try:
        if not graph_credentials_configured():
            return
        tid = _runtime_env_value("CREW_GRAPH_TENANT_ID")
        cid = _runtime_env_value("CREW_GRAPH_CLIENT_ID")
        sec = _runtime_env_value("CREW_GRAPH_CLIENT_SECRET")
        if tid and cid and sec:
            _get_graph_access_token(tid, cid, sec)
    except Exception:
        pass


threading.Thread(target=_prewarm_graph_token, daemon=True, name="graph-token-prewarm").start()
