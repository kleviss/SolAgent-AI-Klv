# SolAgent AI

AI-Powered Autonomous Agent Platform for Solana

## What is SolAgent AI?

SolAgent AI is an autonomous AI agent that operates on Solana. It analyzes on-chain data, generates trading insights, assesses token risks, and can execute transactions — all with built-in safety guardrails.

The AI is not just an interface — it's an active participant in on-chain execution, making decisions based on real wallet data, token metrics, and market conditions.

## Features

- **AI Portfolio Analysis**: Connect your wallet and get AI-powered analysis of your holdings
- **Autonomous Agent**: AI generates structured decisions (analyze, trade, alert, hold) based on on-chain data
- **Token Risk Scanner**: Analyze any Solana token for rug-pull indicators and risk factors
- **Chat Interface**: Natural language interaction with the AI agent
- **Safety Guardrails**: Multi-layer protection system preventing unsafe actions
- **Real-time Dashboard**: Portfolio overview with token holdings and transaction history

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Solana Web3.js + SPL Token
- OpenAI GPT-4o
- Tailwind CSS
- Zustand (State Management)
- Solana Wallet Adapter (Phantom, Solflare)

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- OpenAI API key
- Solana RPC endpoint (default: mainnet-beta)

### Installation

```bash
git clone https://github.com/your-repo/solagent-ai.git
cd solagent-ai
npm install
```

### Configuration

Copy the environment template and fill in your keys:

```bash
cp .env.example .env.local
```

Required environment variables:
- `OPENAI_API_KEY` - Your OpenAI API key
- `NEXT_PUBLIC_SOLANA_RPC_URL` - Solana RPC endpoint (optional, defaults to mainnet)
- `HELIUS_API_KEY` - Helius API key for enhanced data (optional)
- `AGENT_PRIVATE_KEY` - Agent wallet private key for autonomous execution (optional)

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Architecture

```
Frontend (Next.js) → API Routes → AI Engine (GPT-4o) + Solana RPC + Guardrails
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for detailed architecture documentation.

## Safety

SolAgent AI implements defense-in-depth safety:
- Model-level constraints via system prompt
- Application-level guardrails (trade limits, slippage protection)
- Program blocklist for known malicious contracts
- User approval required for significant transactions

See [docs/SAFETY.md](docs/SAFETY.md) for full safety documentation.

## Token Utility

See [docs/TOKEN_UTILITY.md](docs/TOKEN_UTILITY.md) for DeAura token integration details.

## Hackathon

Built for **TokenTon26 - AI Track** by DeAura Capital Group.

## License

MIT
