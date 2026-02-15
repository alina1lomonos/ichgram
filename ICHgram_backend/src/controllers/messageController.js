import Message from "../models/messageModel.js";
import User from "../models/userModel.js";

export const getChats = async (req, res) => {
  try {
    const currentUserId = req.userId;

    const messages = await Message.find({
      $or: [{ sender: currentUserId }, { receiver: currentUserId }],
    }).sort({ createdAt: -1 });

    const contactIds = [
      ...new Set(
        messages.map((m) =>
          m.sender.toString() === currentUserId
            ? m.receiver.toString()
            : m.sender.toString(),
        ),
      ),
    ];

    const contacts = await User.find({ _id: { $in: contactIds } }).select(
      "username avatar fullName",
    );

    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: "Ошибка при получении чатов" });
  }
};

export const getChatMessages = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.userId;

    const messages = await Message.find({
      $or: [
        { sender: currentUserId, receiver: userId },
        { sender: userId, receiver: currentUserId },
      ],
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    console.error("Get messages error:", error);
    res.status(500).json({ message: "Ошибка при получении сообщений" });
  }
};
