const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const {
  getNotificationsController,
  getUnreadCountController,
  markNotificationReadController,
  markAllNotificationsReadController,
  deleteNotificationController,
  clearReadNotificationsController,
} = require("../controllers/notification.controller");

const router = express.Router();

router.get("/", authMiddleware, getNotificationsController);
router.get("/unread-count", authMiddleware, getUnreadCountController);
router.patch("/read-all", authMiddleware, markAllNotificationsReadController);
router.patch(
  "/:notificationId/read",
  authMiddleware,
  markNotificationReadController,
);
router.delete("/clear-read", authMiddleware, clearReadNotificationsController);
router.delete(
  "/:notificationId",
  authMiddleware,
  deleteNotificationController,
);

module.exports = router;
