import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowDownRight, ArrowUpRight, CreditCard, Edit2, Plus, Search, Trash2, Wallet } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Badge, PageHeading, Panel, StatCard } from "../components/common/UI";
import { formatCurrency } from "../utils/format";

const transactionSchema = z.object({
  description: z.string().trim().min(2, "Enter at least 2 characters.").max(60, "Keep the name under 60 characters."),
  category: z.string().min(1, "Choose a category."),
  type: z.enum(["income", "expense"]),
  amount: z.coerce.number().positive("Amount must be greater than zero."),
  date: z.string().min(1, "Choose a date."),
});
type TransactionInput = z.input<typeof transactionSchema>;
type TransactionForm = z.output<typeof transactionSchema>;
interface Transaction extends TransactionForm { id: string }

const sampleTransactions: Transaction[] = [
  { id: "tx1", description: "Monthly salary", category: "Salary", type: "income", amount: 78500, date: "2026-12-28" },
  { id: "tx2", description: "Rent payment", category: "Housing", type: "expense", amount: 18000, date: "2026-12-26" },
  { id: "tx3", description: "Grocery market", category: "Food & dining", type: "expense", amount: 3240, date: "2026-12-24" },
  { id: "tx4", description: "Index fund SIP", category: "Investment", type: "expense", amount: 8000, date: "2026-12-22" },
  { id: "tx5", description: "Freelance design", category: "Other income", type: "income", amount: 12000, date: "2026-12-18" },
  { id: "tx6", description: "Electricity bill", category: "Utilities", type: "expense", amount: 1850, date: "2026-12-16" },
];
const categories = ["Salary", "Other income", "Housing", "Food & dining", "Transport", "Utilities", "Healthcare", "Shopping", "Investment", "Entertainment", "Other"];
const budgetData = [
  { name: "Housing", spent: 18000, limit: 22000, color: "violet" },
  { name: "Food & dining", spent: 7240, limit: 10000, color: "cyan" },
  { name: "Transport", spent: 3900, limit: 6000, color: "green" },
  { name: "Lifestyle", spent: 5100, limit: 8000, color: "amber" },
];

function isTransaction(value: unknown): value is Transaction {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === "string"
    && typeof item.description === "string"
    && typeof item.category === "string"
    && (item.type === "income" || item.type === "expense")
    && typeof item.amount === "number"
    && Number.isFinite(item.amount)
    && typeof item.date === "string";
}

function readTransactions(): Transaction[] {
  try {
    const saved = localStorage.getItem("financepro-transactions");
    if (!saved) return sampleTransactions;
    const parsed: unknown = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.every(isTransaction)) return parsed;
    return sampleTransactions;
  } catch (error) {
    console.error("Could not read saved demo transactions.", error);
    return sampleTransactions;
  }
}

function PersonalFinance() {
  const [transactions, setTransactions] = useState<Transaction[]>(readTransactions);
  const [filter, setFilter] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<TransactionInput, unknown, TransactionForm>({
    resolver: zodResolver(transactionSchema),
    defaultValues: { description: "", category: "", type: "expense", amount: 0, date: new Date().toISOString().slice(0, 10) },
  });

  useEffect(() => { localStorage.setItem("financepro-transactions", JSON.stringify(transactions)); }, [transactions]);
  const totals = useMemo(() => transactions.reduce((sum, transaction) => {
    sum[transaction.type] += transaction.amount;
    return sum;
  }, { income: 0, expense: 0 }), [transactions]);
  const visible = transactions.filter((transaction) => `${transaction.description} ${transaction.category}`.toLowerCase().includes(filter.toLowerCase()));

  function openNew() {
    setEditingId(null);
    reset({ description: "", category: "", type: "expense", amount: 0, date: new Date().toISOString().slice(0, 10) });
    setShowForm(true);
  }
  function edit(transaction: Transaction) {
    setEditingId(transaction.id);
    reset(transaction);
    setShowForm(true);
  }
  function save(values: TransactionForm) {
    if (editingId) setTransactions((current) => current.map((item) => item.id === editingId ? { ...values, id: editingId } : item));
    else setTransactions((current) => [{ ...values, id: `tx-${Date.now()}` }, ...current]);
    setShowForm(false);
    setEditingId(null);
  }
  function remove(id: string) {
    setTransactions((current) => current.filter((item) => item.id !== id));
  }

  return (
    <div className="page-stack">
      <PageHeading eyebrow="YOUR MONEY, AT A GLANCE" title="Personal finance" description="Keep your income, spending, and savings goals in one place." action={<button className="button button-primary" onClick={openNew}><Plus size={16} />Add transaction</button>} />
      <div className="demo-notice"><span className="demo-spark"><span>i</span></span><span><strong>Illustrative demo data.</strong> Transactions you add are saved in this browser only.</span></div>
      <div className="stats-grid">
        <StatCard label="Income this month" value={formatCurrency(totals.income)} change="+4.1%" icon={ArrowDownRight} tone="green" />
        <StatCard label="Expenses this month" value={formatCurrency(totals.expense)} change="−2.6%" icon={ArrowUpRight} tone="amber" />
        <StatCard label="Available to save" value={formatCurrency(totals.income - totals.expense)} icon={Wallet} tone="violet" footnote="income less expenses" />
        <StatCard label="Active budgets" value="4 categories" icon={CreditCard} tone="cyan" footnote="monthly plan" />
      </div>
      <div className="dashboard-grid bottom-grid">
        <Panel title="Monthly budgets" subtitle="A simple guide for this month's spending">
          <div className="budget-list">{budgetData.map((item) => <div className="budget-item" key={item.name}><div className="budget-head"><span>{item.name}</span><strong>{formatCurrency(item.spent)} <small>of {formatCurrency(item.limit)}</small></strong></div><div className={`progress-track ${item.color}-track`}><i style={{ width: `${Math.min(item.spent / item.limit * 100, 100)}%` }} /></div><small className="budget-remaining">{formatCurrency(Math.max(0, item.limit - item.spent))} remaining</small></div>)}</div>
        </Panel>
        <Panel title="Savings goals" subtitle="Progress toward what matters">
          <div className="goal-row"><span className="goal-icon"><span>⌂</span></span><div className="goal-content"><div className="goal-title"><strong>Emergency fund</strong><span>68%</span></div><div className="progress-track"><i style={{ width: "68%" }} /></div><small>{formatCurrency(136000)} <span>of {formatCurrency(200000)}</span></small></div></div>
          <div className="goal-row"><span className="goal-icon cyan"><span>✧</span></span><div className="goal-content"><div className="goal-title"><strong>New home</strong><span>32%</span></div><div className="progress-track cyan-track"><i style={{ width: "32%" }} /></div><small>{formatCurrency(640000)} <span>of {formatCurrency(2000000)}</span></small></div></div>
          <p className="goal-note">Goals are illustrative. Edit your plan as your priorities change.</p>
        </Panel>
      </div>
      <Panel title="Transaction history" subtitle={`${transactions.length} demo transactions`} action={<label className="transaction-search"><Search size={15} /><input aria-label="Filter transactions" placeholder="Filter transactions" value={filter} onChange={(event) => setFilter(event.target.value)} /></label>}>
        {visible.length ? <div className="table-scroll"><table className="finance-table"><thead><tr><th>Transaction</th><th>Category</th><th>Date</th><th>Type</th><th className="align-right">Amount</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{visible.map((transaction) => <tr key={transaction.id}><td className="transaction-name"><span className={`transaction-icon ${transaction.type}`}><Wallet size={16} /></span><strong>{transaction.description}</strong></td><td>{transaction.category}</td><td>{new Date(`${transaction.date}T12:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</td><td><Badge tone={transaction.type === "income" ? "success" : "warning"}>{transaction.type}</Badge></td><td className={`align-right amount-cell ${transaction.type === "income" ? "positive" : ""}`}>{transaction.type === "income" ? "+" : "−"}{formatCurrency(transaction.amount)}</td><td><span className="table-actions"><button aria-label={`Edit ${transaction.description}`} onClick={() => edit(transaction)}><Edit2 size={15} /></button><button aria-label={`Delete ${transaction.description}`} onClick={() => remove(transaction.id)}><Trash2 size={15} /></button></span></td></tr>)}</tbody></table></div> : <div className="empty-table"><strong>No matching transactions</strong><p>Try another search or add a new transaction.</p></div>}
      </Panel>
      {showForm && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowForm(false); }}><div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="transaction-form-title"><div className="modal-head"><div><h2 id="transaction-form-title">{editingId ? "Edit transaction" : "Add a transaction"}</h2><p>Changes stay on this device.</p></div><button className="icon-button compact" aria-label="Close form" onClick={() => setShowForm(false)}>×</button></div><form className="transaction-form" onSubmit={handleSubmit(save)} noValidate>
        <label className="field-group"><span>Description</span><input className="text-input" placeholder="e.g. Monthly salary" {...register("description")} />{errors.description && <small className="form-error">{errors.description.message}</small>}</label>
        <div className="form-columns"><label className="field-group"><span>Type</span><select className="text-input" {...register("type")}><option value="expense">Expense</option><option value="income">Income</option></select></label><label className="field-group"><span>Category</span><select className="text-input" {...register("category")}><option value="">Choose category</option>{categories.map((category) => <option key={category} value={category}>{category}</option>)}</select>{errors.category && <small className="form-error">{errors.category.message}</small>}</label></div>
        <div className="form-columns"><label className="field-group"><span>Amount (₹)</span><input className="text-input" type="number" min="1" step="0.01" {...register("amount")} />{errors.amount && <small className="form-error">{errors.amount.message}</small>}</label><label className="field-group"><span>Date</span><input className="text-input" type="date" {...register("date")} />{errors.date && <small className="form-error">{errors.date.message}</small>}</label></div>
        <div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className="button button-primary">{editingId ? "Save changes" : "Add transaction"}</button></div>
      </form></div></div>}
    </div>
  );
}

export default PersonalFinance;
