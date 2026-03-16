"use client";
import { useState } from "react";

interface Message { role: "user" | "assistant"; content: string; }

export default function ChatWidget() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! Welcome to Serenity Wellness Studio. I'm here to help you book a service or answer any questions. What brings you in today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async (text?: string) => {
    const userText = text || input.trim();
    if (!userText) return;
    const newMessages: Message[] = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      setMessages([...newMessages, { role: "assistant", content: data.message }]);
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "Sorry, something went wrong. Please try again." }]);
    }
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <h2 className="text-base font-medium text-gray-900 mb-1">AI chat assistant</h2>
      <p className="text-sm text-gray-400 mb-4">Engages visitors 24/7 and captures their info automatically.</p>
      <div className="flex flex-col gap-3 min-h-52 mb-4 overflow-y-auto">
        {messages.map((m, i) => (
          <div key={i} className={`max-w-xs px-4 py-2 rounded-2xl text-sm leading-relaxed ${m.role === "assistant" ? "bg-gray-100 text-gray-900 self-start rounded-bl-sm" : "bg-emerald-600 text-white self-end rounded-br-sm"}`}>
            {m.content}
          </div>
        ))}
        {loading && (
          <div className="bg-gray-100 self-start px-4 py-2 rounded-2xl rounded-bl-sm">
            <span className="flex gap-1">{[0,1,2].map(i => <span key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay:`${i*0.15}s`}}/>)}</span>
          </div>
        )}
      </div>
      <div className="flex gap-2 mb-3">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Type a message..."
          className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 text-gray-900 bg-white placeholder-gray-400"
        />
        <button onClick={() => send()} className="px-4 py-2 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700">Send</button>
      </div>
      <div className="flex gap-2 flex-wrap">
        {["I want a massage", "What are your prices?", "Do you have availability?"].map(q => (
          <button key={q} onClick={() => send(q)} className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg text-gray-600 hover:border-emerald-400 hover:text-emerald-600">{q}</button>
        ))}
      </div>
    </div>
  );
}