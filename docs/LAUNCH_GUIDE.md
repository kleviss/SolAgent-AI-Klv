# SolAgent AI — Launch & Submission Guide

## Status Checklist

- [x] Working MVP deployed: https://sol-agent-ai-klv.vercel.app/
- [x] GitHub repo: https://github.com/kleviss/SolAgent-AI-Klv
- [x] Demo video rendered (local: solagent-video/out/demo-with-voice.mp4)
- [x] Documentation (Architecture, Safety, Token Utility)
- [ ] DeAura token launched
- [ ] Tweet posted
- [ ] $200K trading volume reached
- [ ] Submission form completed

---

## Step 1: Launch Token on DeAura

1. Go to https://www.deaura.com (or the DeAura token launch platform)
2. Connect your Solana wallet (same one you use for the project)
3. Create a new token with these details:
   - **Name**: SolAgent AI
   - **Symbol**: SOLAGENT
   - **Description**: AI-powered autonomous agent platform for Solana. Analyzes portfolios, scans tokens, and trades with built-in safety guardrails.
   - **Image**: Use the project logo or create one at https://www.canva.com
   - **Supply**: Choose your tokenomics (e.g., 1,000,000,000)
4. Launch the token
5. Copy the **Contract Address (CA)** — you'll need this for the submission form
6. Save the token launch link for the submission

### After Launch
- Add liquidity to enable trading
- The CA goes in the "Token CA of token launched on DeAura" field

---

## Step 2: Post Tweet

Post from your X/Twitter account. Template:

```
🤖 Built SolAgent AI for #TokenTon26 — an autonomous AI agent for Solana

What it does:
→ AI portfolio analysis (GPT-4o)
→ Token rug-pull scanner
→ Autonomous trading with safety guardrails
→ 4-layer protection system

Try it live: sol-agent-ai-klv.vercel.app

@DeAuraCapital #Solana #AI #BuildifiHack
```

Copy the tweet URL after posting.

---

## Step 3: Reach $200K Trading Volume

This is the hardest requirement. Strategies:

1. **Community**: Share in Solana Discord servers, crypto Twitter, Telegram groups
2. **Incentivize**: Offer token airdrops to early traders
3. **Market making**: Provide liquidity and encourage trading activity
4. **Partnerships**: Reach out to other hackathon participants for cross-promotion

> ⚠️ WARNING: Wash trading (fake volume) = disqualification. Volume must be organic.

---

## Step 4: Upload Demo Video

Your rendered video is at: `solagent-video/out/demo-with-voice.mp4`

Upload options:
- **Loom**: https://www.loom.com — drag and drop, get instant link
- **YouTube**: Upload as unlisted, share link
- **Google Drive**: Upload, set sharing to "Anyone with link"

---

## Step 5: Record Pitch Video (max 5 min)

Use Loom or QuickTime to record yourself covering:

1. **Problem** (30s): Manual crypto management, rug-pulls, no automation
2. **Solution** (60s): SolAgent AI — what it does, live demo walkthrough
3. **Architecture** (60s): Tech stack, AI pipeline, Solana integration
4. **Safety** (30s): 4-layer guardrail system
5. **Token Utility** (30s): DeAura integration, access tiers
6. **Launch Plan** (30s): Growth strategy, roadmap
7. **Ask** (30s): Why you should win, what's next

---

## Step 6: Fill Submission Form

| Field | Value |
|-------|-------|
| Link to Submission | `https://sol-agent-ai-klv.vercel.app/` |
| Tweet Link | [your tweet URL] |
| Demo Video | [Loom/YouTube link] |
| Pitch Video | [Loom/YouTube link] |
| Link to Product | `https://sol-agent-ai-klv.vercel.app/` |
| Token CA | [your DeAura token contract address] |
| Additional Docs | `https://github.com/kleviss/SolAgent-AI-Klv` |
| Anything Else | See below |

**"Anything Else" field:**
```
Architecture: https://github.com/kleviss/SolAgent-AI-Klv/blob/master/docs/ARCHITECTURE.md
Safety Docs: https://github.com/kleviss/SolAgent-AI-Klv/blob/master/docs/SAFETY.md
Token Utility: https://github.com/kleviss/SolAgent-AI-Klv/blob/master/docs/TOKEN_UTILITY.md
```

---

## Deadline

**March 19, 2026** — Submit before this date.
Winners announced: **April 3, 2026**

---

## Project File Locations

```
Main project:  /Users/klev/Code/solana-ai-agent/
Video project: /Users/klev/Code/solagent-video/
Demo video:    /Users/klev/Code/solagent-video/out/demo-with-voice.mp4
Env config:    /Users/klev/Code/solana-ai-agent/.env.local
```

## Quick Resume Commands

```bash
# Run the app locally
cd /Users/klev/Code/solana-ai-agent
npm run dev

# Re-render the video (if you edit scenes)
cd /Users/klev/Code/solagent-video
npx remotion render DemoVideo out/demo-with-voice.mp4 \
  --browser-executable="node_modules/.remotion/chrome-headless-shell/mac-x64/chrome-headless-shell-mac-x64/chrome-headless-shell"

# Push changes to GitHub
cd /Users/klev/Code/solana-ai-agent
git add -A && git commit -m "update" && git push
```
