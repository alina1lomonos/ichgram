const onlineUsers = new Map();

export const socketHandler = (io) => {
  io.on("connection", (socket) => {
    socket.on("join", (userId) => {
      if (!userId) return;
      onlineUsers.set(userId, socket.id);
      console.log(`User ${userId} associated with socket ${socket.id}`);
    });

    socket.on("sendMessage", async (data) => {
      try {
        const { sender, receiver, text } = data;

        const message = await Message.create({ sender, receiver, text });

        const populatedMessage = await message.populate(
          "sender",
          "username avatar",
        );

        const receiverSocketId = onlineUsers.get(receiver);
        const senderSocketId = onlineUsers.get(sender);

        if (receiverSocketId) {
          io.to(receiverSocketId).emit("receiveMessage", populatedMessage);
        }

        if (senderSocketId) {
          io.to(senderSocketId).emit("receiveMessage", populatedMessage);
        }
      } catch (error) {
        console.error("Socket Message Error:", error);
      }
    });

    socket.on("disconnect", () => {
      for (const [userId, socketId] of onlineUsers.entries()) {
        if (socketId === socket.id) {
          onlineUsers.delete(userId);
          console.log(`User ${userId} went offline`);
          break;
        }
      }
    });
  });
};
