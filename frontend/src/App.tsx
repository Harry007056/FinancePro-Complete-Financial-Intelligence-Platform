import { lazy, Suspense, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Calculators = lazy(() => import("./pages/Calculators"));
const PersonalFinance = lazy(() => import("./pages/PersonalFinance"));
const Investments = lazy(() => import("./pages/Investments"));
const Education = lazy(() => import("./pages/Education"));
const Assistant = lazy(() => import("./pages/Assistant"));
const Settings = lazy(() => import("./pages/Settings"));

function AppLayout() {
  const [light, setLight] = useState(
    () => localStorage.getItem("financepro-theme") === "light",
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    () => localStorage.getItem("financepro-sidebar-collapsed") === "true",
  );

  function toggleTheme() {
    setLight((current) => {
      const next = !current;
      localStorage.setItem("financepro-theme", next ? "light" : "dark");
      return next;
    });
  }

  function toggleSidebar() {
    setSidebarCollapsed((current) => {
      const next = !current;
      localStorage.setItem("financepro-sidebar-collapsed", String(next));
      return next;
    });
  }

  return (
    <div className={`app-shell${light ? " light-theme" : ""}${sidebarCollapsed ? " sidebar-is-collapsed" : ""}`}>
      <Sidebar open={sidebarOpen} collapsed={sidebarCollapsed} onClose={() => setSidebarOpen(false)} onToggleCollapse={toggleSidebar} />
      <div className="app-main">
        <Header
          light={light}
          onToggleTheme={toggleTheme}
          onMenuClick={() => setSidebarOpen((open) => !open)}
        />
        <main className="page-content">
          <Suspense fallback={<div className="page-loading" role="status">Loading your workspace…</div>}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/calculators" element={<Calculators />} />
              <Route path="/finance" element={<PersonalFinance />} />
              <Route path="/investments" element={<Investments />} />
              <Route path="/education" element={<Education />} />
              <Route path="/assistant" element={<Assistant />} />
              <Route path="/settings" element={<Settings light={light} onToggleTheme={toggleTheme} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          <footer className="app-footer">FinancePro · Your financial picture, made clearer. <span>Illustrative demo data · Not financial advice</span></footer>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
