import { NextRequest, NextResponse } from "next/server";
import { analyzeToken } from "@/lib/ai";
import { getConnection } from "@/lib/solana";
import { PublicKey } from "@solana/web3.js";

export async function POST(req: NextRequest) {
  try {
    const { mint } = await req.json();
    if (!mint) return NextResponse.json({ error: "mint required" }, { status: 400 });

    const conn = getConnection();
    const mintPubkey = new PublicKey(mint);
    const supply = await conn.getTokenSupply(mintPubkey);
    const accountInfo = await conn.getParsedAccountInfo(mintPubkey);

    const tokenData = {
      mint,
      supply: supply.value.uiAmount,
      decimals: supply.value.decimals,
      accountInfo: accountInfo.value?.data,
    };

    const analysis = await analyzeToken(tokenData);
    return NextResponse.json({ tokenData, analysis });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
