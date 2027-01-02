const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const {
  getChatUsersController,
  getConversationsController,
  createDirectConversationController,
  createGroupConversationController,
  getMessagesController,
  markConversationReadController,
  sendMessageController,
  togglePinConversationController,
  toggleMuteConversationController,
  deleteConversationController,
} = require("../controllers/chat.controller");

const router = express.Router();

router.get("/users", authMiddleware, getChatUsersController);
router.get("/conversations", authMiddleware, getConversationsController);
router.post(
  "/conversations/direct",
  authMiddleware,
  createDirectConversationController,
);
router.post(
  "/conversations/group",
  authMiddleware,
  createGroupConversationController,
);
router.get(
  "/conversations/:conversationId/messages",
  authMiddleware,
  getMessagesController,
);
router.post(
  "/conversations/:conversationId/messages",
  authMiddleware,
  sendMessageController,
);
router.post(
  "/conversations/:conversationId/read",
  authMiddleware,
  markConversationReadController,
);
router.patch(
  "/conversations/:conversationId/pin",
  authMiddleware,
  togglePinConversationController,
);
router.patch(
  "/conversations/:conversationId/mute",
  authMiddleware,
  toggleMuteConversationController,
);
router.delete(
  "/conversations/:conversationId",
  authMiddleware,
  deleteConversationController,
);

module.exports = router;
