
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import FinancePages from "./page/FinancePages";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="min-h-screen bg-[#080F1C] text-[#F8FAFC]">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="min-h-screen min-w-0 p-5 md:ml-64 md:p-8">
        <div className="mx-auto max-w-7xl">
          <Header />
          <FinancePages activePage={activePage} />

          <footer className="mt-12 border-t border-white/10 py-5 text-center text-xs text-slate-500">
            © 2026 FinancePro. Learn finance. Make informed decisions.
          </footer>
        </div>

      </main>
    </div>
  );
}

export default App;
