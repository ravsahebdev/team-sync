import { axiosInstance } from "../../../config/axiosInstance";

export const getChatUsersApi = async () => {
  const response = await axiosInstance.get("/chats/users");
  return response.data.data;
};

export const getConversationsApi = async ({ type = "all", search = "" } = {}) => {
  const response = await axiosInstance.get("/chats/conversations", {
    params: { type, search },
  });
  return response.data.data;
};

export const createDirectConversationApi = async (targetUserId) => {
  const response = await axiosInstance.post("/chats/conversations/direct", {
    targetUserId,
  });
  return response.data.data;
};

export const createGroupConversationApi = async ({ name, participantIds }) => {
  const response = await axiosInstance.post("/chats/conversations/group", {
    name,
    participantIds,
  });
  return response.data.data;
};

export const getMessagesApi = async (conversationId) => {
  const response = await axiosInstance.get(
    `/chats/conversations/${conversationId}/messages`,
  );
  return response.data.data;
};

export const sendMessageApi = async ({ conversationId, text }) => {
  const response = await axiosInstance.post(
    `/chats/conversations/${conversationId}/messages`,
    { text },
  );
  return response.data.data;
};

export const markConversationReadApi = async (conversationId) => {
  const response = await axiosInstance.post(
    `/chats/conversations/${conversationId}/read`,
  );
  return response.data.data;
};

export const togglePinConversationApi = async (conversationId) => {
  const response = await axiosInstance.patch(
    `/chats/conversations/${conversationId}/pin`,
  );
  return response.data.data;
};

export const toggleMuteConversationApi = async (conversationId) => {
  const response = await axiosInstance.patch(
    `/chats/conversations/${conversationId}/mute`,
  );
  return response.data.data;
};

export const deleteConversationApi = async (conversationId) => {
  const response = await axiosInstance.delete(
    `/chats/conversations/${conversationId}`,
  );
  return response.data.data;
};
