const {
  getNotificationsService,
  getUnreadCountService,
  markNotificationReadService,
  markAllNotificationsReadService,
  deleteNotificationService,
  clearReadNotificationsService,
} = require("../services/notification.service");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getNotificationsController = asyncHandler(async (req, res) => {
  const result = await getNotificationsService(req.employee._id, req.query);

  res
    .status(200)
    .json(new ApiResponse(200, "Notifications fetched successfully", result));
});

const getUnreadCountController = asyncHandler(async (req, res) => {
  const result = await getUnreadCountService(req.employee._id);

  res
    .status(200)
    .json(new ApiResponse(200, "Unread count fetched successfully", result));
});

const markNotificationReadController = asyncHandler(async (req, res) => {
  const notification = await markNotificationReadService(
    req.employee._id,
    req.params.notificationId,
  );

  res
    .status(200)
    .json(new ApiResponse(200, "Notification marked as read", notification));
});

const markAllNotificationsReadController = asyncHandler(async (req, res) => {
  const result = await markAllNotificationsReadService(
    req.employee._id,
    req.body?.category,
  );

  res
    .status(200)
    .json(new ApiResponse(200, "All notifications marked as read", result));
});

const deleteNotificationController = asyncHandler(async (req, res) => {
  await deleteNotificationService(req.employee._id, req.params.notificationId);

  res
    .status(200)
    .json(new ApiResponse(200, "Notification deleted successfully"));
});

const clearReadNotificationsController = asyncHandler(async (req, res) => {
  const result = await clearReadNotificationsService(req.employee._id);

  res
    .status(200)
    .json(new ApiResponse(200, "Read notifications cleared", result));
});

module.exports = {
  getNotificationsController,
  getUnreadCountController,
  markNotificationReadController,
  markAllNotificationsReadController,
  deleteNotificationController,
  clearReadNotificationsController,
};
