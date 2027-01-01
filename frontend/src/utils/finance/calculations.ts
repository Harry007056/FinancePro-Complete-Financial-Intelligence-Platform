export interface CalculationResult {
  principal: number;
  interest: number;
  total: number;
  monthly?: number;
  maturity?: number;
  detail?: string;
  formula: string;
  steps: string[];
}

export type CalculatorId =
  | "emi" | "compound" | "simple" | "sip" | "fd" | "rd"
  | "inflation" | "retirement" | "eligibility" | "networth";

export function calculateEmi(principal: number, annualRate: number, years: number): CalculationResult {
  const months = years * 12;
  const monthlyRate = annualRate / 1200;
  const payment = monthlyRate === 0 ? principal / months : principal * monthlyRate * (1 + monthlyRate) ** months / ((1 + monthlyRate) ** months - 1);
  const total = payment * months;
  return { principal, interest: total - principal, total, monthly: payment, detail: `${months} monthly payments`, formula: "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)", steps: [`Monthly rate: ${annualRate}% ÷ 12 = ${(annualRate / 12).toFixed(3)}%`, `Number of payments: ${years} × 12 = ${months}`, `Monthly payment: ${payment.toFixed(2)}`, `Total interest: ${(total - principal).toFixed(2)}`] };
}

export function calculateCompound(principal: number, annualRate: number, years: number, frequency = 1): CalculationResult {
  const total = principal * (1 + annualRate / 100 / frequency) ** (frequency * years);
  return { principal, interest: total - principal, total, maturity: total, detail: `Compounded ${frequency} time${frequency === 1 ? "" : "s"} per year`, formula: "A = P × (1 + r ÷ n)ⁿᵗ", steps: [`Principal: ${principal.toFixed(2)}`, `Annual return: ${annualRate}% over ${years} years`, `Future value: ${total.toFixed(2)}`, `Growth earned: ${(total - principal).toFixed(2)}`] };
}

export function calculateSimple(principal: number, annualRate: number, years: number): CalculationResult {
  const interest = principal * annualRate * years / 100;
  return { principal, interest, total: principal + interest, maturity: principal + interest, formula: "SI = P × r × t ÷ 100", steps: [`Interest = ${principal} × ${annualRate} × ${years} ÷ 100`, `Simple interest: ${interest.toFixed(2)}`, `Total value: ${(principal + interest).toFixed(2)}`] };
}

export function calculateSip(monthly: number, annualRate: number, years: number): CalculationResult {
  const months = years * 12;
  const rate = annualRate / 1200;
  const total = rate === 0 ? monthly * months : monthly * (((1 + rate) ** months - 1) / rate) * (1 + rate);
  const principal = monthly * months;
  return { principal, interest: total - principal, total, monthly, maturity: total, detail: `${months} monthly investments`, formula: "FV = M × (((1 + i)ⁿ − 1) ÷ i) × (1 + i)", steps: [`Monthly investment: ${monthly.toFixed(2)}`, `Total invested: ${monthly} × ${months} = ${principal.toFixed(2)}`, `Estimated value: ${total.toFixed(2)}`, `Estimated growth: ${(total - principal).toFixed(2)}`] };
}

export function calculateFd(principal: number, annualRate: number, years: number, frequency = 4): CalculationResult {
  const total = principal * (1 + annualRate / 100 / frequency) ** (frequency * years);
  return { principal, interest: total - principal, total, maturity: total, formula: "A = P × (1 + r ÷ n)ⁿᵗ", steps: [`Deposit: ${principal.toFixed(2)}`, `Quarterly rate: ${(annualRate / frequency).toFixed(3)}%`, `Maturity amount: ${total.toFixed(2)}`, `Interest earned: ${(total - principal).toFixed(2)}`] };
}

export function calculateRd(monthly: number, annualRate: number, years: number): CalculationResult {
  const months = years * 12;
  const quarterlyRate = annualRate / 400;
  const monthlyRate = quarterlyRate === 0 ? 0 : (1 + quarterlyRate) ** (1 / 3) - 1;
  const total = monthlyRate === 0 ? monthly * months : monthly * (((1 + monthlyRate) ** months - 1) / monthlyRate);
  const principal = monthly * months;
  return { principal, interest: total - principal, total, monthly, maturity: total, detail: "Quarterly compounding estimate with end-of-month deposits", formula: "FV ≈ M × (((1 + q)ⁿ − 1) ÷ q), q = (1 + annual rate ÷ 4)^(1/3) − 1", steps: [`Monthly deposit: ${monthly.toFixed(2)}`, `Total deposits: ${months} × ${monthly} = ${principal.toFixed(2)}`, `Effective monthly rate equivalent to quarterly compounding: ${(monthlyRate * 100).toFixed(4)}%`, `Estimated maturity: ${total.toFixed(2)}`, `Estimated interest: ${(total - principal).toFixed(2)}`] };
}

export function calculateInflation(amount: number, annualRate: number, years: number): CalculationResult {
  const total = amount * (1 + annualRate / 100) ** years;
  return { principal: amount, interest: total - amount, total, maturity: total, formula: "Future cost = Current cost × (1 + inflation)ᵗ", steps: [`Current cost: ${amount.toFixed(2)}`, `Inflation assumption: ${annualRate}% annually for ${years} years`, `Estimated future cost: ${total.toFixed(2)}`, `Additional amount needed: ${(total - amount).toFixed(2)}`] };
}

export function calculateRetirement(monthlyExpense: number, annualRate: number, years: number, currentSavings: number): CalculationResult {
  const target = monthlyExpense * 12 * (1 + annualRate / 100) ** years * 25;
  const principal = currentSavings;
  const gap = Math.max(0, target - principal);
  return { principal, interest: 0, total: target, monthly: gap / Math.max(1, years * 12), maturity: target, detail: `Estimated gap: ${gap.toFixed(2)}`, formula: "Target corpus ≈ annual retirement expenses × 25 (illustrative rule of thumb)", steps: [`Current monthly expense: ${monthlyExpense.toFixed(2)}`, `Inflated annual expense at retirement: ${(monthlyExpense * 12 * (1 + annualRate / 100) ** years).toFixed(2)}`, `Illustrative target corpus (25×): ${target.toFixed(2)}`, `Estimated gap after current savings: ${gap.toFixed(2)}`] };
}

export function calculateEligibility(monthlyIncome: number, annualRate: number, years: number, obligations: number): CalculationResult {
  const available = Math.max(0, monthlyIncome * 0.5 - obligations);
  const months = years * 12;
  const rate = annualRate / 1200;
  const principal = rate === 0 ? available * months : available * (1 - (1 + rate) ** -months) / rate;
  return { principal, interest: 0, total: principal, monthly: available, maturity: principal, detail: "Illustrative estimate only", formula: "Estimated eligible loan = affordable EMI × (1 − (1 + r)⁻ⁿ) ÷ r", steps: [`Income-based EMI cap (50%): ${(monthlyIncome * 0.5).toFixed(2)}`, `Less existing obligations: ${obligations.toFixed(2)}`, `Estimated affordable EMI: ${available.toFixed(2)}`, `Estimated eligible principal: ${principal.toFixed(2)}`] };
}

export function calculateNetWorth(assets: number, liabilities: number): CalculationResult {
  const total = assets - liabilities;
  return { principal: assets, interest: 0, total, maturity: total, formula: "Net worth = Total assets − Total liabilities", steps: [`Total assets: ${assets.toFixed(2)}`, `Total liabilities: ${liabilities.toFixed(2)}`, `Net worth: ${total.toFixed(2)}`] };
}
