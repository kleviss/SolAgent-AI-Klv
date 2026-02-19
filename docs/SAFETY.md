# SolAgent AI - Safety & Guardrails Documentation

## Overview

Safety is a core design principle of SolAgent AI. The system implements multiple layers of protection to prevent unsafe, malicious, or unintended actions.

## Guardrail Layers

### Layer 1: AI Model Constraints
The AI system prompt includes hard-coded safety rules:
- Never transfer more than 5% of portfolio in a single action
- Never interact with unverified contracts
- Always explain reasoning before acting
- Flag suspicious tokens and rug-pull indicators
- Require explicit user approval for transactions over $100

### Layer 2: Application Guardrails (`src/lib/guardrails.ts`)

| Check | Threshold | Description |
|-------|-----------|-------------|
| Trade Size | 5 SOL max | Prevents oversized single trades |
| Portfolio % | 5% max | Limits exposure per trade |
| Program Blocklist | Dynamic | Blocks known malicious programs |
| Slippage | 3% max | Prevents excessive price impact |

### Layer 3: Permission System
- Wallet connection required for any on-chain action
- Agent analysis is read-only by default
- Trade execution requires explicit user trigger
- Auto-mode can be stopped at any time

### Layer 4: Transaction Safety
- All transactions are built and previewed before signing
- Fee estimation before execution
- Recent blockhash validation
- Error handling with user-friendly messages

## Risk Mitigation

### Rug Pull Detection
The token analyzer checks for:
- Concentrated token holdings
- Low liquidity indicators
- Suspicious mint authority settings
- Unusual transaction patterns

### Agent Autonomy Limits
- Agent cannot initiate transactions without user wallet connection
- All trade decisions pass through guardrail checks
- Failed guardrail checks convert trade actions to hold actions
- Complete audit trail via agent logs

## Incident Response
- Agent can be stopped immediately via the Stop button
- All actions are logged with timestamps
- No private keys stored in browser
- Agent keypair is server-side only

---
