const {
  getChatUsersService,
  getConversationsService,
  createDirectConversationService,
  createGroupConversationService,
  getMessagesService,
  markConversationReadService,
  sendMessageService,
  togglePinConversationService,
  toggleMuteConversationService,
  deleteConversationService,
} = require("../services/chat.service");
const {
  emitNewMessage,
  emitConversationCreated,
  emitMessagesRead,
  emitConversationDeleted,
} = require("../socket/socketServer");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getChatUsersController = asyncHandler(async (req, res) => {
  const users = await getChatUsersService(req.employee._id);
  res
    .status(200)
    .json(new ApiResponse(200, "Chat teammates fetched successfully", users));
});

const getConversationsController = asyncHandler(async (req, res) => {
  const data = await getConversationsService(req.employee._id, req.query);
  res
    .status(200)
    .json(new ApiResponse(200, "Conversations fetched successfully", data));
});

const createDirectConversationController = asyncHandler(async (req, res) => {
  const conversation = await createDirectConversationService(
    req.employee._id,
    req.body?.targetUserId,
  );

  emitConversationCreated({
    participantIds: (conversation.participants || []).map((p) =>
      String(p._id || p),
    ),
    conversation,
  });

  res
    .status(200)
    .json(
      new ApiResponse(200, "Direct conversation ready", conversation),
    );
});

const createGroupConversationController = asyncHandler(async (req, res) => {
  const conversation = await createGroupConversationService(
    req.employee._id,
    req.body,
  );

  emitConversationCreated({
    participantIds: (conversation.participants || []).map((p) =>
      String(p._id || p),
    ),
    conversation,
  });

  res
    .status(201)
    .json(
      new ApiResponse(201, "Group conversation created", conversation),
    );
});

const getMessagesController = asyncHandler(async (req, res) => {
  const { messages, readReceipt } = await getMessagesService(
    req.params.conversationId,
    req.employee._id,
  );

  if (readReceipt?.modifiedCount > 0) {
    emitMessagesRead(readReceipt);
  }

  res
    .status(200)
    .json(new ApiResponse(200, "Messages fetched successfully", messages));
});

const markConversationReadController = asyncHandler(async (req, res) => {
  const readReceipt = await markConversationReadService(
    req.params.conversationId,
    req.employee._id,
  );

  if (readReceipt.modifiedCount > 0) {
    emitMessagesRead(readReceipt);
  }

  res
    .status(200)
    .json(new ApiResponse(200, "Conversation marked as read", readReceipt));
});

const sendMessageController = asyncHandler(async (req, res) => {
  const { message, participantIds, conversationId } = await sendMessageService(
    req.params.conversationId,
    req.employee._id,
    req.body?.text,
  );

  emitNewMessage({ conversationId, participantIds, message });

  res
    .status(201)
    .json(new ApiResponse(201, "Message sent successfully", message));
});

const togglePinConversationController = asyncHandler(async (req, res) => {
  const result = await togglePinConversationService(
    req.params.conversationId,
    req.employee._id,
  );

  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        result.isPinned ? "Conversation pinned" : "Conversation unpinned",
        result,
      ),
    );
});

const toggleMuteConversationController = asyncHandler(async (req, res) => {
  const result = await toggleMuteConversationService(
    req.params.conversationId,
    req.employee._id,
  );

  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        result.isMuted ? "Conversation muted" : "Conversation unmuted",
        result,
      ),
    );
});

const deleteConversationController = asyncHandler(async (req, res) => {
  const result = await deleteConversationService(
    req.params.conversationId,
    req.employee._id,
  );

  emitConversationDeleted(result);

  res
    .status(200)
    .json(
      new ApiResponse(200, "Conversation deleted successfully", {
        conversationId: result.conversationId,
      }),
    );
});

module.exports = {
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
};
