const mongoose = require("mongoose");
const Notification = require("../models/notification.model");
const Employee = require("../models/employee.model");
const ApiError = require("../utils/ApiError");
const { normalizeNotificationPreferences } = require("./auth.service");

const ALLOWED_CATEGORIES = new Set(["tasks", "team", "departments"]);

const assertValidObjectId = (id, label = "notification ID") => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, `Invalid ${label}`);
  }
};

const createNotificationsForUsers = async ({
  recipientIds = [],
  actorId = null,
  category,
  type,
  preferenceKey,
  title,
  message,
  entityType = null,
  entityId = null,
}) => {
  try {
    const uniqueIds = Array.from(
      new Set(
        recipientIds
          .filter(Boolean)
          .map((id) => String(id).trim())
          .filter((id) => mongoose.Types.ObjectId.isValid(id)),
      ),
    );

    if (uniqueIds.length === 0) return [];

    const recipients = await Employee.find({
      _id: { $in: uniqueIds },
      status: "active",
    }).select("_id notificationPreferences");

    const eligibleRecipients = recipients.filter((emp) => {
      if (!preferenceKey) return true;
      const prefs = normalizeNotificationPreferences(
        emp.notificationPreferences,
      );
      return prefs[preferenceKey] !== false;
    });

    if (eligibleRecipients.length === 0) return [];

    const validActorId =
      actorId && mongoose.Types.ObjectId.isValid(actorId) ? actorId : null;
    const validEntityId =
      entityId && mongoose.Types.ObjectId.isValid(entityId) ? entityId : null;

    const docs = eligibleRecipients.map((emp) => ({
      recipient: emp._id,
      actor: validActorId,
      category,
      type,
      title,
      message,
      entityType,
      entityId: validEntityId,
    }));

    return await Notification.insertMany(docs, { ordered: false });
  } catch (error) {
    console.error("Notification dispatch warning:", error.message);
    return [];
  }
};

const getNotificationsService = async (empId, query = {}) => {
  const parsedPage = Number.parseInt(query.page, 10);
  const parsedLimit = Number.parseInt(query.limit, 10);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const limit =
    Number.isInteger(parsedLimit) && parsedLimit > 0
      ? Math.min(parsedLimit, 50)
      : 20;
  const skip = (page - 1) * limit;

  const category =
    typeof query.category === "string"
      ? query.category.trim().toLowerCase()
      : "all";
  const unreadOnly = query.unreadOnly === "true" || query.unreadOnly === true;

  const recipientObjectId = new mongoose.Types.ObjectId(empId);
  const filter = { recipient: recipientObjectId };

  if (category && category !== "all") {
    if (!ALLOWED_CATEGORIES.has(category)) {
      throw new ApiError(400, "Invalid notification category");
    }
    filter.category = category;
  }

  if (unreadOnly) {
    filter.isRead = false;
  }

  const [notifications, total, countsFacet] = await Promise.all([
    Notification.find(filter)
      .populate("actor", "name email avatar")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Notification.countDocuments(filter),
    Notification.aggregate([
      { $match: { recipient: recipientObjectId } },
      {
        $facet: {
          all: [{ $count: "count" }],
          unread: [{ $match: { isRead: false } }, { $count: "count" }],
          byCategory: [{ $group: { _id: "$category", count: { $sum: 1 } } }],
        },
      },
    ]),
  ]);

  const facet = countsFacet[0] || {};
  const categoryMap = (facet.byCategory || []).reduce((acc, entry) => {
    acc[entry._id] = entry.count;
    return acc;
  }, {});

  const counts = {
    all: facet.all?.[0]?.count || 0,
    unread: facet.unread?.[0]?.count || 0,
    tasks: categoryMap.tasks || 0,
    team: categoryMap.team || 0,
    departments: categoryMap.departments || 0,
  };

  return {
    notifications,
    counts,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getUnreadCountService = async (empId) => {
  const unreadCount = await Notification.countDocuments({
    recipient: empId,
    isRead: false,
  });

  return { unreadCount };
};

const markNotificationReadService = async (empId, notificationId) => {
  assertValidObjectId(notificationId, "notification ID");

  const notification = await Notification.findOneAndUpdate(
    { _id: notificationId, recipient: empId },
    { $set: { isRead: true } },
    { new: true },
  ).populate("actor", "name email avatar");

  if (!notification) {
    throw new ApiError(404, "Notification not found");
  }

  return notification;
};

const markAllNotificationsReadService = async (empId, category) => {
  const filter = { recipient: empId, isRead: false };

  if (category && category !== "all") {
    const normalized = String(category).trim().toLowerCase();
    if (!ALLOWED_CATEGORIES.has(normalized)) {
      throw new ApiError(400, "Invalid notification category");
    }
    filter.category = normalized;
  }

  const result = await Notification.updateMany(filter, {
    $set: { isRead: true },
  });

  return { modifiedCount: result.modifiedCount };
};

const deleteNotificationService = async (empId, notificationId) => {
  assertValidObjectId(notificationId, "notification ID");

  const deleted = await Notification.findOneAndDelete({
    _id: notificationId,
    recipient: empId,
  });

  if (!deleted) {
    throw new ApiError(404, "Notification not found");
  }

  return null;
};

const clearReadNotificationsService = async (empId) => {
  const result = await Notification.deleteMany({
    recipient: empId,
    isRead: true,
  });

  return { deletedCount: result.deletedCount };
};

module.exports = {
  createNotificationsForUsers,
  getNotificationsService,
  getUnreadCountService,
  markNotificationReadService,
  markAllNotificationsReadService,
  deleteNotificationService,
  clearReadNotificationsService,
};
