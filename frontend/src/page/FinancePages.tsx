
import type { ReactNode, ElementType } from "react";

import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  TrendingUp,
  CreditCard,
  PiggyBank,
  ArrowRight,
  CircleDollarSign,
  Target,
  ChartNoAxesCombined,
  BookOpen,
  Settings,
  Receipt,
  GraduationCap,
  Plus,
  CalendarDays,
  ChevronDown,
} from "lucide-react";

interface FinancePagesProps {
  activePage: string;
}

// --------------------------------------------------
// SAMPLE DATA
// --------------------------------------------------

const transactions = [
  {
    id: 1,
    name: "Monthly Salary",
    category: "Income",
    date: "Dec 29, 2026",
    amount: 45000,
    type: "income",
    icon: Wallet,
  },
  {
    id: 2,
    name: "Grocery Shopping",
    category: "Food & Grocery",
    date: "Dec 28, 2026",
    amount: 2450,
    type: "expense",
    icon: Receipt,
  },
  {
    id: 3,
    name: "Netflix Subscription",
    category: "Entertainment",
    date: "Dec 27, 2026",
    amount: 649,
    type: "expense",
    icon: CreditCard,
  },
  {
    id: 4,
    name: "Freelance Project",
    category: "Additional Income",
    date: "Dec 26, 2026",
    amount: 8500,
    type: "income",
    icon: TrendingUp,
  },
  {
    id: 5,
    name: "Electricity Bill",
    category: "Utilities",
    date: "Dec 25, 2026",
    amount: 1800,
    type: "expense",
    icon: CircleDollarSign,
  },
];

const weeklyData = [
  { day: "Mon", income: 70, expense: 35 },
  { day: "Tue", income: 55, expense: 45 },
  { day: "Wed", income: 85, expense: 30 },
  { day: "Thu", income: 65, expense: 50 },
  { day: "Fri", income: 95, expense: 40 },
  { day: "Sat", income: 75, expense: 25 },
  { day: "Sun", income: 90, expense: 35 },
];

// --------------------------------------------------
// REUSABLE PANEL
// --------------------------------------------------

function Panel({
  title,
  children,
  action,
}: {
  title: string;
  children: ReactNode;
  action?: string;
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#111C2E] p-5 md:p-6">
      <div className="mb-6 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-white">
          {title}
        </h2>

        {action && (
          <button className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300">
            {action}
            <ArrowRight size={15} />
          </button>
        )}
      </div>

      {children}
    </section>
  );
}

// --------------------------------------------------
// STAT CARD
// --------------------------------------------------

function StatCard({
  title,
  amount,
  change,
  icon: Icon,
  positive = true,
}: {
  title: string;
  amount: string;
  change: string;
  icon: ElementType;
  positive?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#111C2E] p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>

        <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
          <Icon size={21} />
        </div>
      </div>

      <h3 className="mt-5 text-2xl font-bold text-white">
        {amount}
      </h3>

      <div className="mt-3 flex items-center gap-2 text-xs">
        <span
          className={`flex items-center gap-1 ${
            positive ? "text-emerald-400" : "text-rose-400"
          }`}
        >
          {positive ? (
            <ArrowUpRight size={15} />
          ) : (
            <ArrowDownRight size={15} />
          )}
          {change}
        </span>

        <span className="text-slate-500">vs last month</span>
      </div>
    </div>
  );
}

// --------------------------------------------------
// DASHBOARD HEADER
// --------------------------------------------------

function DashboardHeader() {
  return (
    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
      <div>
        <p className="text-sm text-slate-400">
          Monday, December 29, 2026
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Financial Overview
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Here's what's happening with your money today.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#111C2E] px-4 py-3 text-sm text-slate-300 hover:bg-white/5">
          <CalendarDays size={17} />
          This Month
          <ChevronDown size={15} />
        </button>

        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-500">
          <Plus size={17} />
          Add Transaction
        </button>
      </div>
    </div>
  );
}

// --------------------------------------------------
// INCOME EXPENSE CHART
// --------------------------------------------------

function IncomeExpenseChart() {
  return (
    <Panel title="Income vs Expenses" action="View Details">
      <div className="mb-6 flex items-center gap-5">
        <div>
          <p className="text-xs text-slate-400">Total Income</p>
          <p className="mt-1 text-xl font-bold">₹65,000</p>
        </div>

        <div>
          <p className="text-xs text-slate-400">Total Expenses</p>
          <p className="mt-1 text-xl font-bold">₹28,450</p>
        </div>
      </div>

      <div className="flex h-56 items-end justify-between gap-3">
        {weeklyData.map((item) => (
          <div
            key={item.day}
            className="flex h-full flex-1 flex-col items-center justify-end gap-3"
          >
            <div className="flex h-full w-full items-end justify-center gap-1">
              <div
                className="w-3 rounded-t-md bg-blue-500 transition-all hover:bg-blue-400 sm:w-5"
                style={{ height: `${item.income}%` }}
                title={`Income: ${item.income}`}
              />

              <div
                className="w-3 rounded-t-md bg-purple-500 transition-all hover:bg-purple-400 sm:w-5"
                style={{ height: `${item.expense}%` }}
                title={`Expenses: ${item.expense}`}
              />
            </div>

            <span className="text-xs text-slate-500">
              {item.day}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-6 text-xs">
        <span className="flex items-center gap-2 text-slate-400">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          Income
        </span>

        <span className="flex items-center gap-2 text-slate-400">
          <span className="h-2 w-2 rounded-full bg-purple-500" />
          Expenses
        </span>
      </div>
    </Panel>
  );
}

// --------------------------------------------------
// SAVINGS GOAL
// --------------------------------------------------

function SavingsGoal() {
  return (
    <Panel title="Savings Goal" action="Details">
      <div className="flex flex-col items-center py-4">
        <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-[12px] border-blue-500/20">
          <div className="absolute inset-[-12px] rounded-full border-[12px] border-transparent border-t-blue-500 border-r-blue-500 rotate-45" />

          <div className="text-center">
            <p className="text-3xl font-bold">65%</p>
            <p className="mt-1 text-xs text-slate-400">
              Completed
            </p>
          </div>
        </div>

        <h3 className="mt-6 text-xl font-bold">₹65,000</h3>

        <p className="mt-1 text-sm text-slate-400">
          of ₹1,00,000 saved
        </p>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-[65%] rounded-full bg-blue-500" />
      </div>

      <p className="mt-3 text-xs text-slate-400">
        ₹35,000 remaining to reach your goal.
      </p>
    </Panel>
  );
}

// --------------------------------------------------
// RECENT TRANSACTIONS
// --------------------------------------------------

function RecentTransactions() {
  return (
    <Panel title="Recent Transactions" action="View All">
      <div className="space-y-5">
        {transactions.map((transaction) => {
          const Icon = transaction.icon;

          return (
            <div
              key={transaction.id}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="rounded-xl bg-white/5 p-3 text-blue-400">
                  <Icon size={19} />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-medium text-white">
                    {transaction.name}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {transaction.category} · {transaction.date}
                  </p>
                </div>
              </div>

              <span
                className={`shrink-0 text-sm font-semibold ${
                  transaction.type === "income"
                    ? "text-emerald-400"
                    : "text-white"
                }`}
              >
                {transaction.type === "income" ? "+" : "-"}
                ₹{transaction.amount.toLocaleString("en-IN")}
              </span>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

// --------------------------------------------------
// QUICK ACTIONS
// --------------------------------------------------

function QuickActions() {
  const actions = [
    {
      title: "Add Income",
      description: "Record your earnings",
      icon: TrendingUp,
    },
    {
      title: "Add Expense",
      description: "Track your spending",
      icon: CreditCard,
    },
    {
      title: "Create Budget",
      description: "Plan your monthly budget",
      icon: Target,
    },
    {
      title: "View Reports",
      description: "Analyze your finances",
      icon: ChartNoAxesCombined,
    },
  ];

  return (
    <Panel title="Quick Actions">
      <div className="grid gap-3 sm:grid-cols-2">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-left transition hover:border-blue-500/40 hover:bg-blue-500/5"
            >
              <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                <Icon size={19} />
              </div>

              <div>
                <p className="text-sm font-medium text-white">
                  {action.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {action.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </Panel>
  );
}

// --------------------------------------------------
// DASHBOARD
// --------------------------------------------------

function Dashboard() {
  return (
    <div className="space-y-8">
      <DashboardHeader />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Balance"
          amount="₹1,25,000"
          change="12.5%"
          icon={Wallet}
        />

        <StatCard
          title="Total Income"
          amount="₹65,000"
          change="8.2%"
          icon={TrendingUp}
        />

        <StatCard
          title="Total Expenses"
          amount="₹28,450"
          change="4.5%"
          icon={CreditCard}
        />

        <StatCard
          title="Total Savings"
          amount="₹36,550"
          change="15.3%"
          icon={PiggyBank}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <IncomeExpenseChart />
        </div>

        <SavingsGoal />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RecentTransactions />
        </div>

        <QuickActions />
      </div>
    </div>
  );
}

// --------------------------------------------------
// OTHER PAGE
// --------------------------------------------------

function OtherPage({ page }: { page: string }) {
  const pageDetails: Record<
    string,
    { description: string; icon: ElementType }
  > = {
    Transactions: {
      description: "Track and manage all your financial transactions.",
      icon: Receipt,
    },
    Analytics: {
      description: "Understand your financial performance and trends.",
      icon: ChartNoAxesCombined,
    },
    Budget: {
      description: "Plan your monthly spending and control expenses.",
      icon: CircleDollarSign,
    },
    Savings: {
      description: "Create savings goals and monitor your progress.",
      icon: PiggyBank,
    },
    Investments: {
      description: "Monitor your investments and learn about wealth creation.",
      icon: TrendingUp,
    },
    Education: {
      description: "Learn personal finance from beginner to advanced.",
      icon: GraduationCap,
    },
    Settings: {
      description: "Manage your FinancePro account and preferences.",
      icon: Settings,
    },
  };

  const details = pageDetails[page] || {
    description: `Explore your ${page} workspace.`,
    icon: BookOpen,
  };

  const Icon = details.icon;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-slate-400">FinancePro Workspace</p>

        <h1 className="mt-2 text-3xl font-bold">{page}</h1>

        <p className="mt-2 text-slate-400">
          {details.description}
        </p>
      </div>

      <Panel title={`${page} Overview`}>
        <div className="flex flex-col items-center py-12 text-center">
          <div className="mb-5 rounded-2xl bg-blue-500/10 p-5 text-blue-400">
            <Icon size={35} />
          </div>

          <h2 className="text-xl font-semibold">
            Welcome to {page}
          </h2>

          <p className="mt-3 max-w-md text-sm text-slate-400">
            This workspace is ready for development. We will
            implement its complete functionality in the next
            development phase.
          </p>
        </div>
      </Panel>
    </div>
  );
}

// --------------------------------------------------
// MAIN FINANCE PAGES COMPONENT
// --------------------------------------------------

function FinancePages({ activePage }: FinancePagesProps) {
  if (activePage === "Dashboard") {
    return <Dashboard />;
  }

  return <OtherPage page={activePage} />;
}

export default FinancePages;
