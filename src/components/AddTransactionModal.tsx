import React, { useState } from 'react';
import { X, CheckCircle, Calendar, AlignLeft, Sparkles } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { CategoryIcon } from './CategoryIcon';
import { CATEGORIES, CURRENCIES } from '../data/mockData';
import { CategoryId, TransactionType } from '../types';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddTransactionModal: React.FC<AddTransactionModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { addTransaction, currency, formatCurrency, language } = useFinance();
  const isFrench = language === 'fr';

  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [category, setCategory] = useState<CategoryId>('food');
  const [date, setDate] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState<string>('');
  const [error, setError] = useState<string>('');

  if (!isOpen) return null;

  const currentCurrencyConfig = CURRENCIES[currency] || CURRENCIES.AED;

  // Recommended quick categories based on type
  const availableCategories: CategoryId[] =
    type === 'expense'
      ? ['food', 'groceries', 'transport', 'rent', 'housing', 'entertainment', 'shopping', 'health', 'savings', 'other']
      : ['salary', 'business', 'savings', 'other'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount.replace(',', '.'));

    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError(isFrench ? 'Veuillez saisir un montant valide.' : 'Please enter a valid amount.');
      return;
    }

    // Auto-generate title if empty
    let txTitle = title.trim();
    if (!txTitle) {
      const catInfo = CATEGORIES[category];
      txTitle = isFrench ? catInfo.labelFr : catInfo.labelEn;
    }

    addTransaction({
      title: txTitle,
      amount: parsedAmount,
      type,
      category,
      date,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      note: note.trim() || undefined,
    });

    // Reset & close
    setAmount('');
    setTitle('');
    setNote('');
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#0c0c0c] rounded-3xl max-w-lg w-full max-h-[92vh] flex flex-col shadow-2xl border border-white/10 overflow-hidden my-auto">
        {/* Top Bar */}
        <div className="sticky top-0 bg-[#0c0c0c]/90 backdrop-blur-md px-6 py-4 border-b border-white/5 flex justify-between items-center z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="p-1.5 -ml-1 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X size={18} />
            </button>
            <h2 className="text-base md:text-lg font-medium text-white uppercase tracking-wider font-mono">
              {isFrench ? 'Nouvelle Transaction' : 'Record Transaction'}
            </h2>
          </div>
        </div>

        {/* Scrollable Form Content */}
        <form onSubmit={handleSubmit} className="p-5 md:p-6 space-y-6 overflow-y-auto font-mono">
          {/* Type Toggle */}
          <div className="bg-[#151515] p-1 rounded-2xl flex border border-white/5">
            <button
              type="button"
              onClick={() => {
                setType('expense');
                if (category === 'salary') setCategory('food');
              }}
              className={`flex-1 py-2.5 rounded-xl text-xs uppercase tracking-wider font-mono transition-all ${
                type === 'expense'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold shadow-[0_0_10px_rgba(244,63,94,0.2)]'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              {isFrench ? 'Dépense' : 'Expense'}
            </button>
            <button
              type="button"
              onClick={() => {
                setType('income');
                if (category === 'food' || category === 'groceries') setCategory('salary');
              }}
              className={`flex-1 py-2.5 rounded-xl text-xs uppercase tracking-wider font-mono transition-all ${
                type === 'income'
                  ? 'bg-green-500/20 text-green-300 border border-green-500/40 font-bold shadow-[0_0_10px_rgba(74,222,128,0.2)]'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              {isFrench ? 'Revenu' : 'Income'}
            </button>
          </div>

          {/* Amount Input */}
          <div className="text-center py-3 bg-[#111111] rounded-2xl border border-white/5 space-y-1">
            <label className="block text-[10px] font-semibold text-white/40 uppercase tracking-[0.2em]">
              {isFrench ? 'Montant de l’opération' : 'Amount of transaction'}
            </label>
            <div className="flex items-center justify-center text-3xl md:text-5xl font-light text-white font-mono-nums">
              <span className="text-white/30 mr-2 text-2xl md:text-3xl">
                {currentCurrencyConfig.symbol}
              </span>
              <input
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  if (error) setError('');
                }}
                placeholder="0.00"
                className="w-48 md:w-60 bg-transparent border-none text-center focus:outline-none p-0 placeholder:text-white/20 text-white font-light"
                autoFocus
              />
            </div>
            {error && <p className="text-xs text-rose-400 font-mono">{error}</p>}
          </div>

          {/* Title / Description */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-semibold text-white/40 uppercase tracking-[0.2em]">
              {isFrench ? 'Libellé / Bénéficiaire' : 'Title / Counterparty'}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                isFrench
                  ? type === 'expense'
                    ? 'Ex: Uber, Epicerie Bio, Loyer...'
                    : 'Ex: Client Wire, Salaire...'
                  : type === 'expense'
                  ? 'E.g., Uber, Whole Foods, Rent...'
                  : 'E.g., Client Invoice, Salary...'
              }
              className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-xs md:text-sm text-white placeholder-white/30 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30"
            />
          </div>

          {/* Category Selector Grid */}
          <div className="space-y-2">
            <label className="block text-[10px] font-semibold text-white/40 uppercase tracking-[0.2em]">
              {isFrench ? 'Catégorie' : 'Category'}
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
              {availableCategories.map((catKey) => {
                const cat = CATEGORIES[catKey];
                const isSelected = category === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`flex flex-col items-center justify-center p-2.5 rounded-2xl border transition-all active:scale-95 ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-400/40 shadow-[0_0_12px_rgba(99,102,241,0.4)]'
                        : 'bg-[#111111] border-white/5 hover:bg-white/5 text-white/60'
                    }`}
                  >
                    <div className="mb-1.5">
                      <CategoryIcon category={cat.id} size={17} />
                    </div>
                    <span className="text-[10px] uppercase font-mono leading-tight text-center truncate w-full">
                      {isFrench ? cat.labelFr : cat.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date & Note Details Card */}
          <div className="bg-[#111111] rounded-2xl p-4 space-y-4 border border-white/5">
            {/* Date */}
            <div className="space-y-1.5">
              <label className="block text-[10px] uppercase tracking-wider text-white/40">
                {isFrench ? 'Date' : 'Date'}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#151515] border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Note */}
            <div className="space-y-1.5">
              <label className="block text-[10px] uppercase tracking-wider text-white/40">
                {isFrench ? 'Note (Optionnel)' : 'Note (Optional)'}
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={isFrench ? 'Détails complémentaires...' : 'Add details...'}
                rows={2}
                className="w-full bg-[#151515] border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-mono uppercase tracking-wider font-bold py-3.5 rounded-2xl shadow-[0_0_20px_rgba(99,102,241,0.5)] active:scale-98 transition-all flex items-center justify-center gap-2 text-xs md:text-sm border border-indigo-400/30"
            >
              <CheckCircle size={17} />
              <span>
                {isFrench ? 'Valider la transaction' : 'Commit Transaction'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
