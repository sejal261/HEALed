import { useEffect, useState, useRef } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    API.get("/chat").then((res) => setMessages(res.data.messages || []));
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const res = await API.post("/chat/message", { text: input });
    setMessages(res.data.messages);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Navbar />

      <div className="container flex-1 flex flex-col p-4 h-[calc(100vh-80px)]">
        <div className="glass-card flex-1 flex flex-col overflow-hidden shadow-2xl">
          <div className="text-center mb-4 pb-2 border-b">
            <h2 className="text-xl font-bold" style={{ color: 'var(--primary)' }}>HEALed AI Companion</h2>
          </div>

          <div className="flex-1 overflow-y-auto mb-4 p-2 custom-scrollbar">
            {messages.length === 0 && (
              <p className="text-center text-muted">Start a conversation with your AI friend...</p>
            )}
            {messages.map((msg, index) => (
              <div key={index} className={`mb-4 flex flex-col ${msg.sender === "bot" ? "items-start" : "items-end"}`}>
                <div
                  className={`px-4 py-3 max-w-[85%] text-lg shadow-sm ${msg.sender === "bot" ? "bg-white border text-gray-800" : "bg-primary text-white"}`}
                  style={{
                    borderRadius: '1.2rem',
                    borderBottomLeftRadius: msg.sender === 'bot' ? '0' : '1.2rem',
                    borderBottomRightRadius: msg.sender === 'bot' ? '1.2rem' : '0'
                  }}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>

                  {/* Media Rendering */}
                  {msg.media && msg.media.type === 'video' && (
                    <div className="mt-3 rounded-xl overflow-hidden shadow-md">
                      <iframe
                        width="100%"
                        height="200"
                        src={msg.media.url}
                        title={msg.media.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                      <p className="text-xs mt-1 opacity-70">🎥 {msg.media.title}</p>
                    </div>
                  )}
                  {msg.media && msg.media.type === 'image' && (
                    <div className="mt-3 rounded-xl overflow-hidden shadow-md">
                      <img src={msg.media.url} alt={msg.media.title} className="w-full h-auto object-cover" />
                      <p className="text-xs mt-1 opacity-70">🖼️ {msg.media.title}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex gap-2 pt-2 border-t">
            <input
              className="input flex-1"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button onClick={sendMessage} className="btn btn-primary">Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}

