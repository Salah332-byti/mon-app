import React, { useState } from 'react';
import { X, PiggyBank, Sparkles, Check, TrendingUp } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { SavingsGoal } from '../types';

interface GoalDetailModalProps {
  goal: SavingsGoal | null;
  onClose: () => void;
}

export const GoalDetailModal: React.FC<GoalDetailModalProps> = ({ goal, onClose }) => {
  const { depositToGoal, formatCurrency, language } = useFinance();
  const isFrench = language === 'fr';

  const [depositAmount, setDepositAmount] = useState<string>('500');

  if (!goal) return null;

  const pct = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
  const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(depositAmount.replace(',', '.'));
    if (!isNaN(amount) && amount > 0) {
      depositToGoal(goal.id, amount);
      onClose();
    }
  };

  const quickAmounts = [200, 500, 1000, 2500];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
      <div className="bg-[#0c0c0c] rounded-3xl p-6 max-w-sm w-full space-y-5 shadow-2xl border border-white/10 font-mono">
        <div className="flex justify-between items-center pb-3 border-b border-white/5">
          <div className="flex items-center gap-2">
            <PiggyBank size={18} className="text-indigo-400" />
            <h3 className="font-mono text-sm uppercase tracking-wider font-semibold text-white">
              {isFrench ? 'Allouer au Target' : 'Fund Goal'}
            </h3>
          </div>
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Goal summary */}
        <div className="bg-[#111111] p-4 rounded-2xl border border-white/5 space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="font-medium text-xs text-white uppercase tracking-wider">{goal.title}</h4>
            <span className="text-xs font-mono font-bold text-indigo-400">{pct}%</span>
          </div>
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.5)]" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>{formatCurrency(goal.currentAmount)}</span>
            <span>{formatCurrency(goal.targetAmount)}</span>
          </div>
        </div>

        {/* Deposit Form */}
        <form onSubmit={handleDeposit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-wider text-white/40">
              {isFrench ? 'Montant de l’allocation' : 'Allocation Amount'}
            </label>
            <input
              type="number"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              placeholder="500"
              required
              min="1"
              className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-base font-light text-center text-white focus:outline-none focus:border-indigo-500 font-mono-nums"
              autoFocus
            />
          </div>

          {/* Quick Amounts */}
          <div className="grid grid-cols-4 gap-1.5">
            {quickAmounts.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setDepositAmount(amt.toString())}
                className="py-2 text-xs font-mono font-bold text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 rounded-xl transition-colors"
              >
                +{amt}
              </button>
            ))}
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 text-xs font-mono uppercase text-white/60 bg-white/5 hover:bg-white/10 rounded-xl transition-colors border border-white/5"
            >
              {isFrench ? 'Annuler' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="flex-1 py-3 text-xs font-mono uppercase font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors shadow-[0_0_15px_rgba(99,102,241,0.4)] border border-indigo-400/30 flex items-center justify-center gap-1.5"
            >
              <Check size={15} />
              <span>{isFrench ? 'Confirmer' : 'Confirm'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
