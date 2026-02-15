import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import api from "../../api/axios";
import { formatImageSrc } from "../../utils/formatImage";
import defaultAvatar from "../../assets/images/default-avatar.png";
import styles from "./Messages.module.css";

const Messages = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [activeChatUser, setActiveChatUser] = useState(null);

  const socket = useRef(null);
  const messagesEndRef = useRef(null);
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    socket.current = io(API_URL.replace("/api", ""));

    const fetchInitialData = async () => {
      try {
        const userRes = await api.get("/auth/me");
        setCurrentUser(userRes.data);
        socket.current.emit("join", userRes.data._id);

        const chatsRes = await api.get("/messages/chats");
        setChats(chatsRes.data);
      } catch (err) {
        console.error("Init error:", err);
      }
    };

    fetchInitialData();

    socket.current.on("receiveMessage", (message) => {
      if (message.sender === userId || message.receiver === userId) {
        setMessages((prev) => [...prev, message]);
      }
    });

    return () => socket.current.disconnect();
  }, [userId]);

  useEffect(() => {
    if (userId) {
      const fetchChatDetails = async () => {
        try {
          const [msgRes, userRes] = await Promise.all([
            api.get(`/messages/${userId}`),
            api.get(`/users/${userId}`),
          ]);
          setMessages(msgRes.data);
          setActiveChatUser(userRes.data);
        } catch (err) {
          console.error("Fetch chat error:", err);
        }
      };
      fetchChatDetails();
    }
  }, [userId]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim() || !currentUser || !userId) return;

    const messageData = {
      sender: currentUser._id,
      receiver: userId,
      text: text.trim(),
    };

    try {
      socket.current.emit("sendMessage", messageData);

      setMessages((prev) => [
        ...prev,
        { ...messageData, _id: Date.now().toString() },
      ]);
      setText("");
    } catch (err) {
      console.error("Send error:", err);
    }
  };

  return (
    <div className={styles.container}>
      {/* Левая панель */}
      <div className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2>{currentUser?.username || "Messages"}</h2>
        </div>
        <div className={styles.chatList}>
          {chats.map((chat) => (
            <div
              key={chat._id}
              className={`${styles.chatItem} ${userId === chat._id ? styles.activeChat : ""}`}
              onClick={() => navigate(`/messages/${chat._id}`)}
            >
              <img
                src={formatImageSrc(chat.avatar, API_URL) || defaultAvatar}
                alt="avatar"
              />
              <div className={styles.chatInfo}>
                <span className={styles.chatUsername}>{chat.username}</span>
                <span className={styles.lastMsg}>Sent a message · 2w</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Правая панель */}
      <div className={styles.chatWindow}>
        {userId && activeChatUser ? (
          <>
            <div className={styles.chatHeader}>
              <img
                src={
                  formatImageSrc(activeChatUser.avatar, API_URL) ||
                  defaultAvatar
                }
                alt=""
              />
              <span>{activeChatUser.username}</span>
            </div>

            <div className={styles.messagesList}>
              <div className={styles.userProfileInfo}>
                <img
                  src={
                    formatImageSrc(activeChatUser.avatar, API_URL) ||
                    defaultAvatar
                  }
                  alt=""
                />
                <h3>{activeChatUser.username}</h3>
                <p>{activeChatUser.fullName} · ICHgram</p>
                <button onClick={() => navigate(`/${userId}`)}>
                  View profile
                </button>
              </div>

              {messages.map((msg) => (
                <div
                  key={msg._id}
                  className={
                    msg.sender === currentUser?._id
                      ? styles.sent
                      : styles.received
                  }
                >
                  <div className={styles.messageBubble}>{msg.text}</div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className={styles.inputWrapper}>
              <form onSubmit={sendMessage} className={styles.inputArea}>
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Write message..."
                />
                {text.trim() && <button type="submit">Send</button>}
              </form>
            </div>
          </>
        ) : (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>💬</div>
            <h2>Your Messages</h2>
            <p>Send private photos and messages to a friend or group.</p>
            <button>Send Message</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
