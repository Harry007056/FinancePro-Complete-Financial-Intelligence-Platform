
import {
  TrendingUp,
  LayoutDashboard,
  GraduationCap,
  Wallet,
  Calculator,
  BriefcaseBusiness,
  Settings,
  Sparkles,
} from "lucide-react";

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Learn Finance", icon: GraduationCap },
  { name: "My Wallet", icon: Wallet },
  { name: "Calculators", icon: Calculator },
  { name: "Investments", icon: TrendingUp },
  { name: "Business Finance", icon: BriefcaseBusiness },
];

function Sidebar({ activePage, setActivePage }: SidebarProps) {
  return (
    <aside className="w-full shrink-0 border-b border-white/10 bg-[#101B2D] p-5 md:fixed md:inset-y-0 md:left-0 md:h-screen md:w-64 md:overflow-y-auto md:border-b-0 md:border-r">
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

      {/* NAVIGATION */}
      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
        Main Menu
      </p>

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
  );
}

export default Sidebar;
