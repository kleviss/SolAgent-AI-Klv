import { Connection, PublicKey, LAMPORTS_PER_SOL, Transaction, SystemProgram, Keypair } from "@solana/web3.js";
import bs58 from "bs58";

const RPC_URL = process.env.NEXT_PUBLIC_SOLANA_RPC_URL || "https://api.mainnet-beta.solana.com";

export function getConnection() {
  return new Connection(RPC_URL, "confirmed");
}

export async function getBalance(address: string): Promise<number> {
  const conn = getConnection();
  const balance = await conn.getBalance(new PublicKey(address));
  return balance / LAMPORTS_PER_SOL;
}

export async function getTokenAccounts(address: string) {
  const conn = getConnection();
  const pubkey = new PublicKey(address);
  const tokenAccounts = await conn.getParsedTokenAccountsByOwner(pubkey, {
    programId: new PublicKey("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"),
  });
  return tokenAccounts.value.map((ta) => {
    const info = ta.account.data.parsed.info;
    return {
      mint: info.mint,
      amount: info.tokenAmount.uiAmount,
      decimals: info.tokenAmount.decimals,
    };
  });
}

export async function getRecentTransactions(address: string, limit = 10) {
  const conn = getConnection();
  const pubkey = new PublicKey(address);
  const sigs = await conn.getSignaturesForAddress(pubkey, { limit });
  return sigs.map((s) => ({
    signature: s.signature,
    slot: s.slot,
    blockTime: s.blockTime,
    err: s.err,
  }));
}

export function getAgentKeypair(): Keypair | null {
  const key = process.env.AGENT_PRIVATE_KEY;
  if (!key) return null;
  return Keypair.fromSecretKey(bs58.decode(key));
}

export async function buildTransferSOL(from: PublicKey, to: string, solAmount: number) {
  const conn = getConnection();
  const tx = new Transaction().add(
    SystemProgram.transfer({
      fromPubkey: from,
      toPubkey: new PublicKey(to),
      lamports: Math.floor(solAmount * LAMPORTS_PER_SOL),
    })
  );
  tx.recentBlockhash = (await conn.getLatestBlockhash()).blockhash;
  tx.feePayer = from;
  return tx;
}
