import { useState, useEffect, useRef } from "react";
import {
  addDoc,
  collection,
  serverTimestamp,
  onSnapshot,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { auth, db } from "../firebase-config";
import "../styles/Chat.css";

export const Chat = ({ room }) => {
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const messagesRef = collection(db, "messages");
  const messagesEndRef = useRef(null);

  // Ambil pesan dari Firestore
  useEffect(() => {
    const queryMessages = query(
      messagesRef,
      where("room", "==", room),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(queryMessages, (snapshot) => {
      const messagesArr = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(messagesArr);
    });

    return () => unsubscribe();
  }, [room]);

  // Auto-scroll ke bawah setiap ada pesan baru
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Kirim pesan
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    await addDoc(messagesRef, {
      text: newMessage.trim(),
      createdAt: serverTimestamp(),
      user: auth.currentUser.displayName || "Anonymous",
      uid: auth.currentUser.uid,
      room,
    });

    setNewMessage("");
  };

  return (
    <div className="chat-app">
      {/* ===== Header ===== */}
      <div className="header">
        <h2>Room: {room.toUpperCase()}</h2>
      </div>

      {/* ===== Messages ===== */}
      <div className="messages">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${
              message.uid === auth.currentUser.uid ? "self" : "other"
            }`}
          >
            <span className="user">{message.user}</span>
            <p>{message.text}</p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* ===== Input form ===== */}
      <form onSubmit={handleSubmit} className="new-message-form">
        <input
          className="new-message-input"
          type="text"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button type="submit" className="send-button">
          Send
        </button>
      </form>
    </div>
  );
};
