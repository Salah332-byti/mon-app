import React, { useState } from 'react';
import {
  TrendingUp,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  Info,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export const StatsView: React.FC = () => {
  const { formatCurrency, language, insights } = useFinance();
  const isFrench = language === 'fr';

  const [activePeriod, setActivePeriod] = useState<'6M' | '3M' | '1Y'>('6M');

  // Line Chart Data
  const monthlyBalanceData = [
    { month: isFrench ? 'Jan' : 'Jan', value: 12000 },
    { month: isFrench ? 'Fév' : 'Feb', value: 18500 },
    { month: isFrench ? 'Mar' : 'Mar', value: 27000 },
    { month: isFrench ? 'Avr' : 'Apr', value: 34000 },
    { month: isFrench ? 'Mai' : 'May', value: 37500 },
    { month: isFrench ? 'Juin' : 'Jun', value: 42500 },
  ];

  // Bar Chart Data (Income vs Expense)
  const monthlyBarData = [
    { month: isFrench ? 'Mar' : 'Mar', income: 4200, expense: 2800 },
    { month: isFrench ? 'Avr' : 'Apr', income: 4900, expense: 2100 },
    { month: isFrench ? 'Mai' : 'May', income: 3800, expense: 3950 },
    { month: isFrench ? 'Juin' : 'Jun', income: 4600, expense: 1850 },
  ];

  // Donut slices
  const expenseCategories = [
    { label: isFrench ? 'Logement' : 'Housing', pct: 45, color: '#6366f1', amount: 1440 },
    { label: isFrench ? 'Alimentation' : 'Food', pct: 30, color: '#818cf8', amount: 960 },
    { label: isFrench ? 'Loisirs' : 'Fun', pct: 25, color: '#4ade80', amount: 800 },
  ];

  return (
    <div className="space-y-6 md:space-y-8 pb-24 md:pb-12">
      {/* 1. Header Section */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-400 font-semibold mb-1">
            {isFrench ? 'Métriques & Statistiques' : 'Analytics & Telemetry'}
          </p>
          <h1 className="text-2xl md:text-3xl font-light tracking-tight text-white font-mono-nums">
            {isFrench ? 'Analyses Financières' : 'Financial Insights'}
          </h1>
        </div>

        {/* Period Selector Tabs */}
        <div className="flex bg-[#151515] p-1 rounded-full border border-white/5 self-start md:self-auto">
          {(['3M', '6M', '1Y'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setActivePeriod(period)}
              className={`px-3.5 py-1 text-xs font-mono uppercase tracking-wider rounded-full transition-all ${
                activePeriod === period
                  ? 'bg-white/10 text-white border border-white/20 shadow-xs font-bold'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </section>

      {/* 2. Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
        {/* Left Column 1: Balance Evolution Line Chart */}
        <div className="col-span-1 md:col-span-8 bg-[#0c0c0c] border border-white/5 rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="flex justify-between items-start z-10 relative">
            <div>
              <p className="text-[10px] font-semibold text-white/40 uppercase tracking-[0.2em] font-mono">
                {isFrench ? 'Évolution du solde global' : 'Net Liquidity Curve'}
              </p>
              <div className="text-3xl md:text-4xl font-light text-white mt-1 font-mono-nums">
                {formatCurrency(42500)}
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-green-400 bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full text-xs font-mono font-medium">
              <TrendingUp size={14} className="stroke-[2.5]" />
              <span>+12.5%</span>
            </div>
          </div>

          {/* Interactive SVG Line Chart */}
          <div className="h-56 w-full mt-6 relative z-10 flex flex-col justify-end">
            <svg
              className="w-full h-44 overflow-visible"
              viewBox="0 0 500 120"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="chartGradientDark" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="0" y1="20" x2="500" y2="20" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <line x1="0" y1="65" x2="500" y2="65" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <line x1="0" y1="110" x2="500" y2="110" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />

              {/* Gradient Area Fill */}
              <path
                d="M 0,110 Q 90,95 180,65 T 360,35 T 500,10 L 500,120 L 0,120 Z"
                fill="url(#chartGradientDark)"
              />

              {/* Main Line Stroke */}
              <path
                d="M 0,110 Q 90,95 180,65 T 360,35 T 500,10"
                fill="none"
                stroke="#6366f1"
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />

              {/* Interactive Points */}
              {[
                { cx: 10, cy: 110, val: 12000, m: isFrench ? 'Jan' : 'Jan' },
                { cx: 100, cy: 95, val: 18500, m: isFrench ? 'Fév' : 'Feb' },
                { cx: 200, cy: 65, val: 27000, m: isFrench ? 'Mar' : 'Mar' },
                { cx: 300, cy: 45, val: 34000, m: isFrench ? 'Avr' : 'Apr' },
                { cx: 400, cy: 30, val: 37500, m: isFrench ? 'Mai' : 'May' },
                { cx: 490, cy: 10, val: 42500, m: isFrench ? 'Juin' : 'Jun' },
              ].map((pt, i) => (
                <g key={i} className="cursor-pointer group">
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r="4.5"
                    fill="#0c0c0c"
                    stroke="#818cf8"
                    strokeWidth="2.5"
                    className="transition-transform group-hover:scale-150"
                  />
                </g>
              ))}
            </svg>

            {/* Y-Axis scale mock */}
            <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-[10px] font-mono text-white/30 pointer-events-none">
              <span>50k</span>
              <span>30k</span>
              <span>10k</span>
            </div>

            {/* X-Axis month labels */}
            <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-white/40 pt-3 px-2 border-t border-white/5">
              {monthlyBalanceData.map((d) => (
                <span key={d.month}>{d.month}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column 1: Expense Breakdown Donut */}
        <div className="col-span-1 md:col-span-4 bg-[#0c0c0c] border border-white/5 rounded-3xl p-6 flex flex-col justify-between shadow-2xl">
          <p className="text-[10px] font-semibold text-white/40 uppercase tracking-[0.2em] font-mono">
            {isFrench ? 'Répartition des dépenses' : 'Expense Breakdown'}
          </p>

          {/* Donut Chart Visual */}
          <div className="flex-1 flex flex-col items-center justify-center my-5">
            <div className="relative w-36 h-36 flex items-center justify-center">
              {/* SVG Ring */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background Ring */}
                <circle cx="50" cy="50" r="38" fill="none" stroke="#151515" strokeWidth="11" />
                {/* Segment 1: Housing (45%) */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="11"
                  strokeDasharray="107 132"
                  strokeDashoffset="0"
                />
                {/* Segment 2: Food (30%) */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="#818cf8"
                  strokeWidth="11"
                  strokeDasharray="71 168"
                  strokeDashoffset="-107"
                />
                {/* Segment 3: Fun (25%) */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="11"
                  strokeDasharray="60 179"
                  strokeDashoffset="-178"
                />
              </svg>

              {/* Center Text */}
              <div className="absolute text-center flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xl font-light text-white font-mono-nums">
                  3.2k
                </span>
                <span className="text-[9px] text-white/40 uppercase tracking-widest font-mono">
                  Total
                </span>
              </div>
            </div>
          </div>

          {/* Categories Legend */}
          <div className="space-y-2">
            {expenseCategories.map((cat) => (
              <div key={cat.label} className="flex justify-between items-center text-xs font-mono">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="text-white/80">{cat.label}</span>
                </div>
                <span className="text-white/50">{cat.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Left Column 2: Income vs Expenses Bar Chart */}
        <div className="col-span-1 md:col-span-6 bg-[#0c0c0c] border border-white/5 rounded-3xl p-6 flex flex-col justify-between shadow-2xl">
          <div className="flex justify-between items-center mb-4">
            <p className="text-[10px] font-semibold text-white/40 uppercase tracking-[0.2em] font-mono">
              {isFrench ? 'Flux Comparatifs' : 'Inflow vs Outflow'}
            </p>
            <div className="flex gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-[11px] text-white/50 font-mono">
                  {isFrench ? 'Revenus' : 'In'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-rose-400" />
                <span className="text-[11px] text-white/50 font-mono">
                  {isFrench ? 'Dépenses' : 'Out'}
                </span>
              </div>
            </div>
          </div>

          {/* Bars */}
          <div className="h-44 w-full flex items-end justify-around gap-3 px-2 pt-4 border-b border-white/5 pb-2">
            {monthlyBarData.map((d) => {
              const incomeHeightPct = Math.min(100, (d.income / 5500) * 100);
              const expenseHeightPct = Math.min(100, (d.expense / 5500) * 100);

              return (
                <div key={d.month} className="flex-1 flex flex-col items-center h-full justify-end group">
                  <div className="w-full flex justify-center gap-1.5 items-end h-full">
                    {/* Income Bar */}
                    <div
                      style={{ height: `${incomeHeightPct}%` }}
                      className="w-3 sm:w-3.5 bg-green-400/90 rounded-t-sm transition-all group-hover:bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.2)]"
                      title={`${isFrench ? 'Revenus' : 'Income'}: ${formatCurrency(d.income)}`}
                    />
                    {/* Expense Bar */}
                    <div
                      style={{ height: `${expenseHeightPct}%` }}
                      className="w-3 sm:w-3.5 bg-rose-400/90 rounded-t-sm transition-all group-hover:bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.2)]"
                      title={`${isFrench ? 'Dépenses' : 'Expense'}: ${formatCurrency(d.expense)}`}
                    />
                  </div>
                  <span className="text-[10px] font-mono uppercase text-white/40 mt-2">
                    {d.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column 2: Key Insights Summary */}
        <div className="col-span-1 md:col-span-6 bg-[#0c0c0c] border border-white/5 rounded-3xl p-6 flex flex-col gap-4 shadow-2xl">
          <p className="text-[10px] font-semibold text-white/40 uppercase tracking-[0.2em] font-mono flex items-center gap-2">
            <Lightbulb size={14} className="text-indigo-400" />
            <span>{isFrench ? 'Analyses & Recommandations' : 'Autonomous Insights'}</span>
          </p>

          <ul className="flex flex-col gap-4">
            {insights.map((insight) => (
              <li key={insight.id} className="flex gap-3.5 items-start p-2.5 rounded-2xl bg-white/[0.02] border border-white/5">
                <div
                  className={`p-2 rounded-xl mt-0.5 shrink-0 ${
                    insight.type === 'positive'
                      ? 'bg-green-500/15 text-green-400 border border-green-500/20'
                      : insight.type === 'warning'
                      ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                      : 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/20'
                  }`}
                >
                  {insight.type === 'positive' ? (
                    <CheckCircle2 size={15} />
                  ) : insight.type === 'warning' ? (
                    <AlertTriangle size={15} />
                  ) : (
                    <Info size={15} />
                  )}
                </div>
                <div>
                  <h3 className="text-xs md:text-sm font-medium text-white">
                    {isFrench ? insight.titleFr : insight.titleEn}
                  </h3>
                  <p className="text-xs text-white/50 mt-0.5 leading-relaxed">
                    {isFrench ? insight.descriptionFr : insight.descriptionEn}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
