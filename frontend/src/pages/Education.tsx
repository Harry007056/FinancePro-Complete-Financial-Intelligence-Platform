import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Check, Clock3, GraduationCap, Search, Sparkles, X } from "lucide-react";
import { Badge, PageHeading } from "../components/common/UI";

interface Lesson {
  id: string;
  title: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  minutes: number;
  description: string;
  takeaway: string;
}
const categories = ["All topics", "Financial literacy", "Banking", "Budgeting", "Saving", "Loans & credit", "Stock market", "Mutual funds", "Personal taxation", "Corporate finance", "Risk management"];
const lessons: Lesson[] = [
  { id: "money-basics", title: "Your money, in and out", category: "Financial literacy", level: "Beginner", minutes: 5, description: "Build a clear picture of cash flow and the choices it creates.", takeaway: "A cash-flow snapshot compares what comes in with what goes out over the same period. Start with a month, group the essentials, and review the difference without judgment." },
  { id: "bank-accounts", title: "Choosing a bank account", category: "Banking", level: "Beginner", minutes: 6, description: "Compare common account features, fees, access, and protections.", takeaway: "Look beyond a headline rate. Compare recurring fees, minimum balance rules, access to funds, transfer limits, and the protection framework in your region." },
  { id: "budget-methods", title: "A budget that works for you", category: "Budgeting", level: "Beginner", minutes: 7, description: "Explore simple budgeting methods and choose a realistic starting point.", takeaway: "A useful budget is one you can revisit. Start with your actual income, plan for essentials and irregular bills, and give savings a deliberate place." },
  { id: "emergency-fund", title: "Building an emergency fund", category: "Saving", level: "Beginner", minutes: 6, description: "Learn why a cash buffer matters and how to build one gradually.", takeaway: "An emergency buffer can help absorb unexpected costs without derailing other plans. Choose a small recurring amount, keep it accessible, and build it over time." },
  { id: "credit-score", title: "Understanding credit scores", category: "Loans & credit", level: "Beginner", minutes: 8, description: "Learn what credit scores generally measure and how credit history works.", takeaway: "Credit scoring systems vary. In general, payment history, balances, length of history, and recent applications can matter. Check your own credit report for errors." },
  { id: "loan-cost", title: "The real cost of borrowing", category: "Loans & credit", level: "Intermediate", minutes: 7, description: "Understand interest, fees, tenure, and the total cost of a loan.", takeaway: "A lower monthly payment can come with a longer repayment period. Compare the total repayment and fees, not just the EMI, when evaluating borrowing options." },
  { id: "market-risk", title: "How the stock market works", category: "Stock market", level: "Beginner", minutes: 8, description: "Get familiar with shares, exchanges, volatility, and ownership.", takeaway: "A share represents partial ownership in a company. Market prices can move sharply and returns are not guaranteed; understand risk and time horizon before investing." },
  { id: "fund-types", title: "Mutual fund building blocks", category: "Mutual funds", level: "Beginner", minutes: 8, description: "Compare broad fund types, costs, and the role of diversification.", takeaway: "Funds pool investor money according to a stated strategy. Review the objective, holdings, fees, risk level, and relevant documents rather than relying on past performance." },
  { id: "tax-planning", title: "Tax planning through the year", category: "Personal taxation", level: "Intermediate", minutes: 6, description: "Organize records and understand why local rules and dates matter.", takeaway: "Tax rules depend on your jurisdiction and situation. Keep income and deduction records organized, track official deadlines, and consult a qualified tax professional for personal advice." },
  { id: "company-finance", title: "Reading a company's finances", category: "Corporate finance", level: "Advanced", minutes: 10, description: "An introduction to revenue, cash flow, debt, and financial statements.", takeaway: "Revenue, profit, and cash flow answer different questions. Read them together and compare periods, debt obligations, and business context before drawing conclusions." },
  { id: "risk-diversify", title: "Risk and diversification", category: "Risk management", level: "Intermediate", minutes: 7, description: "Learn how diversification can spread exposure across different assets.", takeaway: "Diversification can help spread concentration risk, but it cannot eliminate market risk or guarantee profit. Consider your goals, time horizon, and capacity for loss." },
  { id: "compound-growth", title: "The power of compounding", category: "Financial literacy", level: "Beginner", minutes: 5, description: "See how returns on returns can affect savings over longer time periods.", takeaway: "Compounding means returns can themselves earn returns. The effect depends on the rate, frequency, time, fees, and whether gains are reinvested." },
];

function getCompleted(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem("financepro-lessons") ?? "[]");
    return Array.isArray(saved) && saved.every((item) => typeof item === "string") ? saved : [];
  } catch (error) {
    console.error("Could not read saved lesson progress.", error);
    return [];
  }
}

function Education() {
  const [category, setCategory] = useState("All topics");
  const [query, setQuery] = useState("");
  const [completed, setCompleted] = useState<string[]>(getCompleted);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const visible = useMemo(() => lessons.filter((lesson) => (category === "All topics" || lesson.category === category) && `${lesson.title} ${lesson.description} ${lesson.category}`.toLowerCase().includes(query.toLowerCase())), [category, query]);
  const progress = Math.round(completed.length / lessons.length * 100);

  function markComplete() {
    if (!activeLesson) return;
    const next = completed.includes(activeLesson.id) ? completed : [...completed, activeLesson.id];
    setCompleted(next);
    localStorage.setItem("financepro-lessons", JSON.stringify(next));
    setActiveLesson(null);
  }

  return (
    <div className="page-stack">
      <PageHeading eyebrow="KNOWLEDGE BUILDS CONFIDENCE" title="Financial education" description="Short, practical lessons to help you make sense of money." action={<div className="learning-progress"><span><GraduationCap size={16} /> Learning path</span><strong>{completed.length} of {lessons.length} complete</strong><div className="progress-track"><i style={{ width: `${progress}%` }} /></div></div>} />
      <div className="education-hero"><div><span className="education-hero-icon"><Sparkles size={18} /></span><div><strong>Learn at your own pace</strong><p>Start with the basics or explore any topic that interests you. No jargon, just useful concepts.</p></div></div><span className="education-hero-count">{lessons.length} lessons <i>·</i> 10 topics</span></div>
      <div className="education-toolbar"><div className="category-pills">{categories.map((item) => <button key={item} className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="transaction-search education-search"><Search size={15} /><input aria-label="Search lessons" placeholder="Search lessons" value={query} onChange={(event) => setQuery(event.target.value)} /></label></div>
      {visible.length ? <div className="lesson-grid">{visible.map((lesson, index) => <article className="lesson-card" key={lesson.id}><div className="lesson-card-top"><span className={`lesson-number number-${index % 4}`}><BookOpen size={19} /></span>{completed.includes(lesson.id) ? <Badge tone="success"><Check size={12} />Completed</Badge> : <Badge>{lesson.level}</Badge>}</div><div className="lesson-meta"><span>{lesson.category}</span><span><Clock3 size={13} />{lesson.minutes} min</span></div><h2>{lesson.title}</h2><p>{lesson.description}</p><button className="lesson-link" onClick={() => setActiveLesson(lesson)}>{completed.includes(lesson.id) ? "Review lesson" : "Start lesson"} <ArrowRight size={15} /></button></article>)}</div> : <div className="empty-state lesson-empty"><span><BookOpen size={22} /></span><strong>No lessons found</strong><p>Try another topic or search term.</p></div>}
      {activeLesson && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveLesson(null); }}><div className="modal-card lesson-modal" role="dialog" aria-modal="true" aria-labelledby="lesson-title"><div className="modal-head"><div><Badge>{activeLesson.category}</Badge><h2 id="lesson-title">{activeLesson.title}</h2></div><button className="icon-button compact" aria-label="Close lesson" onClick={() => setActiveLesson(null)}><X size={18} /></button></div><p className="lesson-modal-copy">{activeLesson.description}</p><div className="lesson-takeaway"><strong>Key idea</strong><p>{activeLesson.takeaway}</p></div><div className="learning-note">Educational content only. For personal financial, tax, or investment decisions, consider advice from an appropriately qualified professional.</div><div className="modal-actions"><button className="button button-secondary" onClick={() => setActiveLesson(null)}>Close</button><button className="button button-primary" onClick={markComplete}><Check size={15} />Mark complete</button></div></div></div>}
    </div>
  );
}

export default Education;
