const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const Employee = require("../models/employee.model");
const {
  assertConversationMember,
  markConversationReadService,
} = require("../services/chat.service");

let ioInstance = null;
const onlineUsers = new Map();

const parseCookieHeader = (cookieHeader = "") => {
  const cookies = {};
  if (!cookieHeader) return cookies;

  cookieHeader.split(";").forEach((pair) => {
    const eqIndex = pair.indexOf("=");
    if (eqIndex === -1) return;
    const key = pair.slice(0, eqIndex).trim();
    const val = pair.slice(eqIndex + 1).trim();
    if (key) {
      try {
        cookies[key] = decodeURIComponent(val);
      } catch {
        cookies[key] = val;
      }
    }
  });

  return cookies;
};

const normalizeOrigin = (url = "") => url.trim().replace(/\/+$/, "");

const getAllowedOrigins = () => {
  const envOrigins = (process.env.CLIENT_URL || "")
    .split(",")
    .map(normalizeOrigin)
    .filter(Boolean);

  return [
    "https://walrus-app-xw4vh.ondigitalocean.app",
    "https://team-sync-opal.vercel.app",
    "http://localhost:5173",
    "http://localhost:3000",
    ...envOrigins,
  ];
};

const isAllowedOrigin = (origin) => {
  if (!origin) return true;
  if (getAllowedOrigins().includes(normalizeOrigin(origin))) return true;
  if (
    process.env.NODE_ENV !== "production" &&
    /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
  ) {
    return true;
  }
  return false;
};

const broadcastPresence = () => {
  if (!ioInstance) return;
  ioInstance.emit("presence:update", Array.from(onlineUsers.keys()));
};

const initSocketServer = (httpServer) => {
  ioInstance = new Server(httpServer, {
    cors: {
      origin: (origin, callback) => {
        if (isAllowedOrigin(origin)) {
          callback(null, true);
        } else {
          callback(new Error("Not allowed by CORS"));
        }
      },
      credentials: true,
    },
  });

  ioInstance.use(async (socket, next) => {
    try {
      const cookies = parseCookieHeader(socket.handshake.headers?.cookie);
      const authToken =
        typeof socket.handshake.auth?.token === "string"
          ? socket.handshake.auth.token.trim()
          : "";
      const candidates = [authToken, cookies.accessToken].filter(Boolean);

      if (candidates.length === 0) {
        return next(new Error("Unauthorized"));
      }

      let decoded = null;
      for (const token of candidates) {
        try {
          decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
          break;
        } catch {
          // Try next token source
        }
      }

      if (!decoded) {
        return next(new Error("Unauthorized"));
      }

      const employee = await Employee.findById(decoded.empId).select(
        "_id name email role status",
      );

      if (!employee || employee.status === "inactive") {
        return next(new Error("Unauthorized"));
      }

      socket.user = employee;
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  ioInstance.on("connection", (socket) => {
    const userId = String(socket.user._id);
    socket.join(`user:${userId}`);

    if (!onlineUsers.has(userId)) {
      onlineUsers.set(userId, new Set());
    }
    onlineUsers.get(userId).add(socket.id);
    broadcastPresence();

    socket.on("conversation:join", async (conversationId) => {
      try {
        await assertConversationMember(conversationId, userId);
        socket.join(`conv:${conversationId}`);
      } catch {
        // Ignore unauthorized join attempts
      }
    });

    socket.on("conversation:leave", (conversationId) => {
      if (conversationId) {
        socket.leave(`conv:${conversationId}`);
      }
    });

    socket.on("conversation:read", async (conversationId) => {
      if (!conversationId) return;
      try {
        const receipt = await markConversationReadService(
          conversationId,
          userId,
        );
        if (receipt.modifiedCount > 0) {
          emitMessagesRead(receipt);
        }
      } catch {
        // Ignore unauthorized or invalid read receipt attempts
      }
    });

    socket.on("typing:start", ({ conversationId } = {}) => {
      if (!conversationId) return;
      socket.to(`conv:${conversationId}`).emit("typing:start", {
        conversationId,
        userId,
        name: socket.user.name,
      });
    });

    socket.on("typing:stop", ({ conversationId } = {}) => {
      if (!conversationId) return;
      socket.to(`conv:${conversationId}`).emit("typing:stop", {
        conversationId,
        userId,
      });
    });

    socket.on("disconnect", () => {
      const sockets = onlineUsers.get(userId);
      if (sockets) {
        sockets.delete(socket.id);
        if (sockets.size === 0) {
          onlineUsers.delete(userId);
        }
      }
      broadcastPresence();
    });
  });

  return ioInstance;
};

const emitNewMessage = ({ conversationId, participantIds = [], message }) => {
  if (!ioInstance) return;

  participantIds.forEach((participantId) => {
    ioInstance.to(`user:${participantId}`).emit("message:new", {
      conversationId,
      message,
    });
  });
};

const emitConversationCreated = ({ participantIds = [], conversation }) => {
  if (!ioInstance) return;

  participantIds.forEach((participantId) => {
    ioInstance.to(`user:${participantId}`).emit("conversation:new", {
      conversation,
    });
  });
};

const emitMessagesRead = ({ conversationId, readerId, participantIds = [] }) => {
  if (!ioInstance) return;

  participantIds.forEach((participantId) => {
    ioInstance.to(`user:${participantId}`).emit("messages:read", {
      conversationId,
      readerId,
    });
  });
};

const emitConversationDeleted = ({ conversationId, participantIds = [] }) => {
  if (!ioInstance) return;

  participantIds.forEach((participantId) => {
    ioInstance.to(`user:${participantId}`).emit("conversation:deleted", {
      conversationId,
    });
  });
};

module.exports = {
  initSocketServer,
  emitNewMessage,
  emitConversationCreated,
  emitMessagesRead,
  emitConversationDeleted,
  isAllowedOrigin,
};
