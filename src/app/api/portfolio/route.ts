import { NextRequest, NextResponse } from "next/server";
import { getBalance, getTokenAccounts, getRecentTransactions } from "@/lib/solana";

export async function GET(req: NextRequest) {
  const wallet = req.nextUrl.searchParams.get("wallet");
  if (!wallet) return NextResponse.json({ error: "wallet required" }, { status: 400 });

  try {
    const [sol, tokens, transactions] = await Promise.all([
      getBalance(wallet),
      getTokenAccounts(wallet),
      getRecentTransactions(wallet, 20),
    ]);
    return NextResponse.json({ sol, tokens, transactions });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
