import { useState } from "react";
import { ArrowRight, Calculator as CalculatorIcon, Check, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import { PageHeading, Panel } from "../components/common/UI";
import { formatCurrency } from "../utils/format";
import {
  calculateCompound, calculateEligibility, calculateEmi, calculateFd,
  calculateInflation, calculateNetWorth, calculateRd, calculateRetirement,
  calculateSimple, calculateSip,
  type CalculationResult, type CalculatorId,
} from "../utils/finance/calculations";

interface FieldDefinition {
  key: string;
  label: string;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
}
interface CalculatorDefinition {
  id: CalculatorId;
  name: string;
  description: string;
  icon: string;
  fields: FieldDefinition[];
}
const money: FieldDefinition = { key: "amount", label: "Initial amount", prefix: "₹", min: 1, max: 1_000_000_000_000, step: 1000 };
const rate: FieldDefinition = { key: "rate", label: "Annual interest rate", suffix: "%", min: 0, max: 100, step: 0.1 };
const duration: FieldDefinition = { key: "years", label: "Investment period", suffix: "years", min: 1, max: 100, step: 1 };
const definitions: CalculatorDefinition[] = [
  { id: "emi", name: "EMI calculator", description: "Estimate monthly loan repayments.", icon: "⌂", fields: [{ ...money, label: "Loan amount" }, { ...rate, label: "Annual interest rate" }, { ...duration, label: "Loan tenure" }] },
  { id: "compound", name: "Compound interest", description: "See how your investment may grow over time.", icon: "↗", fields: [money, rate, duration, { key: "frequency", label: "Compounds per year", min: 1, max: 365, step: 1 }] },
  { id: "simple", name: "Simple interest", description: "Calculate straightforward interest earnings.", icon: "%", fields: [money, rate, duration] },
  { id: "sip", name: "SIP calculator", description: "Project a regular monthly investment.", icon: "◷", fields: [{ key: "monthly", label: "Monthly investment", prefix: "₹", min: 1, max: 1_000_000_000_000, step: 500 }, rate, duration] },
  { id: "fd", name: "FD calculator", description: "Estimate a fixed deposit maturity value.", icon: "▣", fields: [{ ...money, label: "Deposit amount" }, rate, duration] },
  { id: "rd", name: "RD calculator", description: "Estimate returns from recurring deposits.", icon: "＋", fields: [{ key: "monthly", label: "Monthly deposit", prefix: "₹", min: 1, max: 1_000_000_000_000, step: 500 }, rate, duration] },
  { id: "inflation", name: "Inflation calculator", description: "Understand the future cost of today's money.", icon: "◌", fields: [{ ...money, label: "Current cost" }, { ...rate, label: "Estimated annual inflation" }, duration] },
  { id: "retirement", name: "Retirement planner", description: "Get a starting estimate for your retirement corpus.", icon: "◎", fields: [{ key: "expenses", label: "Current monthly expenses", prefix: "₹", min: 1, max: 1_000_000_000_000, step: 1000 }, { ...rate, label: "Estimated annual inflation" }, { ...duration, label: "Years until retirement" }, { key: "currentSavings", label: "Current retirement savings", prefix: "₹", min: 0, max: 1_000_000_000_000, step: 5000 }] },
  { id: "eligibility", name: "Loan eligibility", description: "Estimate an affordable loan using your income.", icon: "✓", fields: [{ key: "income", label: "Monthly take-home income", prefix: "₹", min: 1, max: 1_000_000_000_000, step: 1000 }, { ...rate, label: "Annual interest rate" }, { ...duration, label: "Loan tenure" }, { key: "obligations", label: "Existing monthly EMIs", prefix: "₹", min: 0, max: 1_000_000_000_000, step: 1000 }] },
  { id: "networth", name: "Net worth", description: "Get a snapshot of assets minus liabilities.", icon: "◇", fields: [{ key: "assets", label: "Total assets", prefix: "₹", min: 0, max: 1_000_000_000_000, step: 5000 }, { key: "liabilities", label: "Total liabilities", prefix: "₹", min: 0, max: 1_000_000_000_000, step: 5000 }] },
];
const defaults: Record<string, number> = { amount: 1000000, rate: 8.5, years: 10, frequency: 4, monthly: 10000, expenses: 45000, currentSavings: 500000, income: 80000, obligations: 10000, assets: 2500000, liabilities: 650000 };

function runCalculation(id: CalculatorId, values: Record<string, number>): CalculationResult {
  const amount = values.amount ?? 0;
  const interest = values.rate ?? 0;
  const years = values.years ?? 1;
  switch (id) {
    case "emi": return calculateEmi(amount, interest, years);
    case "compound": return calculateCompound(amount, interest, years, values.frequency);
    case "simple": return calculateSimple(amount, interest, years);
    case "sip": return calculateSip(values.monthly, interest, years);
    case "fd": return calculateFd(amount, interest, years);
    case "rd": return calculateRd(values.monthly, interest, years);
    case "inflation": return calculateInflation(amount, interest, years);
    case "retirement": return calculateRetirement(values.expenses, interest, years, values.currentSavings);
    case "eligibility": return calculateEligibility(values.income, interest, years, values.obligations);
    case "networth": return calculateNetWorth(values.assets, values.liabilities);
  }
}

function Calculators() {
  const [selected, setSelected] = useState<CalculatorDefinition>(definitions[0]);
  const [inputs, setInputs] = useState<Record<string, number>>(defaults);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [validation, setValidation] = useState("");
  const [calculationCount, setCalculationCount] = useState(0);

  function choose(item: CalculatorDefinition) {
    setSelected(item);
    setResult(null);
    setValidation("");
  }
  function calculate() {
    const invalid = selected.fields.find((field) => !Number.isFinite(inputs[field.key]) || inputs[field.key] < (field.min ?? 0) || (field.max !== undefined && inputs[field.key] > field.max));
    if (invalid) {
      const minimum = invalid.min ? `at least ${invalid.min}` : "zero or greater";
      const maximum = invalid.max === undefined ? "" : ` and no more than ${invalid.max}`;
      setValidation(`${invalid.label} must be ${minimum}${maximum}.`);
      setResult(null);
      return;
    }
    const nonInteger = selected.fields.find((field) => field.step === 1 && !Number.isInteger(inputs[field.key]));
    if (nonInteger) {
      setValidation(`${nonInteger.label} must be a whole number.`);
      setResult(null);
      return;
    }
    if (inputs.rate > 100) {
      setValidation("Please enter an annual rate of 100% or less.");
      setResult(null);
      return;
    }
    setValidation("");
    setResult(runCalculation(selected.id, inputs));
    setCalculationCount((count) => count + 1);
  }
  function reset() {
    setInputs(defaults);
    setResult(null);
    setValidation("");
  }

  return (
    <div className="page-stack">
      <PageHeading eyebrow="PLAN WITH CONFIDENCE" title="Financial calculators" description="Explore clear, practical estimates for your next financial decision." />
      <div className="calculator-grid">
        <aside className="calculator-menu panel">
          <div className="calculator-menu-head"><div><h2>All calculators</h2><p>Pick a tool to get started</p></div><span className="calculator-count">{definitions.length}</span></div>
          <div className="calculator-options">{definitions.map((item) => <button key={item.id} className={`calculator-option${item.id === selected.id ? " selected" : ""}`} onClick={() => choose(item)}><span className={`calc-option-icon ${item.id}`}>{item.icon}</span><span><strong>{item.name}</strong><small>{item.description}</small></span><ArrowRight size={15} /></button>)}</div>
        </aside>
        <div className="calculator-workspace">
          <Panel title={selected.name} subtitle={selected.description} className="calculator-form-panel" action={<span className="secure-label"><ShieldCheck size={14} /> On-device calculation</span>}>
            <div className="calculator-fields">{selected.fields.map((field) => <label className="field-group" key={field.key}><span>{field.label}</span><div className="input-with-affix">{field.prefix && <span className="input-prefix">{field.prefix}</span>}<input type="number" min={field.min ?? 0} max={field.max} step={field.step ?? "any"} value={inputs[field.key]} onChange={(event) => setInputs({ ...inputs, [field.key]: Number(event.target.value) })} />{field.suffix && <span className="input-suffix">{field.suffix}</span>}</div></label>)}</div>
            {validation && <p className="form-error" role="alert">{validation}</p>}
            <div className="calculator-actions"><button className="button button-primary" onClick={calculate}><CalculatorIcon size={16} />Calculate</button><button className="button button-secondary" onClick={reset}><RotateCcw size={15} />Reset</button></div>
          </Panel>
          {result ? <div className="result-panel panel" key={`${selected.id}-${calculationCount}`}>
            <div className="result-title"><span className="result-check"><Check size={16} /></span><div><h2>Your estimate</h2><p>Based on the values you entered · Illustrative, not guaranteed</p></div></div>
            <div className="result-highlight"><span>{selected.id === "emi" ? "Estimated monthly payment" : selected.id === "eligibility" ? "Estimated eligible loan" : selected.id === "networth" ? "Estimated net worth" : "Estimated total value"}</span><strong>{formatCurrency(selected.id === "emi" ? result.monthly ?? 0 : result.total)}</strong>{result.detail && <small>{result.detail}</small>}</div>
            {selected.id !== "networth" && <div className="result-bars"><div className="result-bar-row"><span>Principal / invested</span><strong>{formatCurrency(result.principal)}</strong></div><div className="result-track"><i style={{ width: `${Math.max(3, result.principal / Math.max(1, result.total) * 100)}%` }} /></div><div className="result-bar-row"><span>{selected.id === "emi" ? "Total interest" : "Estimated interest / growth"}</span><strong>{formatCurrency(result.interest)}</strong></div><div className="result-track interest-track"><i style={{ width: `${Math.max(3, result.interest / Math.max(1, result.total) * 100)}%` }} /></div></div>}
            <div className="result-breakdown"><h3>Calculation breakdown</h3><ol>{result.steps.map((step) => <li key={step}>{step}</li>)}</ol><div className="formula-box"><strong>Formula</strong><code>{result.formula}</code></div></div>
            <div className="calculator-tip"><Sparkles size={16} /><p>Use this estimate as a starting point. Actual rates, fees, tax, and product terms can change your final result.</p></div>
          </div> : <div className="calculator-empty panel"><span><CalculatorIcon size={23} /></span><h3>Your results will appear here</h3><p>Enter your details and calculate to see a breakdown, formula, and practical context.</p></div>}
          <p className="calculator-disclaimer">Estimates are for educational purposes and do not constitute financial advice or an offer of credit.</p>
        </div>
      </div>
    </div>
  );
}

export default Calculators;
