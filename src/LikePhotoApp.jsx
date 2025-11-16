import React, { useState } from "react";
import Title from "./components/Title";
import {
  AiFillSmile,
  AiFillHeart,
  AiOutlineHeart,
  AiOutlineComment,
} from "react-icons/ai";

import DogyDog from "./img/dog.jpg";

// חלון הצ'אט
// חלון הצ'אט
function ChatBox({ onClose }) {
  const [messages, setMessages] = useState([
    { from: "bot", text: "היי, אני DoggyBot 🐶 מה בא לך לשאול?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false); // כדי להראות שטוען

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMessage = { from: "user", text };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3001/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("API error:", data);
        setMessages((prev) => [
          ...prev,
          { from: "bot", text: "אופס, הייתה בעיה עם השרת 😅" },
        ]);
      } else {
        const botMessage = { from: "bot", text: data.reply };
        setMessages((prev) => [...prev, botMessage]);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "לא הצלחתי להתחבר ל־DoggyBot כרגע 😔" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div
      style={{
        width: "16rem", // ~ 256px (כמו w-64)
        height: "12rem", // גובה קבוע
        display: "flex",
        flexDirection: "column",
        borderRadius: "0.75rem",
        background: "rgba(15, 23, 42, 0.95)", // רקע כהה כמעט אטום
        color: "#f9fafb",
        boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
        overflow: "hidden",
        fontSize: "0.75rem",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0.35rem 0.75rem",
          backgroundColor: "#1f2937", // פס עליון כהה
          fontWeight: 600,
        }}
      >
        <span>DoggyBot Chat 🐾</span>
        <button
          type="button"
          onClick={onClose}
          style={{
            border: "none",
            background: "transparent",
            color: "#9ca3af",
            cursor: "pointer",
          }}
        >
          ✕
        </button>
      </div>

      {/* הודעות – עם גלילה פנימית */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "0.4rem 0.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.35rem",
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              alignSelf: m.from === "user" ? "flex-end" : "flex-start",
              backgroundColor: m.from === "user" ? "#2563eb" : "#374151",
              color: "#f9fafb",
              borderRadius: "999px",
              padding: "0.25rem 0.6rem",
              maxWidth: "80%",
              wordBreak: "break-word",
            }}
          >
            {m.text}
          </div>
        ))}

        {loading && (
          <div
            style={{
              alignSelf: "flex-start",
              backgroundColor: "#374151",
              color: "#e5e7eb",
              borderRadius: "999px",
              padding: "0.25rem 0.6rem",
              maxWidth: "80%",
            }}
          >
            DoggyBot מקליד...
          </div>
        )}
      </div>

      {/* Input */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.35rem",
          borderTop: "1px solid #374151",
          padding: "0.35rem 0.5rem",
        }}
      >
        <input
          type="text"
          placeholder="כתוב הודעה..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{
            height: "1.75rem",
            flex: 1,
            borderRadius: "999px",
            border: "none",
            outline: "none",
            padding: "0 0.5rem",
            fontSize: "0.7rem",
            backgroundColor: "#111827",
            color: "#f9fafb",
          }}
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={loading}
          style={{
            height: "1.75rem",
            borderRadius: "999px",
            border: "none",
            padding: "0 0.5rem",
            fontSize: "0.7rem",
            fontWeight: 600,
            backgroundColor: loading ? "#4b5563" : "#2563eb",
            color: "#f9fafb",
            cursor: loading ? "default" : "pointer",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default function LikePhotoApp() {
  const [like, setLike] = useState(false);
  const [count, setCount] = useState(0);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleLike = () => {
    if (!like) {
      setLike(true);
      setCount(count + 1);
    } else {
      setLike(false);
      setCount(count - 1);
    }
  };

  const toggleChat = () => {
    setIsChatOpen((prev) => !prev);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <Title text={"Like Photo App"} />
      <Title classes={"subtitle "} text={`Likes ${count}`} />

      <div
        className="card card-dark m-auto shadow-sm"
        style={{ width: 300, cursor: "pointer" }}
      >
        <div className="card-header fs-xl">
          <AiFillSmile className="mr-2" />
          <small>DogyDog</small>
        </div>

        {/* עטיפה לתמונה + צ'אט */}
        <div style={{ position: "relative" }}>
          <img
            src={DogyDog}
            alt="img"
            style={{ height: "fit-content", display: "block", width: "100%" }}
            onDoubleClick={toggleLike}
          />

          {isChatOpen && (
            <div
              style={{
                position: "absolute",
                bottom: "1rem",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 20,
              }}
            >
              <ChatBox onClose={toggleChat} />
            </div>
          )}
        </div>

        <div
          className="card-footer fs-xl d-flex"
          style={{ justifyContent: "space-between" }}
        >
          <AiOutlineComment onClick={toggleChat} />{" "}
          {like ? (
            <AiFillHeart className="text-danger" onClick={toggleLike} />
          ) : (
            <AiOutlineHeart onClick={toggleLike} />
          )}
        </div>
      </div>
    </div>
  );
}
