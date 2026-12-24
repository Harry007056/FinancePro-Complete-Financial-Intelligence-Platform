
import type { ElementType } from "react";

interface SummaryCardProps {
  title: string;
  amount: string;
  change: string;
  icon: ElementType;
  color: string;
}

function SummaryCard({
  title,
  amount,
  change,
  icon: Icon,
  color,
}: SummaryCardProps) {
  const colors: Record<string, string> = {
    violet: "bg-violet-500/10 text-violet-400",
    emerald: "bg-emerald-500/10 text-emerald-400",
    rose: "bg-rose-500/10 text-rose-400",
    amber: "bg-amber-500/10 text-amber-400",
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D111D] p-5 transition hover:border-violet-500/30">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>

        <div className={`rounded-xl p-3 ${colors[color] ?? colors.violet}`}>
          <Icon size={20} />
        </div>
      </div>

      <h2 className="mt-5 text-2xl font-bold">{amount}</h2>

      <p className="mt-2 text-xs text-slate-500">{change}</p>
    </div>
  );
}

export default SummaryCard;
