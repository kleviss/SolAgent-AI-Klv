"use client";
import { useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { Play, Square, Shield, AlertTriangle, TrendingUp, Info } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn, timeAgo, formatSOL } from "@/lib/utils";

export default function AgentPanel() {
  const { publicKey } = useWallet();
  const { agentLogs, addLog, agentRunning, setAgentRunning, portfolio, setPortfolio } = useAppStore();
  const [analyzing, setAnalyzing] = useState(false);

  async function runAnalysis() {
    if (!publicKey || analyzing) return;
    setAnalyzing(true);
    addLog({ type: "info", message: "Starting portfolio analysis..." });

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "analyze", wallet: publicKey.toBase58() }),
      });
      const data = await res.json();

      if (data.portfolio) setPortfolio({ sol: data.portfolio.sol, tokens: data.portfolio.tokens || [] });
      if (data.decision) {
        addLog({
          type: data.decision.type === "trade" ? "trade" : "analysis",
          message: data.decision.reasoning,
          data: data.decision,
        });
      }
      if (data.guardrails) {
        data.guardrails.filter((g: any) => !g.passed).forEach((g: any) => {
          addLog({ type: "alert", message: `Guardrail: ${g.reason}` });
        });
      }
    } catch {
      addLog({ type: "alert", message: "Analysis failed" });
    }
    setAnalyzing(false);
  }

  const iconMap = { analysis: TrendingUp, trade: TrendingUp, alert: AlertTriangle, info: Info };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-surface-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold flex items-center gap-2">
            <Shield className="w-4 h-4 text-brand" /> Agent Control
          </h2>
          <div className={cn("w-2 h-2 rounded-full", agentRunning ? "bg-green-400 animate-pulse" : "bg-gray-600")} />
        </div>
        <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
          <div className="bg-surface-card rounded p-2">
            <span className="text-gray-500">SOL</span>
            <p className="font-mono text-brand">{formatSOL(portfolio.sol)}</p>
          </div>
          <div className="bg-surface-card rounded p-2">
            <span className="text-gray-500">Tokens</span>
            <p className="font-mono text-white">{portfolio.tokens.length}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={runAnalysis}
            disabled={!publicKey || analyzing}
            className="flex-1 flex items-center justify-center gap-2 bg-brand text-black rounded-lg py-2 text-sm font-medium hover:bg-brand-dark disabled:opacity-50"
          >
            <Play className="w-4 h-4" /> {analyzing ? "Analyzing..." : "Analyze"}
          </button>
          <button
            onClick={() => setAgentRunning(!agentRunning)}
            disabled={!publicKey}
            className={cn(
              "flex items-center justify-center gap-2 rounded-lg py-2 px-4 text-sm font-medium",
              agentRunning ? "bg-red-600 text-white hover:bg-red-700" : "bg-surface-card text-gray-300 hover:bg-surface-border"
            )}
          >
            {agentRunning ? <><Square className="w-4 h-4" /> Stop</> : "Auto"}
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {agentLogs.length === 0 && <p className="text-gray-500 text-sm text-center mt-4">No agent activity yet.</p>}
        {agentLogs.map((log) => {
          const Icon = iconMap[log.type] || Info;
          return (
            <div key={log.id} className="flex gap-2 text-sm bg-surface-card rounded p-2">
              <Icon className={cn("w-4 h-4 mt-0.5 shrink-0", log.type === "alert" ? "text-yellow-400" : "text-brand")} />
              <div>
                <p className="text-gray-200">{log.message}</p>
                <p className="text-gray-600 text-xs">{timeAgo(log.timestamp)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
