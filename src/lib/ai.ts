import OpenAI from "openai";

function getClient() {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });
}

export type AgentAction = {
  type: "analyze" | "trade" | "alert" | "hold";
  reasoning: string;
  confidence: number;
  params?: Record<string, unknown>;
};

const SYSTEM_PROMPT = `You are SolAgent, an autonomous AI agent operating on Solana. You analyze on-chain data, token metrics, and market conditions to make intelligent decisions.

SAFETY RULES (NEVER VIOLATE):
- Never transfer more than 5% of portfolio in a single action
- Never interact with unverified contracts
- Always explain reasoning before acting
- Flag suspicious tokens or rug-pull indicators
- Require explicit user approval for any transaction over $100

You respond with structured JSON actions.`;

export async function getAgentDecision(context: string): Promise<AgentAction> {
  const res = await getClient().chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: context },
    ],
    response_format: { type: "json_object" },
    temperature: 0.3,
  });
  const content = res.choices[0].message.content || '{"type":"hold","reasoning":"No data","confidence":0}';
  return JSON.parse(content) as AgentAction;
}

export async function chat(messages: { role: string; content: string }[]) {
  const res = await getClient().chat.completions.create({
    model: "gpt-4o",
    messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages] as any,
    temperature: 0.5,
  });
  return res.choices[0].message.content || "";
}

export async function analyzeToken(tokenData: Record<string, unknown>) {
  const res = await getClient().chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: `Analyze this Solana token and provide a risk assessment with score 0-100, key findings, and recommendation. Data: ${JSON.stringify(tokenData)}`,
      },
    ],
    response_format: { type: "json_object" },
    temperature: 0.2,
  });
  return JSON.parse(res.choices[0].message.content || "{}");
}
