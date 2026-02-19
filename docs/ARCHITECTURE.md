# SolAgent AI - Architecture Documentation

## System Overview

SolAgent AI is an autonomous AI-powered agent platform built on Solana. The AI acts as the brain of the system — analyzing on-chain data, generating insights, and executing actions with built-in safety guardrails.

## Architecture Diagram

```
┌─────────────────────────────────────────────────┐
│                  Frontend (Next.js)              │
│  ┌──────────┐  ┌──────────┐  ┌───────────────┐  │
│  │  Agent    │  │  Chat    │  │  Token        │  │
│  │  Panel    │  │  Panel   │  │  Analyzer     │  │
│  └────┬─────┘  └────┬─────┘  └──────┬────────┘  │
│       │              │               │           │
│       └──────────────┼───────────────┘           │
│                      │                           │
│              ┌───────▼────────┐                  │
│              │  API Routes    │                  │
│              │  /api/agent    │                  │
│              │  /api/portfolio│                  │
│              │  /api/token    │                  │
│              └───────┬────────┘                  │
└──────────────────────┼──────────────────────────┘
                       │
         ┌─────────────┼─────────────┐
         │             │             │
   ┌─────▼─────┐ ┌────▼────┐ ┌─────▼──────┐
   │  AI Engine │ │ Solana  │ │ Guardrails │
   │  (GPT-4o) │ │  RPC    │ │  System    │
   └───────────┘ └─────────┘ └────────────┘
```

## Core Components

### 1. AI Engine (`src/lib/ai.ts`)
- Uses OpenAI GPT-4o for inference
- Structured JSON output for agent decisions
- Three modes: chat, analysis, token risk assessment
- System prompt enforces safety rules at the model level

### 2. Solana Integration (`src/lib/solana.ts`)
- Direct RPC connection to Solana mainnet
- Wallet balance and token account queries
- Transaction history retrieval
- SOL transfer transaction building
- Agent keypair management for autonomous execution

### 3. Guardrail System (`src/lib/guardrails.ts`)
- **Trade Size Limits**: Max 5 SOL per trade, max 5% of portfolio
- **Program Blocklist**: Prevents interaction with known malicious contracts
- **Slippage Protection**: Configurable max slippage (default 3%)
- All checks run before any on-chain action is executed

### 4. Agent Decision Pipeline

```
On-chain Data → AI Analysis → Decision → Guardrail Check → Execute/Block
```

The agent follows a strict pipeline:
1. Fetch wallet data (balance, tokens, transactions)
2. AI analyzes the portfolio context
3. AI generates a structured decision (analyze/trade/alert/hold)
4. Guardrails validate the decision parameters
5. If all checks pass, the action proceeds; otherwise it's blocked with explanation

### 5. State Management (`src/lib/store.ts`)
- Zustand store for client-side state
- Tracks: wallet, agent logs, chat messages, portfolio, agent status
- Agent logs capped at 100 entries

## API Routes

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/agent` | POST | Chat with agent or trigger portfolio analysis |
| `/api/portfolio` | GET | Fetch wallet portfolio data |
| `/api/token` | POST | Analyze a specific token by mint address |

## Safety Architecture

The system implements defense-in-depth safety:

1. **Model-level**: System prompt constrains AI behavior
2. **Application-level**: Guardrail checks validate all actions
3. **Transaction-level**: Size limits and slippage protection
4. **User-level**: Explicit approval required for transactions over $100

## Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **AI**: OpenAI GPT-4o via API
- **Blockchain**: Solana Web3.js, SPL Token
- **Wallet**: Solana Wallet Adapter (Phantom, Solflare)
- **State**: Zustand
- **Language**: TypeScript

---
