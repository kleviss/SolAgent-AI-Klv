"use client";
import { useState } from "react";
import { Search, Shield, AlertTriangle } from "lucide-react";

export default function TokenAnalyzer() {
  const [mint, setMint] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function analyze() {
    if (!mint.trim() || loading) return;
    setLoading(true);
    try {
      const res = await fetch("/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mint }),
      });
      setResult(await res.json());
    } catch {
      setResult({ error: "Analysis failed" });
    }
    setLoading(false);
  }

  return (
    <div className="p-4">
      <h2 className="font-semibold mb-3 flex items-center gap-2">
        <Shield className="w-4 h-4 text-brand" /> Token Analyzer
      </h2>
      <div className="flex gap-2 mb-4">
        <input
          value={mint}
          onChange={(e) => setMint(e.target.value)}
          placeholder="Token mint address..."
          className="flex-1 bg-surface-card border border-surface-border rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand"
        />
        <button onClick={analyze} disabled={loading} className="p-2 bg-brand rounded-lg hover:bg-brand-dark disabled:opacity-50">
          <Search className="w-4 h-4 text-black" />
        </button>
      </div>
      {result && !result.error && (
        <div className="space-y-3">
          {result.analysis?.riskScore !== undefined && (
            <div className={`flex items-center gap-2 p-3 rounded-lg ${result.analysis.riskScore > 70 ? "bg-red-900/30" : result.analysis.riskScore > 40 ? "bg-yellow-900/30" : "bg-green-900/30"}`}>
              {result.analysis.riskScore > 70 ? <AlertTriangle className="w-5 h-5 text-red-400" /> : <Shield className="w-5 h-5 text-green-400" />}
              <div>
                <p className="text-sm font-medium">Risk Score: {result.analysis.riskScore}/100</p>
                <p className="text-xs text-gray-400">{result.analysis.recommendation}</p>
              </div>
            </div>
          )}
          {result.tokenData && (
            <div className="bg-surface-card rounded-lg p-3 text-sm space-y-1">
              <p><span className="text-gray-500">Supply:</span> {result.tokenData.supply?.toLocaleString()}</p>
              <p><span className="text-gray-500">Decimals:</span> {result.tokenData.decimals}</p>
            </div>
          )}
          {result.analysis?.findings && (
            <div className="bg-surface-card rounded-lg p-3">
              <p className="text-sm font-medium mb-2">Findings</p>
              <ul className="text-sm text-gray-300 space-y-1">
                {result.analysis.findings.map((f: string, i: number) => <li key={i}>• {f}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
      {result?.error && <p className="text-red-400 text-sm">{result.error}</p>}
    </div>
  );
}
