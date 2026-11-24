import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { setNotificationEmitter } from "../services/notificationService.js";

let io = null;

export function emitToUser(userId, event, payload) {
  const room = `user:${userId}`;
  io?.in(room)
    .fetchSockets()
    .then((sockets) =>
      console.log("emitToUser", room, "sockets in room:", sockets.length),
    );
  io?.to(room).emit(event, payload);
}

export function emitToAdmins(event, payload) {
  io?.to("admins").emit(event, payload);
}

export function initSocket(httpServer, allowedOrigins) {
  io = new Server(httpServer, {
    cors: { origin: allowedOrigins, credentials: true },
  });

  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("Please log in first."));

      const { id } = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(id);
      if (!user) return next(new Error("User no longer exists."));

      socket.data.userId = String(user._id);
      socket.data.role = user.role;
      next();
    } catch {
      next(new Error("Your session expired. Please log in again."));
    }
  });

  io.on("connection", (socket) => {
    console.log("socket connected:", socket.data.role, socket.data.userId);
    socket.join(`user:${socket.data.userId}`);
    if (socket.data.role === "admin") socket.join("admins");
  });

  setNotificationEmitter({
    toUser(userId, event, payload) {
      io.to(`user:${userId}`).emit(event, payload);
    },
  });

  return io;
}
