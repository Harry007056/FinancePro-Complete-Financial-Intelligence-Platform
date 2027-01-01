import { useMemo, useState } from "react";
import { Bell, ChevronDown, Menu, Moon, Search, Sun } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const searchablePages = [
  { label: "Dashboard", to: "/" },
  { label: "Financial calculators", to: "/calculators" },
  { label: "Personal finance and transactions", to: "/finance" },
  { label: "Investments and portfolio", to: "/investments" },
  { label: "Financial education", to: "/education" },
  { label: "AI financial assistant", to: "/assistant" },
  { label: "Settings and preferences", to: "/settings" },
];

interface HeaderProps {
  light: boolean;
  onToggleTheme: () => void;
  onMenuClick: () => void;
}

function Header({ light, onToggleTheme, onMenuClick }: HeaderProps) {
  const [query, setQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const profileName = localStorage.getItem("financepro-name") || "Alex Morgan";
  const currentPage = searchablePages.find((page) => page.to === location.pathname)?.label ?? "Dashboard";
  const matches = useMemo(
    () => query.trim() ? searchablePages.filter((page) => page.label.toLowerCase().includes(query.toLowerCase())) : [],
    [query],
  );

  function visit(path: string) {
    navigate(path);
    setQuery("");
  }

  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={onMenuClick}><Menu size={20} /></button>
      <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>{currentPage}</strong></div>
      <div className="topbar-actions">
        <div className="search-wrap">
          <Search size={16} />
          <input aria-label="Search FinancePro" placeholder="Search anything..." value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => {
            if (event.key === "Enter" && matches[0]) visit(matches[0].to);
            if (event.key === "Escape") setQuery("");
          }} />
          <kbd>⌘ K</kbd>
          {matches.length > 0 && <div className="search-results">{matches.map((match) => <button key={match.to} onClick={() => visit(match.to)}>{match.label}<span>Open</span></button>)}</div>}
          {query && matches.length === 0 && <div className="search-results search-empty">No matching pages</div>}
        </div>
        <div className="notification-wrap">
          <button className={`icon-button notification-button${showNotifications ? " pressed" : ""}`} aria-label="Notifications" onClick={() => setShowNotifications((shown) => !shown)}><Bell size={18} /><i /></button>
          {showNotifications && <div className="notification-popover"><strong>You’re all caught up</strong><p>We'll let you know when there’s something new.</p></div>}
        </div>
        <button className="icon-button theme-button" aria-label={`Switch to ${light ? "dark" : "light"} theme`} onClick={onToggleTheme}>{light ? <Moon size={18} /> : <Sun size={18} />}</button>
        <button className="profile-button" onClick={() => visit("/settings")} aria-label="Open profile settings">
          <span className="avatar avatar-small">{profileName.charAt(0).toUpperCase()}</span><span className="profile-name">{profileName}</span><ChevronDown size={15} />
        </button>
      </div>
    </header>
  );
}

export default Header;
