const mongoose = require("mongoose");
const Conversation = require("../models/conversation.model");
const Message = require("../models/message.model");
const Employee = require("../models/employee.model");
const ApiError = require("../utils/ApiError");

const assertValidObjectId = (id, label = "ID") => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, `Invalid ${label}`);
  }
};

const populateConversation = (query) =>
  query
    .populate("participants", "name email role department avatar status")
    .populate("lastMessage.sender", "name email");

const getChatUsersService = async (currentUserId) => {
  const users = await Employee.find({
    _id: { $ne: currentUserId },
    status: "active",
  })
    .select("name email role department avatar")
    .sort({ name: 1 });

  return users;
};

const getConversationsService = async (userId, query = {}) => {
  const type =
    typeof query.type === "string" ? query.type.trim().toLowerCase() : "all";
  const search =
    typeof query.search === "string" ? query.search.trim().toLowerCase() : "";

  if (!["all", "direct", "group"].includes(type)) {
    throw new ApiError(400, "Invalid conversation type filter");
  }

  const userObjectId = new mongoose.Types.ObjectId(userId);

  const [allConversations, unreadAgg] = await Promise.all([
    populateConversation(
      Conversation.find({ participants: userObjectId }),
    ).sort({ updatedAt: -1 }),
    Message.aggregate([
      {
        $match: {
          sender: { $ne: userObjectId },
          readBy: { $nin: [userObjectId] },
        },
      },
      {
        $group: {
          _id: "$conversation",
          count: { $sum: 1 },
        },
      },
    ]),
  ]);

  const unreadByConv = new Map(
    unreadAgg.map((entry) => [String(entry._id), entry.count]),
  );

  const counts = {
    all: allConversations.length,
    direct: allConversations.filter((c) => c.type === "direct").length,
    group: allConversations.filter((c) => c.type === "group").length,
  };

  let filtered = allConversations;
  if (type !== "all") {
    filtered = filtered.filter((c) => c.type === type);
  }

  if (search) {
    filtered = filtered.filter((conv) => {
      if (conv.type === "group" && conv.name?.toLowerCase().includes(search)) {
        return true;
      }
      return (conv.participants || []).some(
        (p) =>
          String(p._id) !== String(userId) &&
          (p.name?.toLowerCase().includes(search) ||
            p.email?.toLowerCase().includes(search)),
      );
    });
  }

  const normalizedUserId = String(userId);
  const conversations = filtered
    .map((conv) => {
      const obj = conv.toObject();
      obj.unreadCount = unreadByConv.get(String(conv._id)) || 0;
      obj.isPinned = (conv.pinnedBy || []).some(
        (id) => String(id) === normalizedUserId,
      );
      obj.isMuted = (conv.mutedBy || []).some(
        (id) => String(id) === normalizedUserId,
      );
      return obj;
    })
    .sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

  return {
    conversations,
    counts,
  };
};

const createDirectConversationService = async (currentUserId, targetUserId) => {
  if (!targetUserId) {
    throw new ApiError(400, "Target user ID is required");
  }
  assertValidObjectId(targetUserId, "target user ID");

  if (String(currentUserId) === String(targetUserId)) {
    throw new ApiError(400, "You cannot start a direct chat with yourself");
  }

  const targetExists = await Employee.exists({
    _id: targetUserId,
    status: "active",
  });
  if (!targetExists) {
    throw new ApiError(404, "Selected teammate not found");
  }

  const directKey = [String(currentUserId), String(targetUserId)]
    .sort()
    .join(":");

  let conversation = await populateConversation(
    Conversation.findOne({ directKey }),
  );

  if (!conversation) {
    try {
      const created = await Conversation.create({
        type: "direct",
        participants: [currentUserId, targetUserId],
        createdBy: currentUserId,
        directKey,
      });
      conversation = await populateConversation(
        Conversation.findById(created._id),
      );
    } catch (error) {
      if (error?.code === 11000) {
        conversation = await populateConversation(
          Conversation.findOne({ directKey }),
        );
      } else {
        throw error;
      }
    }
  }

  return conversation;
};

const createGroupConversationService = async (
  currentUserId,
  { name, participantIds = [] } = {},
) => {
  const trimmedName = typeof name === "string" ? name.trim() : "";
  if (!trimmedName) {
    throw new ApiError(400, "Group name is required");
  }

  if (!Array.isArray(participantIds)) {
    throw new ApiError(400, "Participants must be an array");
  }

  const uniqueIds = Array.from(
    new Set([
      String(currentUserId),
      ...participantIds.filter(Boolean).map((id) => String(id).trim()),
    ]),
  );

  uniqueIds.forEach((id) => assertValidObjectId(id, "participant ID"));

  if (uniqueIds.length < 2) {
    throw new ApiError(
      400,
      "Select at least one teammate to create a group chat",
    );
  }

  const activeCount = await Employee.countDocuments({
    _id: { $in: uniqueIds },
    status: "active",
  });

  if (activeCount < 2) {
    throw new ApiError(404, "One or more selected teammates were not found");
  }

  const created = await Conversation.create({
    type: "group",
    name: trimmedName,
    participants: uniqueIds,
    createdBy: currentUserId,
  });

  return await populateConversation(Conversation.findById(created._id));
};

const assertConversationMember = async (conversationId, userId) => {
  assertValidObjectId(conversationId, "conversation ID");

  const conversation = await Conversation.findById(conversationId);
  if (!conversation) {
    throw new ApiError(404, "Conversation not found");
  }

  const isMember = conversation.participants.some(
    (p) => String(p) === String(userId),
  );
  if (!isMember) {
    throw new ApiError(403, "You are not a participant of this conversation");
  }

  return conversation;
};

const markConversationReadService = async (conversationId, userId) => {
  const conversation = await assertConversationMember(conversationId, userId);

  const result = await Message.updateMany(
    {
      conversation: conversationId,
      readBy: { $nin: [userId] },
    },
    {
      $addToSet: { readBy: userId },
    },
  );

  return {
    conversationId: String(conversation._id),
    readerId: String(userId),
    participantIds: conversation.participants.map((id) => String(id)),
    modifiedCount: result.modifiedCount || 0,
  };
};

const getMessagesService = async (conversationId, userId) => {
  const readReceipt = await markConversationReadService(conversationId, userId);

  const messages = await Message.find({ conversation: conversationId })
    .populate("sender", "name email role avatar")
    .sort({ createdAt: 1 })
    .limit(200);

  return {
    messages,
    readReceipt,
  };
};

const sendMessageService = async (conversationId, userId, rawText) => {
  const conversation = await assertConversationMember(conversationId, userId);

  const text = typeof rawText === "string" ? rawText.trim() : "";
  if (!text) {
    throw new ApiError(400, "Message text cannot be empty");
  }
  if (text.length > 2000) {
    throw new ApiError(400, "Message cannot exceed 2000 characters");
  }

  const created = await Message.create({
    conversation: conversationId,
    sender: userId,
    text,
    readBy: [userId],
  });

  conversation.lastMessage = {
    text: text.slice(0, 120),
    sender: userId,
    createdAt: created.createdAt,
  };
  await conversation.save();

  const populatedMessage = await Message.findById(created._id).populate(
    "sender",
    "name email role avatar",
  );

  return {
    message: populatedMessage,
    participantIds: conversation.participants.map((id) => String(id)),
    conversationId: String(conversation._id),
  };
};

const togglePinConversationService = async (conversationId, userId) => {
  const conversation = await assertConversationMember(conversationId, userId);
  const userStr = String(userId);
  const alreadyPinned = (conversation.pinnedBy || []).some(
    (id) => String(id) === userStr,
  );

  await Conversation.updateOne(
    { _id: conversation._id },
    alreadyPinned
      ? { $pull: { pinnedBy: userId } }
      : { $addToSet: { pinnedBy: userId } },
    { timestamps: false },
  );

  return {
    conversationId: String(conversation._id),
    isPinned: !alreadyPinned,
  };
};

const toggleMuteConversationService = async (conversationId, userId) => {
  const conversation = await assertConversationMember(conversationId, userId);
  const userStr = String(userId);
  const alreadyMuted = (conversation.mutedBy || []).some(
    (id) => String(id) === userStr,
  );

  await Conversation.updateOne(
    { _id: conversation._id },
    alreadyMuted
      ? { $pull: { mutedBy: userId } }
      : { $addToSet: { mutedBy: userId } },
    { timestamps: false },
  );

  return {
    conversationId: String(conversation._id),
    isMuted: !alreadyMuted,
  };
};

const deleteConversationService = async (conversationId, userId) => {
  const conversation = await assertConversationMember(conversationId, userId);
  const participantIds = conversation.participants.map((id) => String(id));
  const deletedId = String(conversation._id);

  await Promise.all([
    Message.deleteMany({ conversation: conversation._id }),
    Conversation.deleteOne({ _id: conversation._id }),
  ]);

  return {
    conversationId: deletedId,
    participantIds,
  };
};

module.exports = {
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
  assertConversationMember,
};
