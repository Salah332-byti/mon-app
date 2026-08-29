import React, { useState } from 'react';
import {
  TrendingUp,
  ArrowDownLeft,
  ArrowUpRight,
  Plus,
  ChevronRight,
  PlaneTakeoff,
  Car,
  ShieldCheck,
  Building,
  Sparkles,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { CategoryIcon } from './CategoryIcon';
import { CATEGORIES } from '../data/mockData';

export const HomeView: React.FC = () => {
  const {
    transactions,
    goals,
    formatCurrency,
    availableBalance,
    totalIncome,
    totalExpense,
    setActiveTab,
    setIsAddModalOpen,
    setSelectedTransactionForEdit,
    setSelectedGoalForDeposit,
    language,
  } = useFinance();

  const isFrench = language === 'fr';
  const [activeTimeframe, setActiveTimeframe] = useState<'1D' | '1W' | '1M' | 'ALL'>('1M');

  // Primary showcased goal (e.g. Vacation or first active goal)
  const primaryGoal = goals.find((g) => g.status === 'active') || goals[0];
  const goalPercentage = primaryGoal
    ? Math.min(100, Math.round((primaryGoal.currentAmount / primaryGoal.targetAmount) * 100))
    : 0;

  // Recent 4 transactions
  const recentTransactions = transactions.slice(0, 4);

  return (
    <div className="space-y-6 md:space-y-8 pb-24 md:pb-12">
      {/* 1. Hero Balance Section (Quantum Elegant Dark style) */}
      <section className="bg-[#0c0c0c] border border-white/5 rounded-3xl md:rounded-[2rem] p-6 md:p-10 relative overflow-hidden flex flex-col justify-between shadow-2xl">
        {/* Ambient indigo glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-indigo-400 font-semibold mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
                {isFrench ? 'Liquidité & Solde Global' : 'Global Liquidity & Balance'}
              </p>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-tight font-mono-nums">
                {formatCurrency(availableBalance)}
              </h1>
              <p className="mt-3 flex items-center gap-2 text-green-400 text-xs md:text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.7)]"></span>
                <span>+18.4%</span>
                <span className="text-white/30 text-xs">
                  {isFrench ? 'par rapport au mois dernier' : 'compared to last month'}
                </span>
              </p>
            </div>

            {/* Timeframe pill selector */}
            <div className="flex gap-1.5 bg-[#151515] p-1 rounded-full border border-white/5 self-start sm:self-auto">
              {(['1D', '1W', '1M', 'ALL'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setActiveTimeframe(tf)}
                  className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-mono transition-all ${
                    activeTimeframe === tf
                      ? 'bg-white/10 text-white border border-white/20 shadow-xs'
                      : 'text-white/40 hover:text-white/80'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic bar rhythm indicator (from design mockup) */}
        <div className="relative h-16 w-full flex items-end gap-[4px] mt-8 pt-4 opacity-50 border-t border-white/5">
          <div className="flex-1 bg-gradient-to-t from-indigo-500/40 to-indigo-500/10 rounded-t h-[40%]"></div>
          <div className="flex-1 bg-gradient-to-t from-indigo-500/40 to-indigo-500/10 rounded-t h-[55%]"></div>
          <div className="flex-1 bg-gradient-to-t from-indigo-500/40 to-indigo-500/10 rounded-t h-[45%]"></div>
          <div className="flex-1 bg-gradient-to-t from-indigo-500/40 to-indigo-500/10 rounded-t h-[70%]"></div>
          <div className="flex-1 bg-gradient-to-t from-indigo-500/40 to-indigo-500/10 rounded-t h-[85%]"></div>
          <div className="flex-1 bg-gradient-to-t from-indigo-500/60 to-indigo-400/30 rounded-t h-[100%] border-t border-indigo-400"></div>
          <div className="flex-1 bg-gradient-to-t from-indigo-500/40 to-indigo-500/10 rounded-t h-[90%]"></div>
          <div className="flex-1 bg-gradient-to-t from-indigo-500/40 to-indigo-500/10 rounded-t h-[60%]"></div>
          <div className="flex-1 bg-gradient-to-t from-indigo-500/40 to-indigo-500/10 rounded-t h-[75%]"></div>
        </div>
      </section>

      {/* 2. Quick Stats Grid (Income & Expenses) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        {/* Income Card */}
        <div className="bg-[#0c0c0c] border border-white/5 rounded-3xl p-5 md:p-6 flex flex-col justify-between hover:border-white/10 transition-all group">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold">
              {isFrench ? 'Flux Entrants' : 'Inflow Revenue'}
            </span>
            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-green-400 shadow-[0_0_8px_rgba(74,222,128,0.15)] group-hover:scale-105 transition-transform">
              <ArrowDownLeft size={16} className="stroke-[2.5]" />
            </div>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-light text-white font-mono-nums tracking-tight">
              +{formatCurrency(totalIncome)}
            </p>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-3">
              <div className="h-full w-[78%] bg-green-400/80 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Expenses Card */}
        <div className="bg-[#0c0c0c] border border-white/5 rounded-3xl p-5 md:p-6 flex flex-col justify-between hover:border-white/10 transition-all group">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold">
              {isFrench ? 'Dépenses & Débits' : 'Outflow Expenses'}
            </span>
            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.15)] group-hover:scale-105 transition-transform">
              <ArrowUpRight size={16} className="stroke-[2.5]" />
            </div>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-light text-white font-mono-nums tracking-tight">
              -{formatCurrency(totalExpense)}
            </p>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-3">
              <div className="h-full w-[42%] bg-rose-400/80 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Goals Progress Preview (Featured Distribution Card) */}
      {primaryGoal && (
        <section className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 font-semibold">
              {isFrench ? 'Objectif Prioritaire' : 'Target Objective'}
            </h3>
            <button
              onClick={() => setActiveTab('goals')}
              className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1 font-mono uppercase tracking-wider"
            >
              {isFrench ? 'Voir tout' : 'View All'}
              <ChevronRight size={14} />
            </button>
          </div>

          <div
            onClick={() => setSelectedGoalForDeposit(primaryGoal)}
            className="bg-[#0c0c0c] border border-white/5 rounded-3xl p-6 relative overflow-hidden cursor-pointer group hover:border-indigo-500/30 transition-all shadow-xl"
          >
            {/* Ambient subtle glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-600/10 blur-[80px] rounded-full pointer-events-none group-hover:scale-125 transition-transform duration-300" />

            <div className="flex justify-between items-start z-10 relative">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-indigo-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-[0_0_12px_rgba(99,102,241,0.2)]">
                  {primaryGoal.icon === 'PlaneTakeoff' ? (
                    <PlaneTakeoff size={22} />
                  ) : primaryGoal.icon === 'Car' ? (
                    <Car size={22} />
                  ) : primaryGoal.icon === 'ShieldCheck' ? (
                    <ShieldCheck size={22} />
                  ) : (
                    <Building size={22} />
                  )}
                </div>
                <div>
                  <h4 className="font-semibold text-white text-base">
                    {primaryGoal.title}
                  </h4>
                  <p className="text-xs text-white/40 font-mono mt-0.5">
                    {isFrench ? primaryGoal.deadline : primaryGoal.dueLabel || primaryGoal.deadline}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-base md:text-lg font-light text-white font-mono-nums">
                  {formatCurrency(primaryGoal.currentAmount)}
                </p>
                <p className="text-[11px] text-white/40 font-mono">
                  {isFrench ? 'sur' : 'of'} {formatCurrency(primaryGoal.targetAmount)}
                </p>
              </div>
            </div>

            <div className="space-y-2 z-10 relative mt-5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-indigo-400 font-semibold">{goalPercentage}% {isFrench ? 'complété' : 'reached'}</span>
                <span className="text-white/40 text-[11px]">
                  {isFrench ? '+ Ajouter un versement' : '+ Add funds'}
                </span>
              </div>
              <div className="w-full bg-[#151515] rounded-full h-2 overflow-hidden border border-white/5">
                <div
                  className="bg-gradient-to-r from-indigo-600 to-indigo-400 h-2 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.6)]"
                  style={{ width: `${goalPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Recent Transactions Section (Real-Time Activity Style) */}
      <section className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 font-semibold">
            {isFrench ? 'Flux d’activité en direct' : 'Real-time activity'}
          </h3>
          <button
            onClick={() => setActiveTab('history')}
            className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1 font-mono uppercase tracking-wider"
          >
            {isFrench ? 'Journal complet' : 'Full Logs'}
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="bg-[#0c0c0c] border border-white/5 rounded-3xl overflow-hidden divide-y divide-white/5 shadow-xl">
          {recentTransactions.map((tx) => {
            const categoryInfo = CATEGORIES[tx.category] || CATEGORIES.other;
            const isIncome = tx.type === 'income';

            return (
              <div
                key={tx.id}
                onClick={() => setSelectedTransactionForEdit(tx)}
                className="p-4 md:p-5 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                      isIncome ? 'text-green-400' : 'text-indigo-400'
                    }`}
                  >
                    <CategoryIcon category={tx.category} size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white group-hover:text-indigo-300 transition-colors">
                      {tx.title}
                    </p>
                    <p className="text-[10px] text-white/30 uppercase tracking-wider font-mono mt-0.5">
                      {isFrench ? categoryInfo.labelFr : categoryInfo.labelEn}
                      {tx.time ? ` • ${tx.time}` : ''}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p
                    className={`text-sm md:text-base font-mono font-medium ${
                      isIncome ? 'text-green-400' : 'text-white'
                    }`}
                  >
                    {isIncome ? '+' : '-'}
                    {formatCurrency(tx.amount)}
                  </p>
                </div>
              </div>
            );
          })}

          {recentTransactions.length === 0 && (
            <div className="p-8 text-center text-white/40 text-xs font-mono">
              {isFrench ? 'Aucun mouvement récent.' : 'No activity recorded yet.'}
            </div>
          )}

          <div className="p-3 bg-white/[0.02] border-t border-white/5 text-center">
            <button
              onClick={() => setActiveTab('history')}
              className="text-xs uppercase tracking-widest text-white/60 hover:text-white font-mono flex items-center justify-center gap-2 w-full py-1.5"
            >
              <span>{isFrench ? 'Consulter le grand livre' : 'Full Audit Logs'}</span>
              <span className="text-indigo-400">&rarr;</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. Floating Action Button (FAB) */}
      <button
        onClick={() => setIsAddModalOpen(true)}
        aria-label={isFrench ? 'Ajouter une transaction' : 'Add Transaction'}
        className="fixed bottom-20 md:bottom-8 right-5 md:right-8 w-14 h-14 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full shadow-[0_0_20px_rgba(99,102,241,0.6)] flex items-center justify-center active:scale-95 transition-all z-30 border border-indigo-400/40"
      >
        <Plus size={26} className="stroke-[2.5]" />
      </button>
    </div>
  );
};
