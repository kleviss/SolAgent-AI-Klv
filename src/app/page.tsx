"use client";
import Header from "@/components/Header";
import ChatPanel from "@/components/ChatPanel";
import AgentPanel from "@/components/AgentPanel";
import TokenAnalyzer from "@/components/TokenAnalyzer";

export default function Home() {
  return (
    <div className="h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex overflow-hidden">
        <div className="w-80 border-r border-surface-border flex flex-col">
          <AgentPanel />
        </div>
        <div className="flex-1 flex flex-col">
          <ChatPanel />
        </div>
        <div className="w-80 border-l border-surface-border overflow-y-auto">
          <TokenAnalyzer />
        </div>
      </main>
    </div>
  );
}
