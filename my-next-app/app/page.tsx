"use client";

import { useState, useRef, useEffect } from "react";
import { Image as ImageIcon } from "lucide-react";

type ChatMessage = {
  _id: number;
  type: "user" | "AIAssistant";
  message?: string;
  imageUrl?: string;
};

export default function Page() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { _id: 1, type: "user", message: "Hello!" },
    { _id: 2, type: "AIAssistant", message: "Hi there! How can I help you today?" },
    { _id: 3, type: "user", message: "Can you suggest some songs?" },
    { _id: 4, type: "AIAssistant", message: "Sure! How about some lo-fi beats or chill pop?" },
    { _id: 5, type: "user", message: "I want to travel this weekend." },
    { _id: 6, type: "AIAssistant", message: "Great! You could try visiting nearby nature spots or hill stations." },
    { _id: 7, type: "user", message: "Any movie recommendations?" },
    { _id: 8, type: "AIAssistant", message: "If you like thrillers, I suggest 'Knives Out' or 'Inception'." },
    { _id: 9, type: "user", message: "I want to learn coding." },
    { _id: 10, type: "AIAssistant", message: "Awesome! Start with HTML, CSS, and JavaScript for web development." },
    { _id: 11, type: "user", message: "Tell me something fun." },
    { _id: 12, type: "AIAssistant", message: "Did you know sea otters hold hands while sleeping to stay together?" },
  ]);

  const [input, setInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  const nextId = () => Date.now() + Math.floor(Math.random() * 1000);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      _id: nextId(),
      type: "user",
      message: input,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    const aiMsg: ChatMessage = {
      _id: nextId(),
      type: "AIAssistant",
      message: "hello",
    };
    setMessages((prev) => [...prev, aiMsg]);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    const imgMsg: ChatMessage = {
      _id: nextId(),
      type: "user",
      imageUrl,
    };
    setMessages((prev) => [...prev, imgMsg]);

    const aiMsg: ChatMessage = {
      _id: nextId(),
      type: "AIAssistant",
      message: "hello",
    };
    setMessages((prev) => [...prev, aiMsg]);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-gray-100 to-gray-200">

      {/* HEADER */}
      <div className="p-4 bg-white shadow-md sticky top-0 z-10 flex items-center gap-3">
        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-700 font-bold">
          A
        </div>
        <div>
          <h1 className="text-lg font-semibold text-gray-800">Chat Assistant</h1>
          <p className="text-xs text-green-600">Online</p>
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg._id}
            className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] sm:max-w-[70%] md:max-w-[60%] p-3 rounded-2xl shadow-md break-words ${
                msg.type === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-white text-gray-800 rounded-bl-none"
              }`}
            >
              {msg.message && <p>{msg.message}</p>}
              {msg.imageUrl && (
                <img
                  src={msg.imageUrl}
                  alt="chat-img"
                  className="mt-2 rounded-lg max-h-64 w-auto object-cover"
                />
              )}
            </div>
          </div>
        ))}
        <div ref={chatEndRef}></div>
      </div>

      {/* INPUT BAR */}
      <div className="p-4 bg-white flex items-center gap-3 border-t">
        <input
          type="file"
          accept="image/*"
          id="imgPick"
          className="hidden"
          onChange={handleImageUpload}
        />
        <label
          htmlFor="imgPick"
          className="p-2 bg-gray-200 hover:bg-gray-300 rounded-full cursor-pointer"
        >
          <ImageIcon size={22} className="text-gray-700" />
        </label>

        <input
          className="flex-1 border px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Type message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />

        <button
          onClick={handleSend}
          className="px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
}
