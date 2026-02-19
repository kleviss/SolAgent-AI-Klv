export type GuardrailCheck = {
  passed: boolean;
  reason: string;
};

const MAX_SINGLE_TRADE_SOL = 5;
const MAX_PORTFOLIO_PERCENT = 0.05;
const BLOCKED_PROGRAMS = new Set<string>([
  // Known malicious programs - add as discovered
]);

export function checkTradeSize(solAmount: number, portfolioTotal: number): GuardrailCheck {
  if (solAmount > MAX_SINGLE_TRADE_SOL) {
    return { passed: false, reason: `Trade exceeds max single trade of ${MAX_SINGLE_TRADE_SOL} SOL` };
  }
  if (portfolioTotal > 0 && solAmount / portfolioTotal > MAX_PORTFOLIO_PERCENT) {
    return { passed: false, reason: `Trade exceeds ${MAX_PORTFOLIO_PERCENT * 100}% of portfolio` };
  }
  return { passed: true, reason: "Trade size within limits" };
}

export function checkProgram(programId: string): GuardrailCheck {
  if (BLOCKED_PROGRAMS.has(programId)) {
    return { passed: false, reason: "Interaction with blocked program" };
  }
  return { passed: true, reason: "Program not blocked" };
}

export function checkSlippage(expected: number, actual: number, maxSlippage = 0.03): GuardrailCheck {
  const slippage = Math.abs(actual - expected) / expected;
  if (slippage > maxSlippage) {
    return { passed: false, reason: `Slippage ${(slippage * 100).toFixed(1)}% exceeds max ${maxSlippage * 100}%` };
  }
  return { passed: true, reason: `Slippage ${(slippage * 100).toFixed(1)}% within limits` };
}

export function runAllChecks(params: {
  solAmount: number;
  portfolioTotal: number;
  programId?: string;
}): GuardrailCheck[] {
  const checks: GuardrailCheck[] = [checkTradeSize(params.solAmount, params.portfolioTotal)];
  if (params.programId) checks.push(checkProgram(params.programId));
  return checks;
}
