import React, { useState } from 'react';
import {
  X,
  Trash2,
  Edit2,
  Calendar,
  Clock,
  FileText,
  Tag,
  Check,
  ArrowDownLeft,
  ArrowUpRight,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { CategoryIcon } from './CategoryIcon';
import { CATEGORIES } from '../data/mockData';
import { CategoryId, Transaction } from '../types';

interface TransactionDetailModalProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export const TransactionDetailModal: React.FC<TransactionDetailModalProps> = ({
  transaction,
  onClose,
}) => {
  const {
    editTransaction,
    deleteTransaction,
    formatCurrency,
    language,
  } = useFinance();

  const isFrench = language === 'fr';

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(transaction?.title || '');
  const [amount, setAmount] = useState(transaction?.amount.toString() || '');
  const [category, setCategory] = useState<CategoryId>(transaction?.category || 'food');
  const [date, setDate] = useState(transaction?.date || '');
  const [note, setNote] = useState(transaction?.note || '');

  if (!transaction) return null;

  const isIncome = transaction.type === 'income';
  const categoryInfo = CATEGORIES[transaction.category] || CATEGORIES.other;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount.replace(',', '.'));
    if (!isNaN(parsedAmount) && parsedAmount > 0) {
      editTransaction(transaction.id, {
        title: title.trim() || transaction.title,
        amount: parsedAmount,
        category,
        date,
        note: note.trim() || undefined,
      });
      setIsEditing(false);
      onClose();
    }
  };

  const handleDelete = () => {
    if (
      window.confirm(
        isFrench
          ? 'Êtes-vous sûr de vouloir supprimer cette transaction ?'
          : 'Are you sure you want to delete this transaction?'
      )
    ) {
      deleteTransaction(transaction.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
      <div className="bg-[#0c0c0c] rounded-3xl p-6 max-w-sm w-full space-y-5 shadow-2xl border border-white/10 max-h-[90vh] overflow-y-auto font-mono">
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-white/5">
          <h3 className="font-mono text-sm uppercase tracking-wider font-semibold text-white">
            {isEditing
              ? isFrench
                ? 'Modifier la transaction'
                : 'Edit Transaction'
              : isFrench
              ? 'Détails de la transaction'
              : 'Transaction Details'}
          </h3>
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors">
            <X size={18} />
          </button>
        </div>

        {!isEditing ? (
          /* View Mode */
          <div className="space-y-5">
            {/* Amount Hero */}
            <div className="text-center py-4 bg-[#111111] rounded-2xl border border-white/5">
              <div className="flex justify-center mb-2.5">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                    isIncome
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                  }`}
                >
                  <CategoryIcon category={transaction.category} size={22} />
                </div>
              </div>
              <h4 className="font-medium text-sm text-white/90">{transaction.title}</h4>
              <p
                className={`text-2xl font-light mt-1 font-mono-nums ${
                  isIncome ? 'text-emerald-400' : 'text-white'
                }`}
              >
                {isIncome ? '+' : '-'}
                {formatCurrency(transaction.amount)}
              </p>
              <span
                className={`inline-block text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full mt-2 border ${
                  isIncome
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                }`}
              >
                {isIncome ? (isFrench ? 'Revenu' : 'Income') : (isFrench ? 'Dépense' : 'Expense')}
              </span>
            </div>

            {/* Info items */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-white/40 flex items-center gap-2">
                  <Tag size={14} />
                  {isFrench ? 'Catégorie' : 'Category'}
                </span>
                <span className="font-mono text-white/80">
                  {isFrench ? categoryInfo.labelFr : categoryInfo.labelEn}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-white/40 flex items-center gap-2">
                  <Calendar size={14} />
                  {isFrench ? 'Date' : 'Date'}
                </span>
                <span className="font-mono text-white/80">{transaction.date}</span>
              </div>

              {transaction.time && (
                <div className="flex items-center justify-between py-2 border-b border-white/5">
                  <span className="text-white/40 flex items-center gap-2">
                    <Clock size={14} />
                    {isFrench ? 'Heure' : 'Time'}
                  </span>
                  <span className="font-mono text-white/80">{transaction.time}</span>
                </div>
              )}

              {transaction.note && (
                <div className="py-2">
                  <span className="text-white/40 flex items-center gap-2 mb-1.5">
                    <FileText size={14} />
                    {isFrench ? 'Note' : 'Note'}
                  </span>
                  <p className="p-3 bg-[#111111] rounded-xl text-white/70 text-xs border border-white/5">
                    {transaction.note}
                  </p>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={handleDelete}
                className="p-3 text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 rounded-xl transition-colors"
                aria-label="Supprimer"
              >
                <Trash2 size={16} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setTitle(transaction.title);
                  setAmount(transaction.amount.toString());
                  setCategory(transaction.category);
                  setDate(transaction.date);
                  setNote(transaction.note || '');
                  setIsEditing(true);
                }}
                className="flex-1 py-3 text-xs font-mono uppercase tracking-wider font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors shadow-[0_0_15px_rgba(99,102,241,0.4)] border border-indigo-400/30 flex items-center justify-center gap-2"
              >
                <Edit2 size={14} />
                <span>{isFrench ? 'Modifier' : 'Edit'}</span>
              </button>
            </div>
          </div>
        ) : (
          /* Edit Mode */
          <form onSubmit={handleSave} className="space-y-4 font-mono">
            <div className="space-y-1">
              <label className="text-[10px] uppercase text-white/40">
                {isFrench ? 'Titre' : 'Title'}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full bg-[#111111] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase text-white/40">
                {isFrench ? 'Montant' : 'Amount'}
              </label>
              <input
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                className="w-full bg-[#111111] border border-white/10 rounded-xl p-2.5 text-xs font-light text-indigo-300 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase text-white/40">
                {isFrench ? 'Date' : 'Date'}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#111111] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase text-white/40">
                {isFrench ? 'Note' : 'Note'}
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                className="w-full bg-[#111111] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="flex-1 py-3 text-xs font-mono uppercase text-white/60 bg-white/5 hover:bg-white/10 rounded-xl transition-colors border border-white/5"
              >
                {isFrench ? 'Annuler' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="flex-1 py-3 text-xs font-mono uppercase font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors shadow-[0_0_15px_rgba(99,102,241,0.4)] border border-indigo-400/30 flex items-center justify-center gap-1.5"
              >
                <Check size={15} />
                <span>{isFrench ? 'Enregistrer' : 'Save'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
