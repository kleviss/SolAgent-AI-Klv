"use client";
import dynamic from "next/dynamic";
import { Bot } from "lucide-react";

const WalletMultiButton = dynamic(
  () => import("@solana/wallet-adapter-react-ui").then((m) => m.WalletMultiButton),
  { ssr: false }
);

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-surface-border bg-surface">
      <div className="flex items-center gap-3">
        <Bot className="w-8 h-8 text-brand" />
        <h1 className="text-xl font-bold">
          Sol<span className="text-brand">Agent</span> AI
        </h1>
      </div>
      <WalletMultiButton className="!bg-sol-purple hover:!bg-sol-purple/80" />
    </header>
  );
}
