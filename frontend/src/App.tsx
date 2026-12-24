
import { useState } from "react";
import type { LucideIcon } from "lucide-react";

import {
  LayoutDashboard,
  GraduationCap,
  Wallet,
  Calculator,
  TrendingUp,
  BriefcaseBusiness,
  Settings,
  Bell,
  Search,
  ArrowUpRight,
  IndianRupee,
  PiggyBank,
  Target,
  Sparkles,
  ChevronDown,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// ==============================
// FINANCIAL SAMPLE DATA
// ==============================

const chartData = [
  { month: "Jan", income: 8000, expense: 5000 },
  { month: "Feb", income: 9500, expense: 6200 },
  { month: "Mar", income: 9000, expense: 5800 },
  { month: "Apr", income: 12000, expense: 7000 },
  { month: "May", income: 11000, expense: 6500 },
  { month: "Jun", income: 14000, expense: 8500 },
];

// ==============================
// NAVIGATION
// ==============================

const navigation: { name: string; icon: LucideIcon }[] = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Learn Finance", icon: GraduationCap },
  { name: "My Wallet", icon: Wallet },
  { name: "Calculators", icon: Calculator },
  { name: "Investments", icon: TrendingUp },
  { name: "Business Finance", icon: BriefcaseBusiness },
];

// ==============================
// TYPES
// ==============================

type FinanceSummaryCardProps = {
  title: string;
  amount: string;
  change: string;
  icon: LucideIcon;
  color: "emerald" | "cyan" | "rose" | "amber";
};

// ==============================
// MAIN APP
// ==============================

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="min-h-screen bg-[#080F1C] text-[#F8FAFC] md:flex">

      {/* SIDEBAR */}

      <aside className="w-full border-b border-white/10 bg-[#101B2D] p-5 md:min-h-screen md:w-64 md:shrink-0 md:border-b-0 md:border-r">

        {/* BRAND */}

        <div className="mb-9 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16A37A]">
            <TrendingUp size={23} />
          </div>

          <div>
            <h1 className="text-xl font-bold">
              Finance<span className="text-[#16A37A]">Pro</span>
            </h1>
            <p className="text-xs text-slate-500">
              Financial Intelligence
            </p>
          </div>
        </div>

        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Main Menu
        </p>

        {/* NAVIGATION */}

        <nav className="grid grid-cols-2 gap-2 md:grid-cols-1">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => setActivePage(item.name)}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                  activePage === item.name
                    ? "bg-[#16A37A] text-white shadow-lg shadow-emerald-900/20"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* AI TUTOR */}

        <div className="mt-8 hidden rounded-2xl border border-[#16A37A]/20 bg-[#16A37A]/10 p-4 md:block">
          <Sparkles className="mb-3 text-[#16A37A]" size={22} />

          <h3 className="font-semibold">AI Finance Tutor</h3>

          <p className="mt-2 text-xs leading-5 text-slate-400">
            Your personal assistant for learning finance.
          </p>

          <button
            onClick={() => setActivePage("AI Assistant")}
            className="mt-4 w-full rounded-lg bg-[#16A37A] py-2 text-sm font-medium text-white hover:bg-[#128563]"
          >
            Explore AI
          </button>
        </div>

        {/* SETTINGS */}

        <button
          onClick={() => setActivePage("Settings")}
          className="mt-6 hidden items-center gap-3 text-sm text-slate-400 hover:text-white md:flex"
        >
          <Settings size={19} />
          Settings
        </button>

      </aside>

      {/* MAIN CONTENT */}

      <main className="min-w-0 flex-1 p-5 md:p-8">

        {/* HEADER */}

        <header className="mb-9 flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="text-sm text-slate-400">
              FinancePro Dashboard
            </p>

            <h2 className="mt-1 text-2xl font-bold md:text-3xl">
              {activePage === "Dashboard"
                ? "Financial Overview"
                : activePage}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Welcome back! Here's your financial snapshot.
            </p>
          </div>

          <div className="flex items-center gap-3">

            <button
              aria-label="Search"
              className="rounded-xl border border-white/10 p-3 text-slate-400 hover:bg-white/5"
            >
              <Search size={19} />
            </button>

            <button
              aria-label="Notifications"
              className="rounded-xl border border-white/10 p-3 text-slate-400 hover:bg-white/5"
            >
              <Bell size={19} />
            </button>

            <button className="flex items-center gap-2 rounded-xl border border-white/10 p-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#16A37A] font-semibold">
                S
              </div>

              <span className="hidden text-sm sm:block">
                Student
              </span>

              <ChevronDown size={15} />
            </button>

          </div>
        </header>

        {/* DEMO NOTICE */}

        <div className="mb-6 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-xs text-amber-300">
          Demo dashboard — all financial figures below are sample data,
          not real account information.
        </div>

        {/* FINANCIAL SUMMARY */}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <FinanceSummaryCard
            title="Total Balance"
            amount="₹24,500"
            change="Sample balance"
            icon={IndianRupee}
            color="emerald"
          />

          <FinanceSummaryCard
            title="Monthly Income"
            amount="₹15,000"
            change="Sample income"
            icon={TrendingUp}
            color="cyan"
          />

          <FinanceSummaryCard
            title="Monthly Expenses"
            amount="₹8,500"
            change="Sample expenses"
            icon={Wallet}
            color="rose"
          />

          <FinanceSummaryCard
            title="Savings"
            amount="₹6,500"
            change="Sample savings"
            icon={PiggyBank}
            color="amber"
          />

        </section>

        {/* CHARTS */}

        <section className="mt-7 grid grid-cols-1 gap-5 xl:grid-cols-3">

          {/* FINANCIAL ACTIVITY */}

          <div className="rounded-2xl border border-white/10 bg-[#101B2D] p-5 xl:col-span-2">

            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">

              <div>
                <h3 className="font-semibold">
                  Financial Activity
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Sample income and expenses
                </p>
              </div>

              <button className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400">
                Last 6 months
              </button>

            </div>

            <div className="h-72 w-full">

              <ResponsiveContainer width="100%" height="100%">

                <AreaChart data={chartData}>

                  <defs>

                    <linearGradient
                      id="incomeGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#16A37A" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#16A37A" stopOpacity={0} />
                    </linearGradient>

                    <linearGradient
                      id="expenseGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#E05252" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#E05252" stopOpacity={0} />
                    </linearGradient>

                  </defs>

                  <CartesianGrid
                    stroke="#253449"
                    strokeDasharray="4 4"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="month"
                    stroke="#64748B"
                    tickLine={false}
                    axisLine={false}
                  />

                  <YAxis
                    stroke="#64748B"
                    tickLine={false}
                    axisLine={false}
                  />

                  <Tooltip
                    contentStyle={{
                      background: "#101B2D",
                      border: "1px solid #253449",
                      borderRadius: "12px",
                      color: "#fff",
                    }}
                    formatter={(value) => [
                      `₹${Number(value).toLocaleString("en-IN")}`,
                    ]}
                  />

                  <Area
                    type="monotone"
                    dataKey="income"
                    name="Income"
                    stroke="#16A37A"
                    fill="url(#incomeGradient)"
                    strokeWidth={2}
                  />

                  <Area
                    type="monotone"
                    dataKey="expense"
                    name="Expenses"
                    stroke="#E05252"
                    fill="url(#expenseGradient)"
                    strokeWidth={2}
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>

            <div className="mt-4 flex gap-6 text-xs">

              <span className="flex items-center gap-2 text-slate-400">
                <span className="h-2 w-2 rounded-full bg-[#16A37A]" />
                Income
              </span>

              <span className="flex items-center gap-2 text-slate-400">
                <span className="h-2 w-2 rounded-full bg-[#E05252]" />
                Expenses
              </span>

            </div>

          </div>

          {/* SAVINGS GOAL */}

          <div className="rounded-2xl border border-white/10 bg-[#101B2D] p-5">

            <div className="flex items-center gap-2">
              <Target className="text-[#16A37A]" size={20} />

              <h3 className="font-semibold">
                Savings Goal
              </h3>
            </div>

            <p className="mt-7 text-sm text-slate-400">
              New Laptop
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              ₹15,000
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Target: ₹30,000
            </p>

            <div className="mt-7 h-2 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-1/2 rounded-full bg-[#16A37A]" />
            </div>

            <div className="mt-3 flex justify-between text-xs">
              <span className="text-[#16A37A]">
                50% completed
              </span>

              <span className="text-slate-500">
                ₹15,000 left
              </span>
            </div>

            <button
              onClick={() => setActivePage("My Wallet")}
              className="mt-8 w-full rounded-xl border border-[#16A37A]/30 py-3 text-sm text-[#16A37A] hover:bg-[#16A37A]/10"
            >
              View Savings Goals
            </button>

          </div>

        </section>

        {/* AI ASSISTANT */}

        <section className="mt-7 rounded-2xl border border-[#16A37A]/20 bg-gradient-to-r from-[#16A37A]/15 to-[#35B6D4]/5 p-6">

          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">

            <div>

              <div className="flex items-center gap-2 text-[#16A37A]">
                <Sparkles size={20} />

                <span className="text-sm font-semibold">
                  FinancePro AI
                </span>
              </div>

              <h3 className="mt-3 text-xl font-bold">
                Understand your money better.
              </h3>

              <p className="mt-2 max-w-xl text-sm text-slate-400">
                Your AI financial assistant will help you learn,
                analyse expenses and understand financial concepts.
              </p>

            </div>

            <button
              onClick={() => setActivePage("AI Assistant")}
              className="rounded-xl bg-[#16A37A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#128563]"
            >
              AI Assistant
              <ArrowUpRight className="ml-2 inline" size={16} />
            </button>

          </div>

        </section>

        {/* FOOTER */}

        <footer className="mt-10 border-t border-white/10 pt-5 text-center text-xs text-slate-600">
          FinancePro © 2026 · Financial Intelligence Platform
        </footer>

      </main>

    </div>
  );
}

// ==============================
// REUSABLE FINANCIAL SUMMARY CARD
// ==============================

function FinanceSummaryCard({
  title,
  amount,
  change,
  icon: Icon,
  color,
}: FinanceSummaryCardProps) {

  const colors = {
    emerald: "bg-[#16A37A]/10 text-[#16A37A]",
    cyan: "bg-[#35B6D4]/10 text-[#35B6D4]",
    rose: "bg-[#E05252]/10 text-[#E05252]",
    amber: "bg-[#E9B44C]/10 text-[#E9B44C]",
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#101B2D] p-5 transition hover:border-[#16A37A]/30">

      <div className="flex items-center justify-between">

        <p className="text-sm text-slate-400">
          {title}
        </p>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={20} />
        </div>

      </div>

      <h2 className="mt-5 text-2xl font-bold">
        {amount}
      </h2>

      <p className="mt-2 text-xs text-slate-500">
        {change}
      </p>

    </div>
  );
}

export default App;
