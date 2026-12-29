
import { Bell, Search, ChevronDown } from "lucide-react";

function Header() {
  return (
    <header className="mb-8 flex items-center justify-end gap-3">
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
          H
        </div>
        <span className="hidden text-sm sm:block">Student</span>
        <ChevronDown size={15} />
      </button>
    </header>
  );
}

export default Header;
