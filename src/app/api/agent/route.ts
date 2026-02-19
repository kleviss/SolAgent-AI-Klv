import { NextRequest, NextResponse } from "next/server";
import { getAgentDecision, chat } from "@/lib/ai";
import { getBalance, getTokenAccounts, getRecentTransactions } from "@/lib/solana";
import { runAllChecks } from "@/lib/guardrails";

export async function POST(req: NextRequest) {
  try {
    const { action, wallet, messages } = await req.json();

    if (action === "chat" && messages) {
      const reply = await chat(messages);
      return NextResponse.json({ reply });
    }

    if (action === "analyze" && wallet) {
      const [balance, tokens, txns] = await Promise.all([
        getBalance(wallet),
        getTokenAccounts(wallet),
        getRecentTransactions(wallet),
      ]);

      const context = `Wallet: ${wallet}\nSOL Balance: ${balance}\nTokens: ${JSON.stringify(tokens.slice(0, 10))}\nRecent Txns: ${JSON.stringify(txns.slice(0, 5))}`;
      const decision = await getAgentDecision(context);

      if (decision.type === "trade" && decision.params?.solAmount) {
        const checks = runAllChecks({
          solAmount: decision.params.solAmount as number,
          portfolioTotal: balance,
        });
        const failed = checks.filter((c) => !c.passed);
        if (failed.length > 0) {
          return NextResponse.json({
            decision: { ...decision, type: "hold", reasoning: `Blocked: ${failed.map((f) => f.reason).join(", ")}` },
            portfolio: { sol: balance, tokens },
            guardrails: checks,
          });
        }
      }

      return NextResponse.json({ decision, portfolio: { sol: balance, tokens }, transactions: txns });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
