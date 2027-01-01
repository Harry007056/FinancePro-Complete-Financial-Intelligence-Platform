import { ArrowDownToLine, ArrowUpRight, BookOpen, CircleHelp, LockKeyhole, Sparkles, TrendingUp } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Link } from "react-router-dom";
import { Badge, PageHeading, Panel, StatCard } from "../components/common/UI";
import { formatCurrency } from "../utils/format";

const allocation = [
  { name: "Mutual funds", value: 48, amount: 624000, color: "#818cf8" },
  { name: "Stocks", value: 27, amount: 351000, color: "#22d3ee" },
  { name: "Fixed income", value: 25, amount: 325000, color: "#34d399" },
];
const performance = [
  { period: "Jan", value: 1.08 }, { period: "Feb", value: 1.1 }, { period: "Mar", value: 1.07 },
  { period: "Apr", value: 1.13 }, { period: "May", value: 1.16 }, { period: "Jun", value: 1.3 },
];
const holdings = [
  { name: "Broad market index fund", type: "Mutual fund", invested: 480000, value: 548000, change: "+14.2%", color: "violet" },
  { name: "Diversified equity fund", type: "Mutual fund", invested: 220000, value: 264000, change: "+20.0%", color: "violet" },
  { name: "Illustrative large-cap basket", type: "Stocks", invested: 310000, value: 351000, change: "+13.2%", color: "cyan" },
  { name: "Government bond allocation", type: "Fixed income", invested: 300000, value: 325000, change: "+8.3%", color: "green" },
];

function Investments() {
  return (
    <div className="page-stack">
      <PageHeading eyebrow="LONG-TERM PERSPECTIVE" title="Investments" description="A simple view of your portfolio mix and illustrative performance." action={<Link to="/education" className="button button-secondary"><BookOpen size={16} />Learn investing</Link>} />
      <div className="demo-notice"><span className="demo-spark"><CircleHelp size={14} /></span><span><strong>Illustrative portfolio only.</strong> These sample values are not live market prices, recommendations, or forecasts.</span></div>
      <div className="stats-grid">
        <StatCard label="Portfolio value" value={formatCurrency(1300000)} change="+12.6%" icon={TrendingUp} tone="violet" footnote="illustrative total return" />
        <StatCard label="Amount invested" value={formatCurrency(1120000)} icon={ArrowDownToLine} tone="cyan" footnote="sample contributions" />
        <StatCard label="Unrealized return" value={formatCurrency(180000)} change="+16.1%" icon={ArrowUpRight} tone="green" footnote="illustrative growth" />
        <StatCard label="Asset classes" value="3 categories" icon={LockKeyhole} tone="amber" footnote="sample allocation" />
      </div>
      <div className="dashboard-grid">
        <Panel title="Portfolio performance" subtitle="Illustrative value trend · sample data" action={<Badge tone="warning">Not live market data</Badge>}>
          <div className="performance-chart">
            <div className="performance-value"><strong>{formatCurrency(1300000)}</strong><span><ArrowUpRight size={14} /> 12.6% illustrative return</span></div>
            <div className="performance-bars" aria-label="Illustrative portfolio value trend"><div className="performance-axis"><span>₹13L</span><span>₹12L</span><span>₹11L</span><span>₹10L</span></div><div className="performance-plot">{performance.map(({ period, value }) => <div className="performance-col" key={period}><i style={{ height: `${((value - 1) / .35) * 100}%` }} title={`${period}: illustrative`} /><span>{period}</span></div>)}</div></div>
          </div>
          <p className="chart-caption">Past illustrative values do not predict future performance. Nothing here represents a live market quote.</p>
        </Panel>
        <Panel title="Asset allocation" subtitle="Illustrative portfolio mix">
          <div className="spending-chart allocation-chart"><ResponsiveContainer width="100%" height={190}><PieChart><Pie data={allocation} dataKey="value" innerRadius={58} outerRadius={78} paddingAngle={4} stroke="none">{allocation.map((item) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip formatter={(value) => [`${value}%`, "Allocation"]} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>{formatCurrency(1300000)}</strong><span>Sample value</span></div></div>
          <div className="category-list">{allocation.map((item) => <div className="category-row" key={item.name}><span><i style={{ background: item.color }} />{item.name}</span><strong>{item.value}% <small>{formatCurrency(item.amount)}</small></strong></div>)}</div>
        </Panel>
      </div>
      <Panel title="Portfolio overview" subtitle="Illustrative holdings · no live market prices">
        <div className="table-scroll"><table className="finance-table"><thead><tr><th>Holding</th><th>Asset class</th><th>Invested</th><th>Sample value</th><th className="align-right">Illustrative return</th></tr></thead><tbody>{holdings.map((holding) => <tr key={holding.name}><td className="transaction-name"><span className={`transaction-icon ${holding.color}`}><TrendingUp size={16} /></span><strong>{holding.name}</strong></td><td><Badge>{holding.type}</Badge></td><td>{formatCurrency(holding.invested)}</td><td>{formatCurrency(holding.value)}</td><td className="align-right positive">{holding.change}</td></tr>)}</tbody></table></div>
      </Panel>
      <Panel title="Investing, made approachable" subtitle="Explore the concepts behind a balanced plan">
        <div className="education-promo"><div className="promo-icon"><Sparkles size={20} /></div><div><strong>Start with the fundamentals</strong><p>Learn about risk, diversification, and time horizons before making investment decisions.</p></div><Link className="button button-secondary" to="/education">Explore lessons <ArrowUpRight size={15} /></Link></div>
      </Panel>
    </div>
  );
}

export default Investments;
