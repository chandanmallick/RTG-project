from datetime import datetime

from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException

from crew_legacy.admin_logic.auth_utils import get_current_user
from crew_legacy.database.database_mongo import duty_notification_collection


router = APIRouter()


@router.get("/")
def get_notifications(user=Depends(get_current_user)):
    employee_id = str(user.get("employeeId") or user.get("userId") or "")
    data = list(
        duty_notification_collection.find({
            "employeeId": employee_id,
            "type": {"$exists": True},
        })
        .sort("createdAt", -1)
        .limit(50)
    )
    for item in data:
        item["_id"] = str(item["_id"])
        item["unread"] = item.get("status") != "Read"
        item["notificationKind"] = str(item.get("type") or "GENERAL").lower()
    return data


@router.put("/read/{id}")
def mark_read(id: str, user=Depends(get_current_user)):
    if not ObjectId.is_valid(id):
        raise HTTPException(400, "Invalid notification")
    employee_id = str(user.get("employeeId") or user.get("userId") or "")
    user_role = str(user.get("role") or "").lower()
    is_admin_actor = user_role in {"admin", "hod", "dic", "dept_ic", "controller"} or employee_id in {"50041", "admin"}
    query = {"_id": ObjectId(id)}
    if not is_admin_actor:
        query["$or"] = [{"employeeId": employee_id}, {"controllerIds": employee_id}]
    notification = duty_notification_collection.find_one(query)
    if not notification:
        raise HTTPException(404, "Notification not found")

    if notification.get("leaveId") and notification.get("assignedDuty"):
        duty_notification_collection.update_one(
            {"_id": notification["_id"]},
            {
                "$addToSet": {"readBy": employee_id},
                "$set": {"lastReadAt": datetime.utcnow()},
            },
        )
    else:
        duty_notification_collection.update_one(
            {"_id": notification["_id"]},
            {"$set": {"status": "Read", "readAt": datetime.utcnow()}},
        )
    return {"message": "Read"}
