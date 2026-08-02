import BackButton from "../components/BackButton";
import Navbar from "../components/Navbar";

import { useEffect, useState, useRef } from "react";
import API from "../services/api";

export default function Community() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [currentUserId, setCurrentUserId] = useState(null);
  const messagesEndRef = useRef(null);

  // Fetch current user ID (We need a specific endpoint or parse from profile)
  // Since /user/profile returns profile data, let's assume we need to verify Identity.
  // Actually, let's decode the JWT token from localStorage to get the ID cheaply.

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        // Basic Decode (Payload is part 1)
        const payload = JSON.parse(atob(token.split('.')[1]));
        setCurrentUserId(payload.user.id);
      } catch (e) {
        console.error("Token decode error", e);
      }
    }

    fetchMessages();
    const interval = setInterval(fetchMessages, 3000); // Poll every 3 seconds
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchMessages = async () => {
    try {
      const res = await API.get("/community");
      setMessages(prev => {
        // Only trigger update if length changes to prevent jagged scrolling
        //Ideally we check last ID, but length is decent for now
        if (prev.length !== res.data.length) return res.data;
        return prev;
      });
    } catch (err) {
      console.error(err);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    try {
      await API.post("/community", { text: input });
      setInput("");
      fetchMessages(); // Immediate fetch
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Navbar />

      <div className="container flex-1 flex flex-col p-4 h-[calc(100vh-80px)]">
        <div className="glass-card flex-1 flex flex-col overflow-hidden shadow-2xl bg-gradient-to-b from-white to-blue-50">

          {/* Header */}
          <div className="text-center py-3 border-b bg-white/80 backdrop-blur-sm z-10 shadow-sm">
            <h2 className="text-xl font-bold text-gray-800">🌍 Global Community</h2>
            <p className="text-xs text-muted">Connect with everyone in real-time</p>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
            {messages.map((msg, index) => {
              const isMe = msg.userId._id === currentUserId;

              return (
                <div key={index} className={`mb-4 flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  {!isMe && <span className="text-xs text-gray-500 ml-1 mb-1 font-semibold">{msg.userId?.name || "Unknown"}</span>}
                  <div
                    className={`px-5 py-3 max-w-[85%] text-lg shadow-sm ${isMe ? 'bg-indigo-600 text-white' : 'bg-white border text-gray-800'}`}
                    style={{
                      borderRadius: '1.2rem',
                      borderBottomRightRadius: isMe ? '0' : '1.2rem',
                      borderBottomLeftRadius: isMe ? '1.2rem' : '0'
                    }}
                  >
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                    <p className={`text-[10px] text-right mt-1 ${isMe ? 'opacity-80' : 'opacity-50'}`}>{new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t bg-white/90 backdrop-blur-md">
            <div className="flex gap-3">
              <input
                className="input flex-1 shadow-inner bg-gray-50"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Say hello to the world..."
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              />
              <button onClick={sendMessage} className="btn btn-primary px-6 shadow-lg transform transition hover:-translate-y-1">Send</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
