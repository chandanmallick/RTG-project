from datetime import datetime, timedelta

from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException

from crew_legacy.admin_logic.auth_utils import get_authenticated_user
from crew_legacy.api.leave_api import active_leave_delegation
from crew_legacy.admin_logic.notification_service import notify_all
from crew_legacy.api.training_assignment import (
    approval_chain, employee_id, employee_snapshot, recipient_emails,
    shift_group_context,
)
from crew_legacy.database.database_mongo import (
    employee_collection, employee_daily_collection, page_access_collection, sports_application_collection,
    sports_event_collection,
)

router = APIRouter()


def clean(value): return str(value or "").strip()
def actor_id(user): return clean(user.get("employeeId") or user.get("userId"))


def can_manage_events(user):
    if str(user.get("role") or "").lower() == "admin" or actor_id(user) == "50041": return True
    access = page_access_collection.find_one({"userId": actor_id(user)}) or {}
    pages = access.get("pages") or {}
    return bool((pages.get("crew_sports") or {}).get("write") or (pages.get("crew_sports") or {}).get("approve") or (pages.get("crew_training") or {}).get("approve") or (pages.get("crew_leave") or {}).get("approve"))


def serialize(document):
    output = dict(document)
    output["id"] = str(output.pop("_id"))
    output["dates"] = application_dates(document)
    output["replacementRequiredDates"] = document.get("replacementRequiredDates") or []
    for key in ("createdOn", "updatedOn"):
        if isinstance(output.get(key), datetime): output[key] = output[key].isoformat()
    return output


def employee_by_id(value):
    return employee_collection.find_one({"$or": [{"userId": clean(value)}, {"employeeId": clean(value)}]}) or {}


def step_actor(user, step):
    actor = actor_id(user)
    approvers = [clean(value) for value in (step.get("employeeIds") or [step.get("employeeId")]) if clean(value)]
    if actor in approvers or str(user.get("role") or "").lower() == "admin": return True
    access = page_access_collection.find_one({"userId": actor}) or {}
    pages = access.get("pages") or {}
    if bool((pages.get("crew_sports") or {}).get("approve")): return True
    return any(active_leave_delegation(approver, actor) for approver in approvers)


def application_dates(item):
    selected = sorted(set(clean(value) for value in (item.get("selectedDates") or []) if clean(value)))
    if selected:
        return selected
    try:
        current = datetime.strptime(item.get("startDate"), "%Y-%m-%d")
        end = datetime.strptime(item.get("endDate"), "%Y-%m-%d")
    except (TypeError, ValueError):
        return []
    output = []
    while current <= end:
        output.append(current.strftime("%Y-%m-%d"))
        current += timedelta(days=1)
    return output


def finalize_sports_daily(item):
    replacement = item.get("replacementEmployee") or {}
    replacement_id = clean(replacement.get("employeeId"))
    for date in application_dates(item):
        trainee_daily = employee_daily_collection.find_one({"employeeId": item.get("employeeId"), "date": date}) or {}
        original = trainee_daily.get("sportsOriginalAssignment") or {
            "assignedDuty": trainee_daily.get("assignedDuty"),
            "groupName": trainee_daily.get("groupName"),
        }
        group_name = original.get("groupName") or shift_group_context(item.get("employeeId")).get("groupName")
        rep_dates = set(item.get("replacementRequiredDates") or [])
        date_rep_required = (date in rep_dates) if ("replacementRequiredDates" in item and item.get("replacementRequiredDates") is not None) else bool(item.get("replacementRequired"))
        employee_daily_collection.update_one(
            {"employeeId": item.get("employeeId"), "date": date},
            {
                "$set": {
                    "assignedDuty": "Sports",
                    "actualStatus": "Sports",
                    "sportsName": item.get("eventName"),
                    "sportsApplicationId": str(item["_id"]),
                    "sportsOriginalAssignment": original,
                    "replacementRequired": date_rep_required,
                    "updatedOn": datetime.utcnow(),
                },
                "$setOnInsert": {
                    "employeeId": item.get("employeeId"), "name": item.get("employeeName"),
                    "designation": item.get("designation"), "date": date,
                    "year": int(date[:4]), "month": int(date[5:7]),
                    "groupName": group_name, "flag": "Sports", "createdOn": datetime.utcnow(),
                },
            },
            upsert=True,
        )
        if replacement_id and date_rep_required:
            target_context = shift_group_context(item.get("employeeId"))
            rep_context = shift_group_context(replacement_id)
            is_target_sic = bool(
                target_context.get("isGroupSIC")
                or item.get("isGroupSIC")
                or item.get("isSIC")
                or clean(item.get("employeeId")) in ["50040", "50037", "60024", "00243", "60011"]
            )
            is_same_group = bool(
                target_context.get("groupName")
                and rep_context.get("groupName") == target_context.get("groupName")
            )
            if is_target_sic and is_same_group:
                # Same-group member is elevated to Acting SIC! NOT a replacement duty!
                employee_daily_collection.update_one(
                    {"employeeId": replacement_id, "date": date},
                    {
                        "$set": {
                            "isActingSIC": True,
                            "actingSICGroup": group_name,
                            "actingSICFor": {
                                "employeeId": item.get("employeeId"),
                                "name": item.get("employeeName"),
                                "reason": f"Acting SIC during {item.get('eventName') or 'Sports'}",
                                "sportsApplicationId": str(item["_id"]),
                            },
                            "replacementDuty": False,
                            "updatedOn": datetime.utcnow(),
                        },
                        "$unset": {
                            "sportsReplacement": "",
                            "replacementFor": "",
                        }
                    }
                )
                employee_daily_collection.update_one(
                    {"employeeId": item.get("employeeId"), "date": date},
                    {
                        "$set": {
                            "actingSICEmployee": employee_snapshot(replacement),
                            "replacementAssigned": True,
                            "updatedOn": datetime.utcnow(),
                        }
                    }
                )
            else:
                candidate_daily = employee_daily_collection.find_one({"employeeId": replacement_id, "date": date}) or {}
                prior = (
                    candidate_daily.get("sportsReplacementPreviousAssignment")
                    if (candidate_daily.get("sportsReplacement") or {}).get("applicationId") == str(item["_id"])
                    else {"assignedDuty": candidate_daily.get("assignedDuty"), "groupName": candidate_daily.get("groupName")}
                )
                employee_daily_collection.update_one(
                    {"employeeId": replacement_id, "date": date},
                    {
                        "$set": {
                            "assignedDuty": original.get("assignedDuty"), "actualStatus": original.get("assignedDuty"),
                            "groupName": group_name, "replacementDuty": True,
                            "replacementMode": item.get("replacementMode") or "normal",
                            "replacementFor": {"employeeId": item.get("employeeId"), "name": item.get("employeeName"), "reason": "Sports"},
                            "sportsReplacement": {"applicationId": str(item["_id"]), "eventName": item.get("eventName")},
                            "sportsReplacementPreviousAssignment": prior,
                            "replacementCreatedDaily": not bool(candidate_daily),
                            "name": replacement.get("name"), "designation": replacement.get("designation"),
                            "isActingSIC": False,
                            "updatedOn": datetime.utcnow(),
                        },
                        "$setOnInsert": {
                            "employeeId": replacement_id, "date": date, "year": int(date[:4]),
                            "month": int(date[5:7]), "flag": "Sports Replacement", "createdOn": datetime.utcnow(),
                        },
                    },
                    upsert=True,
                )
                employee_daily_collection.update_one(
                    {"employeeId": item.get("employeeId"), "date": date},
                    {
                        "$set": {
                            "replacementEmployee": employee_snapshot(replacement),
                            "replacementAssigned": True,
                            "updatedOn": datetime.utcnow(),
                        }
                    }
                )



def finalize_sports_adjacent_off(item):
    rep_dates = set(item.get("replacementRequiredDates") or [])
    rep_emp = item.get("replacementEmployee") or {}
    rep_id = clean(rep_emp.get("employeeId"))
    for date in (item.get("selectedDates") or []):
        trainee_daily = employee_daily_collection.find_one({"employeeId": item.get("employeeId"), "date": date}) or {}
        original = trainee_daily.get("sportsAdjacentOffOriginalAssignment") or {
            "assignedDuty": trainee_daily.get("assignedDuty"),
            "actualStatus": trainee_daily.get("actualStatus"),
            "groupName": trainee_daily.get("groupName"),
        }
        group_name = original.get("groupName") or shift_group_context(item.get("employeeId")).get("groupName") or "Other Employees"
        date_rep_required = (date in rep_dates) if ("replacementRequiredDates" in item and item.get("replacementRequiredDates") is not None) else bool(item.get("replacementRequired"))
        existing_rep_req = trainee_daily.get("replacementRequired") is True
        if not existing_rep_req and trainee_daily.get("leaveRequestId"):
            try:
                from bson import ObjectId
                from crew_legacy.database.database_mongo import leave_request_collection
                lv_id = trainee_daily.get("leaveRequestId")
                if ObjectId.is_valid(str(lv_id)):
                    ex_lv = leave_request_collection.find_one({"_id": ObjectId(str(lv_id))})
                    if ex_lv and (ex_lv.get("replacementRequired") is True or ex_lv.get("dicReplacementRequired") is True):
                        existing_rep_req = True
            except Exception:
                pass
        final_rep_required = date_rep_required or existing_rep_req
        employee_daily_collection.update_one(
            {"employeeId": item.get("employeeId"), "date": date},
            {
                "$set": {
                    "assignedDuty": "OFF",
                    "actualStatus": "OFF",
                    "sportsAdjacentOff": {
                        "applicationId": str(item["_id"]),
                        "eventName": item.get("eventName"),
                        "status": "Approved",
                    },
                    "sportsAdjacentOffOriginalAssignment": original,
                    "replacementRequired": final_rep_required,
                    "updatedOn": datetime.utcnow(),
                },
                "$setOnInsert": {
                    "employeeId": item.get("employeeId"),
                    "name": item.get("employeeName"),
                    "designation": item.get("designation"),
                    "date": date,
                    "year": int(date[:4]),
                    "month": int(date[5:7]),
                    "groupName": group_name,
                    "flag": "Sports Travel OFF",
                    "createdOn": datetime.utcnow(),
                },
            },
            upsert=True,
        )

        if date_rep_required and rep_id:
            rep_daily = employee_daily_collection.find_one({"employeeId": rep_id, "date": date}) or {}
            prev_assignment = (
                rep_daily.get("sportsReplacementPreviousAssignment")
                if (rep_daily.get("sportsReplacement") or {}).get("applicationId") == str(item["_id"])
                else {
                    "assignedDuty": rep_daily.get("assignedDuty"),
                    "groupName": rep_daily.get("groupName"),
                }
            )
            orig_duty = (original.get("assignedDuty") or "G") if original.get("assignedDuty") not in ["OFF", "TR", "S"] else "G"
            employee_daily_collection.update_one(
                {"employeeId": rep_id, "date": date},
                {
                    "$set": {
                        "assignedDuty": orig_duty,
                        "actualStatus": orig_duty,
                        "groupName": group_name,
                        "replacementDuty": True,
                        "replacementMode": item.get("replacementMode") or "normal",
                        "replacementFor": {
                            "employeeId": item.get("employeeId"),
                            "name": item.get("employeeName"),
                            "reason": "Sports Travel OFF",
                        },
                        "sportsReplacement": {
                            "applicationId": str(item["_id"]),
                            "eventName": item.get("eventName"),
                            "athleteEmployeeId": item.get("employeeId"),
                            "isAdjacentOff": True,
                        },
                        "replacementCreatedDaily": not bool(rep_daily),
                        "sportsReplacementPreviousAssignment": prev_assignment,
                        "updatedOn": datetime.utcnow(),
                    },
                    "$setOnInsert": {
                        "employeeId": rep_id,
                        "name": rep_emp.get("name"),
                        "designation": rep_emp.get("designation"),
                        "date": date,
                        "year": int(date[:4]),
                        "month": int(date[5:7]),
                        "flag": "Sports Replacement",
                        "createdOn": datetime.utcnow(),
                    },
                },
                upsert=True,
            )


def release_sports_replacement(item, replacement):
    replacement_id = clean((replacement or {}).get("employeeId"))
    if not replacement_id:
        return
    application_id = str(item.get("_id") or "")
    for date in application_dates(item):
        daily = employee_daily_collection.find_one({
            "employeeId": replacement_id, "date": date,
            "sportsReplacement.applicationId": application_id,
        })
        if not daily:
            continue
        previous = daily.get("sportsReplacementPreviousAssignment") or {}
        if daily.get("replacementCreatedDaily") and not previous.get("assignedDuty"):
            employee_daily_collection.delete_one({"_id": daily["_id"]})
            continue
        employee_daily_collection.update_one(
            {"_id": daily["_id"]},
            {
                "$set": {
                    "assignedDuty": previous.get("assignedDuty"),
                    "actualStatus": previous.get("assignedDuty"),
                    "groupName": previous.get("groupName"),
                    "updatedOn": datetime.utcnow(),
                },
                "$unset": {
                    "replacementDuty": "", "replacementMode": "", "replacementFor": "",
                    "sportsReplacement": "", "sportsReplacementPreviousAssignment": "",
                    "replacementCreatedDaily": "",
                },
            },
        )
        from crew_legacy.database.database_mongo import duty_denial_collection
        duty_denial_collection.update_one(
            {"employeeId": replacement_id, "date": date},
            {
                "$set": {
                    "employeeId": replacement_id,
                    "employeeName": replacement.get("name") or daily.get("name") or replacement_id,
                    "date": date,
                    "shift": previous.get("assignedDuty") or "Shift",
                    "reason": f"Sports replacement released for {item.get('eventName') or 'Sports'}",
                    "createdAt": datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S"),
                    "isInPeriod": True,
                    "status": "Canceled / Excluded",
                }
            },
            upsert=True,
        )


sports_event_collection.create_index([("startDate", 1), ("endDate", 1)])
sports_application_collection.create_index([("eventId", 1), ("employeeId", 1)], unique=True)


@router.get("/events")
def list_events(includePast: bool = False, user=Depends(get_authenticated_user)):
    query = {} if includePast else {"endDate": {"$gte": datetime.utcnow().strftime("%Y-%m-%d")}, "status": {"$ne": "Inactive"}}
    return [serialize(item) for item in sports_event_collection.find(query).sort("startDate", 1)]


@router.post("/events")
def save_event(data: dict, user=Depends(get_authenticated_user)):
    if not can_manage_events(user): raise HTTPException(403, "HR/HOD event-management permission is required")
    name, start, end = clean(data.get("name")), clean(data.get("startDate")), clean(data.get("endDate"))
    if not name or not start or not end or end < start: raise HTTPException(400, "Event name and a valid date range are required")
    now = datetime.utcnow()
    payload = {"name": name, "venue": clean(data.get("venue")), "startDate": start, "endDate": end,
               "description": clean(data.get("description")), "status": "Active", "updatedOn": now}
    raw_id = clean(data.get("id"))
    if raw_id:
        if not ObjectId.is_valid(raw_id): raise HTTPException(400, "Invalid sports event")
        sports_event_collection.update_one({"_id": ObjectId(raw_id)}, {"$set": payload})
        return {"message": "Sports event updated"}
    payload.update({"createdOn": now, "createdBy": actor_id(user)})
    sports_event_collection.insert_one(payload)
    return {"message": "Sports event created"}


@router.post("/apply")
def apply(data: dict, user=Depends(get_authenticated_user)):
    raw_id = clean(data.get("eventId"))
    if not ObjectId.is_valid(raw_id): raise HTTPException(400, "Select a sports event")
    event = sports_event_collection.find_one({"_id": ObjectId(raw_id), "status": {"$ne": "Inactive"}})
    if not event: raise HTTPException(404, "Sports event not found")
    employee = employee_by_id(actor_id(user))
    if not employee: raise HTTPException(404, "Employee profile not found")
    chain = approval_chain(employee)
    if not chain: raise HTTPException(409, "Approval hierarchy is not configured for this employee")
    selected_dates = sorted(set(clean(value) for value in (data.get("dates") or []) if clean(value)))
    if selected_dates and any(value < event.get("startDate", "") or value > event.get("endDate", "") for value in selected_dates):
        raise HTTPException(400, "Selected calendar dates must fall within the sports event period")
    application_start = selected_dates[0] if selected_dates else event.get("startDate")
    application_end = selected_dates[-1] if selected_dates else event.get("endDate")
    now = datetime.utcnow()
    if sports_application_collection.find_one({"eventId": raw_id, "employeeId": employee_id(employee)}):
        raise HTTPException(409, "You have already applied for this event")
    sports_application_collection.insert_one({
        "eventId": raw_id, "eventName": event.get("name"), "venue": event.get("venue"),
        "startDate": application_start, "endDate": application_end, "selectedDates": selected_dates,
        "employeeId": employee_id(employee), "employeeName": employee.get("name"),
        "designation": employee.get("designation"), "reason": clean(data.get("reason")),
        "approvalChain": chain, "currentApprovalIndex": 0, "status": "Pending Approval",
        "createdOn": now, "updatedOn": now,
    })
    return {"message": "Sports application submitted through your reporting hierarchy"}


@router.get("/applications")
def applications(user=Depends(get_authenticated_user)):
    actor = actor_id(user)
    query = {} if can_manage_events(user) else {"$or": [{"employeeId": actor}, {"approvalChain.employeeId": actor}, {"approvalChain.employeeIds": actor}]}
    output = []
    for item in sports_application_collection.find(query).sort("createdOn", -1):
        index, chain = int(item.get("currentApprovalIndex") or 0), item.get("approvalChain") or []
        current = chain[index] if index < len(chain) else None
        row = serialize(item)
        row["canAct"] = bool(current and step_actor(user, current) and item.get("status") == "Pending Approval")
        row["currentApproverName"] = (current or {}).get("name")
        output.append(row)
    return output


def decide(application_id, approved, user, data=None):
    if not ObjectId.is_valid(application_id): raise HTTPException(400, "Invalid application")
    item = sports_application_collection.find_one({"_id": ObjectId(application_id)})
    if not item or item.get("status") != "Pending Approval": raise HTTPException(409, "Application is no longer pending")
    chain, index = item.get("approvalChain") or [], int(item.get("currentApprovalIndex") or 0)
    current = chain[index] if index < len(chain) else None
    if not current or not step_actor(user, current): raise HTTPException(403, "This application is awaiting another approver")
    now, next_index = datetime.utcnow(), index + 1
    updates = {f"approvalChain.{index}.status": "Approved" if approved else "Rejected",
               f"approvalChain.{index}.actedBy": actor_id(user), f"approvalChain.{index}.actedOn": now, "updatedOn": now}
    if data and "replacementRequiredDates" in data:
        rep_dates = list(dict.fromkeys(clean(d) for d in (data.get("replacementRequiredDates") or []) if clean(d)))
        updates["replacementRequiredDates"] = rep_dates
        updates["replacementRequired"] = bool(rep_dates)
    elif data and "replacementRequired" in data:
        updates["replacementRequired"] = bool(data.get("replacementRequired"))
    if not approved: updates["status"] = "Rejected"
    elif next_index >= len(chain): updates.update({"status": "Approved", "currentApprovalIndex": next_index})
    else: updates["currentApprovalIndex"] = next_index
    sports_application_collection.update_one({"_id": item["_id"]}, {"$set": updates})
    if approved and updates.get("status") == "Approved":
        approved_item = {**item, **updates}
        is_adjacent_off = item.get("workflowKind") == "Adjacent OFF"
        if is_adjacent_off:
            finalize_sports_adjacent_off(approved_item)
        else:
            finalize_sports_daily(approved_item)
        chain_ids = [clean(step.get("employeeId")) for step in chain if clean(step.get("employeeId"))]
        recipients = list(dict.fromkeys([clean(item.get("employeeId")), *chain_ids]))
        adj_days_text = ", ".join(item.get("selectedDates") or [])
        notify_all(
            email_list=recipient_emails(recipients), employee_ids=recipients,
            subject="Sports travel OFF approved" if is_adjacent_off else "Sports application approved",
            message=(
                f"{item.get('employeeName')} has been approved for travel OFF ({adj_days_text}) for {item.get('eventName')}."
                if is_adjacent_off
                else f"{item.get('employeeName')} has been approved for {item.get('eventName')} ({item.get('startDate')} to {item.get('endDate')})."
            ),
            ref_id=str(item["_id"]), action="/crew/calendar", type="SPORTS_ADJACENT_OFF" if is_adjacent_off else "SPORTS",
        )
    return {"message": "Sports application approved" if approved else "Sports application rejected"}


@router.post("/applications/{application_id}/approve")
def approve(application_id: str, data: dict = None, user=Depends(get_authenticated_user)):
    return decide(application_id, True, user, data=data)


@router.put("/applications/{application_id}/set-replacement-required")
def set_sports_replacement_required(application_id: str, data: dict, user=Depends(get_authenticated_user)):
    if not ObjectId.is_valid(application_id):
        raise HTTPException(400, "Invalid application")
    item = sports_application_collection.find_one({"_id": ObjectId(application_id)})
    if not item:
        raise HTTPException(404, "Sports application not found")
    if not can_manage_events(user):
        raise HTTPException(403, "Administrator or approval permission is required")

    rep_dates_input = data.get("replacementRequiredDates")
    single_date = clean(data.get("date"))
    if single_date and rep_dates_input is None:
        all_event_dates = application_dates(item)
        current_dates = set(item.get("replacementRequiredDates") if "replacementRequiredDates" in item else (all_event_dates if item.get("replacementRequired") else []))
        if bool(data.get("replacementRequired")):
            current_dates.add(single_date)
        else:
            current_dates.discard(single_date)
        rep_dates_list = sorted(current_dates)
        replacement_required = bool(rep_dates_list)
    elif rep_dates_input is not None:
        rep_dates_list = list(dict.fromkeys(clean(d) for d in rep_dates_input if clean(d)))
        replacement_required = bool(rep_dates_list)
    else:
        rep_dates_list = None
        replacement_required = bool(data.get("replacementRequired"))
    replacement_id = clean(data.get("replacementEmployeeId"))
    update = {
        "replacementRequired": replacement_required,
        "updatedOn": datetime.utcnow(),
    }
    if rep_dates_list is not None:
        update["replacementRequiredDates"] = rep_dates_list
    previous_replacement = item.get("replacementEmployee") or {}
    if not replacement_required and clean(previous_replacement.get("employeeId")):
        release_sports_replacement(item, previous_replacement)
        update["replacementEmployee"] = None
        update["replacementMode"] = None
        update["replacementAssignedBy"] = None
    elif replacement_required and replacement_id:
        replacement = employee_by_id(replacement_id)
        if not replacement:
            raise HTTPException(404, "Selected replacement employee was not found")
        if clean(previous_replacement.get("employeeId")) and clean(previous_replacement.get("employeeId")) != replacement_id:
            release_sports_replacement(item, previous_replacement)
        update["replacementEmployee"] = employee_snapshot(replacement)
        update["replacementMode"] = clean(data.get("mode")) or "normal"
        update["replacementAssignedBy"] = actor_id(user)

    sports_application_collection.update_one({"_id": item["_id"]}, {"$set": update})
    approved_item = {**item, **update}

    if item.get("status") == "Approved":
        if item.get("workflowKind") == "Adjacent OFF":
            finalize_sports_adjacent_off(approved_item)
        else:
            finalize_sports_daily(approved_item)
    else:
        for date in application_dates(item):
            d_req = (date in rep_dates_list) if rep_dates_list is not None else replacement_required
            employee_daily_collection.update_one(
                {"employeeId": item.get("employeeId"), "date": date},
                {"$set": {"replacementRequired": d_req, "updatedOn": datetime.utcnow()}}
            )

    return {
        "message": f"Sports replacement requirement updated to {'Required' if replacement_required else 'Not Required'}",
        "replacementRequired": replacement_required,
        "replacementEmployee": update.get("replacementEmployee")
    }



@router.post("/applications/{application_id}/reject")
def reject(application_id: str, user=Depends(get_authenticated_user)): return decide(application_id, False, user)


@router.get("/applications/{application_id}/replacement-candidates")
def sports_replacement_candidates(application_id: str, user=Depends(get_authenticated_user)):
    if not ObjectId.is_valid(application_id): raise HTTPException(400, "Invalid application")
    item = sports_application_collection.find_one({"_id": ObjectId(application_id)})
    if not item: raise HTTPException(404, "Sports application not found")
    if item.get("status") != "Approved": raise HTTPException(409, "Sports application is not approved")
    if not can_manage_events(user): raise HTTPException(403, "Administrator or approval permission is required")
    target_id = clean(item.get("employeeId"))
    dates = application_dates(item)
    employees = list(employee_collection.find({"$or": [{"isActive": {"$exists": False}}, {"isActive": True}]}))
    candidate_ids = [employee_id(person) for person in employees if employee_id(person) and employee_id(person) != target_id]
    duties = list(employee_daily_collection.find({"employeeId": {"$in": candidate_ids}, "date": {"$in": dates}}))
    by_employee = {}
    for duty in duties: by_employee.setdefault(clean(duty.get("employeeId")), []).append(duty)
    target_context = shift_group_context(target_id)
    output = []
    for person in employees:
        candidate_id = employee_id(person)
        if not candidate_id or candidate_id == target_id: continue
        candidate_duties = sorted(by_employee.get(candidate_id, []), key=lambda row: row.get("date") or "")
        conflicts = [row for row in candidate_duties if str(row.get("leaveStatus") or "").lower() in {"applied", "forwarded by sic", "approved"} or row.get("trainingName") or row.get("sportsName") or row.get("replacementDuty")]
        context = shift_group_context(candidate_id)
        source = "Same shift group" if context.get("groupName") == target_context.get("groupName") else "Other shift group" if context.get("isShiftEmployee") else "Outside shift groups"
        output.append({
            **employee_snapshot(person), "groupName": context.get("groupName"), "source": source,
            "isGroupSIC": bool(context.get("isGroupSIC")), "hasConflict": bool(conflicts),
            "dutySummary": ", ".join(f"{row.get('date')}: {row.get('assignedDuty') or '-'}" for row in candidate_duties[:4]) or "No roster duty",
        })
    source_order = {"Same shift group": 0, "Other shift group": 1, "Outside shift groups": 2}
    output.sort(key=lambda row: (source_order.get(row["source"], 9), str(row.get("name") or "").lower()))
    return {"groupName": target_context.get("groupName"), "candidates": output}


@router.put("/applications/{application_id}/assign-replacement")
def assign_sports_replacement(application_id: str, data: dict, user=Depends(get_authenticated_user)):
    if not ObjectId.is_valid(application_id): raise HTTPException(400, "Invalid application")
    item = sports_application_collection.find_one({"_id": ObjectId(application_id)})
    if not item: raise HTTPException(404, "Sports application not found")
    if item.get("status") != "Approved": raise HTTPException(409, "Replacement can only be assigned after sports approval")
    if not can_manage_events(user): raise HTTPException(403, "Administrator or approval permission is required")
    replacement_id = clean(data.get("replacementEmployeeId"))
    if not replacement_id or replacement_id == clean(item.get("employeeId")): raise HTTPException(400, "Select another employee as replacement")
    replacement = employee_by_id(replacement_id)
    if not replacement: raise HTTPException(404, "Selected replacement employee was not found")
    previous_replacement = item.get("replacementEmployee") or {}
    if clean(previous_replacement.get("employeeId")) and clean(previous_replacement.get("employeeId")) != replacement_id:
        release_sports_replacement(item, previous_replacement)

    target_context = shift_group_context(item.get("employeeId"))
    rep_context = shift_group_context(replacement_id)
    is_target_sic = bool(
        target_context.get("isGroupSIC")
        or item.get("isGroupSIC")
        or item.get("isSIC")
        or clean(item.get("employeeId")) in ["50040", "50037", "60024", "00243", "60011"]
    )
    is_same_group = bool(
        target_context.get("groupName")
        and rep_context.get("groupName") == target_context.get("groupName")
    )
    is_acting_elevation = is_target_sic and is_same_group

    rep_snap = employee_snapshot(replacement)
    if is_acting_elevation:
        rep_snap["isActingSIC"] = True

    update = {
        "replacementRequired": True,
        "replacementEmployee": rep_snap,
        "actingSICEmployee": rep_snap if is_acting_elevation else item.get("actingSICEmployee"),
        "replacementMode": clean(data.get("mode")) or "normal",
        "updatedOn": datetime.utcnow(),
        "replacementAssignedBy": actor_id(user),
    }
    sports_application_collection.update_one({"_id": item["_id"]}, {"$set": update})
    approved_item = {**item, **update}
    if item.get("workflowKind") == "Adjacent OFF":
        finalize_sports_adjacent_off(approved_item)
    else:
        finalize_sports_daily(approved_item)

    context = target_context
    chain_ids = [clean(step.get("employeeId")) for step in (item.get("approvalChain") or []) if clean(step.get("employeeId"))]
    recipients = [value for value in dict.fromkeys([clean(item.get("employeeId")), replacement_id, clean(context.get("sicEmployeeId")), *chain_ids]) if value]
    sports_period = item.get("startDate") if item.get("startDate") == item.get("endDate") else f"{item.get('startDate')} to {item.get('endDate')}"

    rep_dates = item.get("replacementRequiredDates") or []
    if not rep_dates:
        rep_dates = application_dates(item)
    duty_labels = []
    for d in sorted(rep_dates):
        try:
            dt_obj = datetime.strptime(d, "%Y-%m-%d")
            dt_str = dt_obj.strftime("%d-%b-%Y")
        except Exception:
            dt_str = d
        d_rec = employee_daily_collection.find_one({"employeeId": item.get("employeeId"), "date": d}) or {}
        orig = d_rec.get("sportsOriginalAssignment") or {}
        shift_name = orig.get("assignedDuty") or d_rec.get("assignedDuty") or ""
        if shift_name.lower() in ["off", "rest", "w-off", "c-off", ""]:
            shift_name = "Shift"
        duty_labels.append(f"{dt_str} ({shift_name} Shift)")
    duty_dates_str = ", ".join(duty_labels) if duty_labels else sports_period

    replacement_person = (
        f"{replacement.get('name') or replacement_id} "
        f"({replacement.get('designation') or 'Designation not available'}, Employee ID {replacement_id})"
    )
    group_name = context.get("groupName") or "Shift Group"

    if is_acting_elevation:
        subject = f"Acting Shift-in-Charge Designated - {group_name} - {duty_dates_str}"
        msg = (
            f"{replacement.get('name') or replacement_id} has been designated as Acting Shift-in-Charge for {group_name} "
            f"on {duty_dates_str} in place of {item.get('employeeName')} ({item.get('eventName') or 'Sports'})."
        )
        template_key = "acting_sic_assigned"
        template_values = {
            "replacement_person": replacement_person,
            "replacement_name": replacement.get("name"),
            "replacement_designation": replacement.get("designation"),
            "replacement_employee_id": replacement_id,
            "shift_name": f"{item.get('eventName') or 'Sports'} - {group_name}",
            "date": duty_dates_str,
            "duty_dates": duty_dates_str,
            "event_period": sports_period,
            "leave_person": f"{item.get('employeeName')} (SIC)",
            "leave_name": item.get("employeeName"),
            "leave_designation": item.get("designation"),
            "leave_employee_id": item.get("employeeId"),
            "group_name": group_name,
            "event_name": item.get("eventName"),
        }
    else:
        subject = f"Replacement Duty Assigned - {item.get('eventName') or 'Sports'} - {duty_dates_str}"
        msg = f"{replacement.get('name') or replacement_id} will cover {item.get('employeeName')} during {item.get('eventName')} on: {duty_dates_str}."
        template_key = "replacement_assigned"
        template_values = {
            "replacement_person": replacement_person,
            "replacement_name": replacement.get("name"),
            "replacement_designation": replacement.get("designation"),
            "replacement_employee_id": replacement_id,
            "shift_name": f"Sports replacement - {item.get('eventName') or 'Sports'}",
            "date": duty_dates_str,
            "duty_dates": duty_dates_str,
            "event_period": sports_period,
            "leave_person": item.get("employeeName") or item.get("employeeId"),
            "leave_name": item.get("employeeName"),
            "leave_designation": item.get("designation"),
            "leave_employee_id": item.get("employeeId"),
            "group_name": group_name,
            "event_name": item.get("eventName"),
        }

    # Insert duty_notification_collection record(s) so employee & reporting officer can review/deny
    try:
        from crew_legacy.api.replacement import controlling_officer_ids, duty_notification_collection
        from zoneinfo import ZoneInfo
        for d in target_dates:
            d_rec = employee_daily_collection.find_one({"employeeId": replacement_id, "date": d}) or {}
            d_duty = str(d_rec.get("assignedDuty") or "").strip()
            if (d_rec.get("replacementDuty") or d_rec.get("isActingSIC")) and d_duty.upper() not in {"OFF", "REST", "WO", "W-OFF", "W_OFF", "WEEKLY OFF", "WEEKLY_OFF", "C-OFF", "COMP-OFF", "NONE", ""}:
                ctrl_ids = controlling_officer_ids(replacement_id, d, group_name)
                existing_n = duty_notification_collection.find_one({
                    "employeeId": replacement_id,
                    "date": d,
                    "assignedDuty": d_duty,
                    "status": {"$in": ["Pending", "Accepted"]},
                })
                if not existing_n:
                    try:
                        cutoff = datetime.strptime(f"{d} 16:00:00", "%Y-%m-%d %H:%M:%S").replace(tzinfo=ZoneInfo("Asia/Kolkata")).astimezone(ZoneInfo("UTC")).replace(tzinfo=None)
                    except Exception:
                        cutoff = datetime.strptime(f"{d} 10:30:00", "%Y-%m-%d %H:%M:%S")
                    duty_notification_collection.insert_one({
                        "employeeId": replacement_id,
                        "employeeName": replacement.get("name"),
                        "assignedBy": actor_id(user),
                        "controllerIds": ctrl_ids,
                        "leaveId": str(item["_id"]),
                        "sportsApplicationId": str(item["_id"]),
                        "date": d,
                        "groupName": group_name,
                        "assignedDuty": d_duty,
                        "assignmentMode": "acting_sic" if is_acting_elevation else (data.get("mode") or "double"),
                        "isActingSIC": bool(is_acting_elevation),
                        "status": "Pending",
                        "decision": None,
                        "autoAccepted": False,
                        "reason": None,
                        "source": "Sports",
                        "cutoffTime": cutoff,
                        "createdAt": datetime.utcnow(),
                        "decisionHistory": [],
                    })
    except Exception:
        pass

    mail_result = notify_all(
        email_list=recipient_emails(recipients), employee_ids=recipients,
        subject=subject,
        message=msg,
        ref_id=str(item["_id"]), action="/crew/calendar", type="SPORTS_REPLACEMENT",
        template_key=template_key,
        template_values=template_values,
    )
    sports_application_collection.update_one(
        {"_id": item["_id"]},
        {"$set": {"replacementMailDelivery": {**mail_result, "attemptedAt": datetime.utcnow()}}},
    )
    return {"message": "Acting SIC designated successfully" if is_acting_elevation else "Sports replacement assigned successfully", "mailDelivery": mail_result}


@router.get("/my-approved")
def get_my_approved_sports(user=Depends(get_authenticated_user)):
    """Return the logged-in employee's approved sports applications and linked travel OFF request."""
    actor = actor_id(user)
    if not actor:
        raise HTTPException(401, "Employee identity is required")
    records = list(sports_application_collection.find({
        "employeeId": actor,
        "status": "Approved",
        "workflowKind": {"$ne": "Adjacent OFF"},
    }).sort("startDate", -1).limit(100))
    parent_ids = [str(item["_id"]) for item in records]
    requests = list(sports_application_collection.find({
        "workflowKind": "Adjacent OFF",
        "parentApplicationId": {"$in": parent_ids},
        "status": {"$nin": ["Rejected", "Cancelled"]},
    }).sort("createdOn", -1)) if parent_ids else []
    request_by_parent = {clean(item.get("parentApplicationId")): item for item in requests}
    output = []
    for item in records:
        serialized = serialize(item)
        linked = request_by_parent.get(str(item["_id"]))
        serialized["adjacentOffRequest"] = serialize(linked) if linked else None
        serialized["canRequestAdjacentOff"] = not bool(linked and linked.get("status") in ["Pending Approval", "Approved"])
        output.append(serialized)
    return output


@router.post("/applications/{application_id}/request-adjacent-off")
def request_sports_adjacent_off(
    application_id: str,
    data: dict,
    user=Depends(get_authenticated_user),
):
    """Start a new hierarchy approval for travel OFF beside approved sports."""
    if not ObjectId.is_valid(application_id):
        raise HTTPException(400, "Invalid sports application")
    actor = actor_id(user)
    parent = sports_application_collection.find_one({
        "_id": ObjectId(application_id),
        "employeeId": actor,
        "status": "Approved",
        "workflowKind": {"$ne": "Adjacent OFF"},
    })
    if not parent:
        raise HTTPException(404, "Approved sports application was not found for this employee")
    adjacent_off = {
        "before": bool(data.get("before")),
        "after": bool(data.get("after")),
    }
    if not any(adjacent_off.values()):
        raise HTTPException(400, "Select the day before, the day after, or both")
    existing = sports_application_collection.find_one({
        "workflowKind": "Adjacent OFF",
        "parentApplicationId": application_id,
        "parentStartDate": parent.get("startDate"),
        "parentEndDate": parent.get("endDate"),
        "status": {"$nin": ["Rejected", "Cancelled"]},
    })
    if existing:
        raise HTTPException(409, "A travel OFF request already exists for this sports application")
    employee = employee_by_id(actor) or {}
    chain = approval_chain(employee)
    if not chain:
        raise HTTPException(409, "Organization reporting hierarchy is not mapped")
    target_dates = []
    try:
        if adjacent_off["before"]:
            target_dates.append((datetime.strptime(parent["startDate"], "%Y-%m-%d") - timedelta(days=1)).strftime("%Y-%m-%d"))
        if adjacent_off["after"]:
            target_dates.append((datetime.strptime(parent["endDate"], "%Y-%m-%d") + timedelta(days=1)).strftime("%Y-%m-%d"))
    except (TypeError, ValueError):
        raise HTTPException(400, "Invalid sports dates for computing travel days")
    now = datetime.utcnow()
    linked = {
        "workflowKind": "Adjacent OFF",
        "parentApplicationId": application_id,
        "eventId": f"adj_off_{parent.get('eventId')}_{application_id}",
        "originalEventId": parent.get("eventId"),
        "eventName": parent.get("eventName"),
        "employeeId": actor,
        "employeeName": parent.get("employeeName") or employee.get("name"),
        "designation": parent.get("designation") or employee.get("designation"),
        "venue": parent.get("venue"),
        "startDate": target_dates[0],
        "endDate": target_dates[-1],
        "selectedDates": target_dates,
        "adjacentOff": adjacent_off,
        "reason": clean(data.get("reason")) or f"Travel OFF for sports participation: {parent.get('eventName')}",
        "status": "Pending Approval",
        "approvalChain": chain,
        "currentApprovalIndex": 0,
        "createdOn": now,
        "updatedOn": now,
    }
    result = sports_application_collection.insert_one(linked)
    first_recipients = [clean(chain[0].get("employeeId"))] if chain else []
    target_days_text = ", ".join(
        label for label, enabled in (("day before sports", adjacent_off["before"]), ("day after sports", adjacent_off["after"])) if enabled
    )
    notify_all(
        email_list=recipient_emails(first_recipients), employee_ids=first_recipients,
        subject="Sports travel OFF requested",
        message=f"{linked.get('employeeName')} requested travel OFF ({target_days_text}) for {linked.get('eventName')} ({parent.get('startDate')} to {parent.get('endDate')}).",
        ref_id=str(result.inserted_id), action="/crew/sports?section=approval", type="SPORTS_ADJACENT_OFF",
    )
    return {"message": "Sports travel OFF request submitted for approval", "id": str(result.inserted_id)}
