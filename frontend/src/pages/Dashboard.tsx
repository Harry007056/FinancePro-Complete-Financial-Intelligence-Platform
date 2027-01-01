import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, BadgeIndianRupee, BookOpen, BriefcaseBusiness,
  Calculator, CircleDollarSign, CreditCard, PiggyBank, Plus,
  ReceiptText, Sparkles, Target, TrendingUp, Wallet,
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts";
import { Link } from "react-router-dom";
import { PageHeading, Panel, StatCard } from "../components/common/UI";
import { formatCurrency } from "../utils/format";

const trend = [
  { month: "Jul", income: 58, expense: 34 }, { month: "Aug", income: 62, expense: 39 },
  { month: "Sep", income: 55, expense: 32 }, { month: "Oct", income: 68, expense: 42 },
  { month: "Nov", income: 64, expense: 36 }, { month: "Dec", income: 78, expense: 45 },
];
const spending = [
  { name: "Housing", value: 34, color: "#818cf8" }, { name: "Food", value: 23, color: "#22d3ee" },
  { name: "Transport", value: 16, color: "#34d399" }, { name: "Lifestyle", value: 14, color: "#fbbf24" },
  { name: "Other", value: 13, color: "#64748b" },
];
const transactions = [
  { name: "Monthly salary", category: "Income · Dec 28", amount: 78500, type: "income", icon: BriefcaseBusiness },
  { name: "Rent payment", category: "Housing · Dec 26", amount: 18000, type: "expense", icon: Wallet },
  { name: "Grocery market", category: "Food & dining · Dec 24", amount: 3240, type: "expense", icon: ReceiptText },
  { name: "Index fund SIP", category: "Investments · Dec 22", amount: 8000, type: "expense", icon: TrendingUp },
];

function Dashboard() {
  const [showDemoNotice, setShowDemoNotice] = useState(true);
  const profileName = localStorage.getItem("financepro-name") || "Alex Morgan";
  return (
    <div className="page-stack">
      <PageHeading eyebrow="DECEMBER 2026 SAMPLE" title={`Good morning, ${profileName.split(" ")[0]}`} description="Here’s an illustrative snapshot of your finances." action={<Link className="button button-primary" to="/finance"><Plus size={16} />Add transaction</Link>} />
      {showDemoNotice && <div className="demo-notice"><span className="demo-spark"><Sparkles size={14} /></span><span><strong>Demo workspace</strong> — These figures are illustrative; manage demo transactions in Personal finance.</span><button onClick={() => setShowDemoNotice(false)}>Got it</button></div>}
      <div className="stats-grid">
        <StatCard label="Total balance" value={formatCurrency(248650)} change="+8.2%" icon={Wallet} tone="violet" footnote="compared with May" />
        <StatCard label="Monthly income" value={formatCurrency(78500)} change="+4.1%" icon={TrendingUp} tone="cyan" footnote="compared with May" />
        <StatCard label="Monthly expenses" value={formatCurrency(42680)} change="−2.6%" icon={CreditCard} tone="amber" footnote="compared with May" />
        <StatCard label="Savings rate" value="45.6%" change="+3.8%" icon={PiggyBank} tone="green" footnote="of monthly income" />
      </div>
      <div className="dashboard-grid">
        <Panel title="Cash flow" subtitle="Income and expenses over the last 6 months" className="cashflow-panel" action={<Link className="text-action" to="/finance">View report <ArrowRight size={14} /></Link>}>
          <div className="chart-legend"><span><i className="legend-dot income-dot" />Income</span><span><i className="legend-dot expense-dot" />Expenses</span><strong>Net savings <b>{formatCurrency(35820)}</b></strong></div>
          <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trend} margin={{ top: 8, right: 5, left: -18, bottom: 0 }}>
            <defs><linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#818cf8" stopOpacity={0.3} /><stop offset="95%" stopColor="#818cf8" stopOpacity={0} /></linearGradient><linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#22d3ee" stopOpacity={0.2} /><stop offset="95%" stopColor="#22d3ee" stopOpacity={0} /></linearGradient></defs>
            <CartesianGrid stroke="var(--chart-grid)" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 12 }} dy={10} /><YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} tickFormatter={(value: number) => `₹${value}k`} /><Tooltip formatter={(value) => formatCurrency(Number(value) * 1000)} /><Area type="monotone" dataKey="income" name="Income" stroke="#818cf8" strokeWidth={2.5} fill="url(#incomeFill)" /><Area type="monotone" dataKey="expense" name="Expenses" stroke="#22d3ee" strokeWidth={2.5} fill="url(#expenseFill)" />
          </AreaChart></ResponsiveContainer></div>
        </Panel>
        <Panel title="Spending breakdown" subtitle="Your expense categories this month">
          <div className="spending-chart">
            <ResponsiveContainer width="100%" height={180}><PieChart><Pie data={spending} innerRadius={58} outerRadius={78} paddingAngle={4} dataKey="value" stroke="none">{spending.map((entry) => <Cell key={entry.name} fill={entry.color} />)}</Pie><Tooltip formatter={(value) => [`${value}%`, "Share"]} /></PieChart></ResponsiveContainer>
            <div className="donut-center"><strong>{formatCurrency(42680)}</strong><span>Total spent</span></div>
          </div>
          <div className="category-list">{spending.map((item) => <div className="category-row" key={item.name}><span><i style={{ background: item.color }} />{item.name}</span><strong>{item.value}%</strong></div>)}</div>
        </Panel>
      </div>
      <div className="dashboard-grid bottom-grid">
        <Panel title="Recent transactions" subtitle="Your latest money movement" action={<Link className="text-action" to="/finance">See all <ArrowRight size={14} /></Link>}>
          <div className="transaction-list">{transactions.map(({ name, category, amount, type, icon: Icon }) => <div className="transaction-row" key={name}><span className={`transaction-icon ${type}`}><Icon size={17} /></span><span className="transaction-description"><strong>{name}</strong><small>{category}</small></span><strong className={type === "income" ? "positive" : ""}>{type === "income" ? "+" : "−"}{formatCurrency(amount)}</strong></div>)}</div>
        </Panel>
        <Panel title="Your goals" subtitle="You're making steady progress" action={<button className="text-action" onClick={() => window.location.assign("/finance")}>Manage <ArrowRight size={14} /></button>}>
          <div className="goal-row"><span className="goal-icon"><Target size={17} /></span><div className="goal-content"><div className="goal-title"><strong>Emergency fund</strong><span>68%</span></div><div className="progress-track"><i style={{ width: "68%" }} /></div><small>{formatCurrency(136000)} <span>of {formatCurrency(200000)}</span></small></div></div>
          <div className="goal-row"><span className="goal-icon cyan"><BadgeIndianRupee size={17} /></span><div className="goal-content"><div className="goal-title"><strong>New home</strong><span>32%</span></div><div className="progress-track cyan-track"><i style={{ width: "32%" }} /></div><small>{formatCurrency(640000)} <span>of {formatCurrency(2000000)}</span></small></div></div>
          <div className="insight-card"><span><Sparkles size={16} /></span><div><strong>A little insight</strong><p>At your current pace, your emergency fund could reach its goal in about 8 months.</p></div></div>
        </Panel>
      </div>
      <Panel title="Quick access" subtitle="Tools to help with your next decision">
        <div className="quick-access">
          <Link to="/calculators" className="quick-link"><span className="quick-icon"><Calculator size={18} /></span><span><strong>Financial calculators</strong><small>Estimate, compare, plan</small></span><ArrowUpRight size={16} /></Link>
          <Link to="/assistant" className="quick-link"><span className="quick-icon cyan"><Sparkles size={18} /></span><span><strong>Ask the assistant</strong><small>Get finance concepts explained</small></span><ArrowUpRight size={16} /></Link>
          <Link to="/education" className="quick-link"><span className="quick-icon green"><BookOpen size={18} /></span><span><strong>Learn something new</strong><small>Short, practical lessons</small></span><ArrowUpRight size={16} /></Link>
          <Link to="/finance" className="quick-link"><span className="quick-icon amber"><CircleDollarSign size={18} /></span><span><strong>Review your budget</strong><small>See where your money goes</small></span><ArrowUpRight size={16} /></Link>
        </div>
      </Panel>
    </div>
  );
}

export default Dashboard;
