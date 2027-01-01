import {
  BookOpen,
  Calculator,
  ChevronLeft,
  CircleHelp,
  LayoutDashboard,
  Settings,
  Sparkles,
  TrendingUp,
  WalletCards,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/calculators", label: "Calculators", icon: Calculator },
  { to: "/finance", label: "Personal finance", icon: WalletCards },
  { to: "/investments", label: "Investments", icon: TrendingUp },
  { to: "/education", label: "Financial education", icon: BookOpen },
  { to: "/assistant", label: "AI assistant", icon: Sparkles },
];

interface SidebarProps {
  open: boolean;
  collapsed: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
}

function Sidebar({ open, collapsed, onClose, onToggleCollapse }: SidebarProps) {
  const profileName = localStorage.getItem("financepro-name") || "Alex Morgan";
  return (
    <>
      <button className={`sidebar-backdrop${open ? " visible" : ""}`} aria-label="Close navigation" onClick={onClose} />
      <aside className={`sidebar${open ? " sidebar-open" : ""}${collapsed ? " sidebar-collapsed" : ""}`}>
        <div className="brand-row">
          <span className="brand-mark"><TrendingUp size={20} strokeWidth={2.5} /></span>
          <span className="brand-name">Finance<span>Pro</span><small>FINANCIAL INTELLIGENCE</small></span>
          <button className="icon-button collapse-button" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} title={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={onToggleCollapse}><ChevronLeft size={17} /></button>
          <button className="icon-button sidebar-close" aria-label="Close navigation" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="nav-label">Workspace</div>
        <nav className="side-nav" aria-label="Main navigation">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose} title={collapsed ? label : undefined} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
              {label === "AI assistant" && <span className="nav-new">NEW</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-tip">
          <div className="tip-icon"><CircleHelp size={17} /></div>
          <strong>Small steps add up.</strong>
          <p>Build a clearer picture of your money, one decision at a time.</p>
          <NavLink to="/education" onClick={onClose}>Explore learning <ChevronLeft size={14} className="tip-arrow" /></NavLink>
        </div>
        <NavLink to="/settings" onClick={onClose} className={({ isActive }) => `nav-link settings-link${isActive ? " active" : ""}`}>
          <Settings size={18} strokeWidth={1.8} /><span>Settings</span>
        </NavLink>
        <div className="sidebar-user">
          <div className="avatar">{profileName.charAt(0).toUpperCase()}</div>
          <div className="sidebar-user-copy"><strong>{profileName}</strong><span>Personal account</span></div>
          <span className="online-dot" aria-label="Online" />
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
