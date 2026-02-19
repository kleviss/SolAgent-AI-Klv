"use client";
import { useEffect, useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import Header from "@/components/Header";
import { formatSOL, shortenAddress } from "@/lib/utils";

export default function Dashboard() {
  const { publicKey } = useWallet();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (!publicKey) return;
    fetch(`/api/portfolio?wallet=${publicKey.toBase58()}`)
      .then((r) => r.json())
      .then(setData);
  }, [publicKey]);

  return (
    <div className="h-screen flex flex-col">
      <Header />
      <main className="flex-1 overflow-y-auto p-6">
        <h2 className="text-2xl font-bold mb-6">Portfolio Dashboard</h2>
        {!publicKey ? (
          <p className="text-gray-500">Connect your wallet to view portfolio.</p>
        ) : !data ? (
          <p className="text-gray-500">Loading...</p>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-surface-card rounded-xl p-4 border border-surface-border">
                <p className="text-gray-500 text-sm">SOL Balance</p>
                <p className="text-2xl font-bold text-brand">{formatSOL(data.sol)}</p>
              </div>
              <div className="bg-surface-card rounded-xl p-4 border border-surface-border">
                <p className="text-gray-500 text-sm">Token Holdings</p>
                <p className="text-2xl font-bold">{data.tokens?.length || 0}</p>
              </div>
              <div className="bg-surface-card rounded-xl p-4 border border-surface-border">
                <p className="text-gray-500 text-sm">Recent Txns</p>
                <p className="text-2xl font-bold">{data.transactions?.length || 0}</p>
              </div>
            </div>
            {data.tokens?.length > 0 && (
              <div className="bg-surface-card rounded-xl border border-surface-border">
                <div className="p-4 border-b border-surface-border">
                  <h3 className="font-semibold">Token Holdings</h3>
                </div>
                <div className="divide-y divide-surface-border">
                  {data.tokens.map((t: any, i: number) => (
                    <div key={i} className="flex justify-between p-3 text-sm">
                      <span className="text-gray-400 font-mono">{shortenAddress(t.mint, 6)}</span>
                      <span className="text-white">{t.amount?.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {data.transactions?.length > 0 && (
              <div className="bg-surface-card rounded-xl border border-surface-border">
                <div className="p-4 border-b border-surface-border">
                  <h3 className="font-semibold">Recent Transactions</h3>
                </div>
                <div className="divide-y divide-surface-border">
                  {data.transactions.map((tx: any, i: number) => (
                    <div key={i} className="flex justify-between p-3 text-sm">
                      <span className="text-gray-400 font-mono">{shortenAddress(tx.signature, 8)}</span>
                      <span className={tx.err ? "text-red-400" : "text-green-400"}>{tx.err ? "Failed" : "Success"}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
