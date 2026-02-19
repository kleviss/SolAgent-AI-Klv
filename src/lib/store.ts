import { create } from "zustand";

export type AgentLog = {
  id: string;
  timestamp: number;
  type: "analysis" | "trade" | "alert" | "info";
  message: string;
  data?: unknown;
};

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type AppState = {
  walletAddress: string | null;
  setWallet: (addr: string | null) => void;
  agentLogs: AgentLog[];
  addLog: (log: Omit<AgentLog, "id" | "timestamp">) => void;
  chatMessages: ChatMessage[];
  addChatMessage: (msg: ChatMessage) => void;
  portfolio: { sol: number; tokens: { mint: string; amount: number }[] };
  setPortfolio: (p: AppState["portfolio"]) => void;
  agentRunning: boolean;
  setAgentRunning: (r: boolean) => void;
};

export const useAppStore = create<AppState>((set) => ({
  walletAddress: null,
  setWallet: (addr) => set({ walletAddress: addr }),
  agentLogs: [],
  addLog: (log) =>
    set((s) => ({
      agentLogs: [{ ...log, id: crypto.randomUUID(), timestamp: Date.now() }, ...s.agentLogs].slice(0, 100),
    })),
  chatMessages: [],
  addChatMessage: (msg) => set((s) => ({ chatMessages: [...s.chatMessages, msg] })),
  portfolio: { sol: 0, tokens: [] },
  setPortfolio: (p) => set({ portfolio: p }),
  agentRunning: false,
  setAgentRunning: (r) => set({ agentRunning: r }),
}));
