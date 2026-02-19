"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Bot, User } from "lucide-react";
import { useAppStore, ChatMessage } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function ChatPanel() {
  const { chatMessages, addChatMessage } = useAppStore();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  async function send() {
    if (!input.trim() || loading) return;
    const userMsg: ChatMessage = { role: "user", content: input };
    addChatMessage(userMsg);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "chat", messages: [...chatMessages, userMsg] }),
      });
      const data = await res.json();
      addChatMessage({ role: "assistant", content: data.reply || data.error });
    } catch {
      addChatMessage({ role: "assistant", content: "Error connecting to agent." });
    }
    setLoading(false);
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {chatMessages.length === 0 && (
          <p className="text-gray-500 text-center mt-8">Ask SolAgent about any Solana token, wallet, or strategy.</p>
        )}
        {chatMessages.map((m, i) => (
          <div key={i} className={cn("flex gap-2", m.role === "user" ? "justify-end" : "justify-start")}>
            {m.role === "assistant" && <Bot className="w-5 h-5 text-brand mt-1 shrink-0" />}
            <div
              className={cn(
                "rounded-lg px-3 py-2 max-w-[80%] text-sm",
                m.role === "user" ? "bg-sol-purple text-white" : "bg-surface-card text-gray-200"
              )}
            >
              {m.content}
            </div>
            {m.role === "user" && <User className="w-5 h-5 text-sol-purple mt-1 shrink-0" />}
          </div>
        ))}
        {loading && (
          <div className="flex gap-2">
            <Bot className="w-5 h-5 text-brand mt-1" />
            <div className="bg-surface-card rounded-lg px-3 py-2 text-sm text-gray-400">Thinking...</div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <div className="p-3 border-t border-surface-border">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask SolAgent..."
            className="flex-1 bg-surface-card border border-surface-border rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand"
          />
          <button onClick={send} disabled={loading} className="p-2 bg-brand rounded-lg hover:bg-brand-dark disabled:opacity-50">
            <Send className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>
    </div>
  );
}
