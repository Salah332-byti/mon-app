import React, { useState, useMemo } from 'react';
import {
  Search,
  Calendar as CalendarIcon,
  SlidersHorizontal,
  X,
  Plus,
  ArrowUpDown,
  Filter,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { CategoryIcon } from './CategoryIcon';
import { CATEGORIES } from '../data/mockData';
import { CategoryId, Transaction } from '../types';

type FilterType = 'all' | 'income' | 'expense';
type DateFilterType = 'all' | 'month' | 'today';

export const HistoryView: React.FC = () => {
  const {
    transactions,
    formatCurrency,
    setSelectedTransactionForEdit,
    setIsAddModalOpen,
    language,
  } = useFinance();

  const isFrench = language === 'fr';

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [typeFilter, setTypeFilter] = useState<FilterType>('all');
  const [dateFilter, setDateFilter] = useState<DateFilterType>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState<'date-desc' | 'amount-desc' | 'amount-asc'>('date-desc');

  // Filter & Search Logic
  const filteredTransactions = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    const currentMonth = new Date().toISOString().slice(0, 7);

    return transactions
      .filter((tx) => {
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = tx.title.toLowerCase().includes(q);
          const matchesNote = tx.note?.toLowerCase().includes(q);
          const categoryInfo = CATEGORIES[tx.category];
          const matchesCat =
            categoryInfo?.labelFr.toLowerCase().includes(q) ||
            categoryInfo?.labelEn.toLowerCase().includes(q);
          if (!matchesTitle && !matchesNote && !matchesCat) return false;
        }

        // Type filter
        if (typeFilter !== 'all' && tx.type !== typeFilter) {
          return false;
        }

        // Category filter
        if (selectedCategory !== 'all' && tx.category !== selectedCategory) {
          return false;
        }

        // Date filter
        if (dateFilter === 'today' && tx.date !== todayStr) {
          return false;
        }
        if (dateFilter === 'month' && !tx.date.startsWith(currentMonth)) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'amount-desc') {
          return b.amount - a.amount;
        }
        if (sortBy === 'amount-asc') {
          return a.amount - b.amount;
        }
        // date-desc default
        return b.createdAt - a.createdAt;
      });
  }, [transactions, searchQuery, typeFilter, dateFilter, selectedCategory, sortBy]);

  // Group transactions by date heading
  const groupedTransactions = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    const yesterdayStr = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    const groups: { [key: string]: Transaction[] } = {};

    filteredTransactions.forEach((tx) => {
      let groupKey = tx.date;
      if (tx.date === todayStr) {
        groupKey = isFrench ? "Aujourd'hui" : 'Today';
      } else if (tx.date === yesterdayStr) {
        groupKey = isFrench ? 'Hier' : 'Yesterday';
      } else {
        try {
          const d = new Date(tx.date);
          groupKey = d.toLocaleDateString(isFrench ? 'fr-FR' : 'en-US', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          });
        } catch {
          groupKey = tx.date;
        }
      }

      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(tx);
    });

    return groups;
  }, [filteredTransactions, isFrench]);

  return (
    <div className="space-y-6 pb-24 md:pb-12">
      {/* 1. Header & Search Bar Area */}
      <section className="flex flex-col gap-3 sticky top-16 md:top-20 z-30 bg-[#080808]/90 backdrop-blur-xl pt-2 pb-3 border-b border-white/5">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-400 font-semibold mb-1">
              {isFrench ? 'Grand Livre & Transactions' : 'Ledger & Audit Logs'}
            </p>
            <h2 className="text-2xl md:text-3xl font-light tracking-tight text-white font-mono-nums">
              {isFrench ? 'Historique des Flux' : 'Transaction History'}
            </h2>
          </div>

          <button
            onClick={() => setIsSearchActive(!isSearchActive)}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
              isSearchActive
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.5)]'
                : 'bg-[#111111] border-white/10 text-white/70 hover:text-white hover:bg-white/10'
            }`}
            aria-label="Rechercher"
          >
            <Search size={17} />
          </button>
        </div>

        {/* Expandable Search Input */}
        {isSearchActive && (
          <div className="relative animate-in fade-in slide-in-from-top-2 duration-150">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isFrench
                  ? 'Rechercher par titre, libellé ou note...'
                  : 'Search transactions by label, note...'
              }
              className="w-full bg-[#111111] border border-white/10 rounded-xl py-2 pl-10 pr-9 text-xs md:text-sm text-white placeholder-white/30 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
              >
                <X size={15} />
              </button>
            )}
          </div>
        )}

        {/* 2. Filter Chips Scrollable Bar */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1 items-center">
          {/* All */}
          <button
            onClick={() => {
              setTypeFilter('all');
              setSelectedCategory('all');
            }}
            className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-mono transition-all ${
              typeFilter === 'all' && selectedCategory === 'all'
                ? 'bg-indigo-600 text-white font-bold border border-indigo-400/40 shadow-[0_0_12px_rgba(99,102,241,0.4)]'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10'
            }`}
          >
            {isFrench ? 'Tout' : 'All'}
          </button>

          {/* Income */}
          <button
            onClick={() => setTypeFilter(typeFilter === 'income' ? 'all' : 'income')}
            className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-mono transition-all ${
              typeFilter === 'income'
                ? 'bg-green-500/20 text-green-300 font-bold border border-green-500/40 shadow-[0_0_10px_rgba(74,222,128,0.2)]'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10'
            }`}
          >
            {isFrench ? 'Revenus' : 'Income'}
          </button>

          {/* Expenses */}
          <button
            onClick={() => setTypeFilter(typeFilter === 'expense' ? 'all' : 'expense')}
            className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-mono transition-all ${
              typeFilter === 'expense'
                ? 'bg-rose-500/20 text-rose-300 font-bold border border-rose-500/40 shadow-[0_0_10px_rgba(244,63,94,0.2)]'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10'
            }`}
          >
            {isFrench ? 'Dépenses' : 'Expenses'}
          </button>

          <div className="w-px h-4 bg-white/10 mx-0.5 shrink-0" />

          {/* This Month */}
          <button
            onClick={() => setDateFilter(dateFilter === 'month' ? 'all' : 'month')}
            className={`whitespace-nowrap px-3 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-mono transition-all flex items-center gap-1.5 ${
              dateFilter === 'month'
                ? 'bg-indigo-600 text-white font-bold border border-indigo-400/40 shadow-[0_0_12px_rgba(99,102,241,0.4)]'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10'
            }`}
          >
            <CalendarIcon size={13} />
            <span>{isFrench ? 'Ce mois' : 'This Month'}</span>
          </button>

          {/* More Filters */}
          <button
            onClick={() => setIsFilterModalOpen(true)}
            className={`whitespace-nowrap px-3 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-mono transition-all flex items-center gap-1.5 ${
              selectedCategory !== 'all' || sortBy !== 'date-desc'
                ? 'bg-indigo-600 text-white font-bold border border-indigo-400/40 shadow-[0_0_12px_rgba(99,102,241,0.4)]'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10'
            }`}
          >
            <SlidersHorizontal size={13} />
            <span>
              {isFrench ? 'Filtres' : 'Filters'}
              {selectedCategory !== 'all' && ' • 1'}
            </span>
          </button>
        </div>
      </section>

      {/* 3. Transaction List Grouped by Date */}
      <section className="space-y-6">
        {Object.keys(groupedTransactions).map((dateGroup) => {
          const items = groupedTransactions[dateGroup];

          return (
            <div key={dateGroup} className="space-y-2.5">
              <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] font-mono pl-1">
                {dateGroup}
              </h3>

              <div className="bg-[#0c0c0c] border border-white/5 rounded-3xl overflow-hidden divide-y divide-white/5 shadow-xl">
                {items.map((tx) => {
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
                          <p className="font-medium text-white text-sm md:text-base group-hover:text-indigo-300 transition-colors">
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
                          className={`font-mono text-sm md:text-base font-medium ${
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
              </div>
            </div>
          );
        })}

        {filteredTransactions.length === 0 && (
          <div className="bg-[#0c0c0c] border border-white/5 rounded-3xl p-10 text-center space-y-3 shadow-xl">
            <p className="text-white/50 font-mono text-xs">
              {isFrench
                ? 'Aucune transaction ne correspond aux critères.'
                : 'No transactions match your active filters.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setTypeFilter('all');
                setDateFilter('all');
                setSelectedCategory('all');
              }}
              className="text-xs uppercase tracking-widest text-indigo-400 hover:text-indigo-300 font-mono"
            >
              {isFrench ? 'Effacer tous les filtres' : 'Reset all filters'}
            </button>
          </div>
        )}
      </section>

      {/* 4. Filter Modal */}
      {isFilterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in">
          <div className="bg-[#0c0c0c] rounded-3xl p-6 max-w-sm w-full space-y-5 shadow-2xl border border-white/10">
            <div className="flex justify-between items-center pb-3 border-b border-white/5">
              <h3 className="font-medium text-base text-white uppercase tracking-wider font-mono">
                {isFrench ? 'Filtrer l’activité' : 'Filter Activity'}
              </h3>
              <button
                onClick={() => setIsFilterModalOpen(false)}
                className="text-white/40 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Category selection */}
            <div className="space-y-2">
              <label className="text-[10px] font-semibold text-white/40 uppercase tracking-[0.2em] font-mono">
                {isFrench ? 'Catégorie' : 'Category'}
              </label>
              <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-1">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-2 rounded-xl text-xs font-mono text-left transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-indigo-600 text-white font-bold border border-indigo-400/40 shadow-xs'
                      : 'bg-white/5 hover:bg-white/10 text-white/70'
                  }`}
                >
                  {isFrench ? 'Toutes' : 'All'}
                </button>
                {Object.keys(CATEGORIES).map((catKey) => {
                  const cat = CATEGORIES[catKey];
                  return (
                    <button
                      key={catKey}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-mono text-left flex items-center gap-2 transition-colors ${
                        selectedCategory === cat.id
                          ? 'bg-indigo-600 text-white font-bold border border-indigo-400/40 shadow-xs'
                          : 'bg-white/5 hover:bg-white/10 text-white/70'
                      }`}
                    >
                      <CategoryIcon category={cat.id} size={13} />
                      <span className="truncate">{isFrench ? cat.labelFr : cat.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sort by */}
            <div className="space-y-2">
              <label className="text-[10px] font-semibold text-white/40 uppercase tracking-[0.2em] font-mono">
                {isFrench ? 'Trier par' : 'Sort by'}
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  onClick={() => setSortBy('date-desc')}
                  className={`px-2 py-2 rounded-xl text-[11px] font-mono transition-colors ${
                    sortBy === 'date-desc'
                      ? 'bg-indigo-600 text-white font-bold'
                      : 'bg-white/5 hover:bg-white/10 text-white/70'
                  }`}
                >
                  {isFrench ? 'Récent' : 'Newest'}
                </button>
                <button
                  onClick={() => setSortBy('amount-desc')}
                  className={`px-2 py-2 rounded-xl text-[11px] font-mono transition-colors ${
                    sortBy === 'amount-desc'
                      ? 'bg-indigo-600 text-white font-bold'
                      : 'bg-white/5 hover:bg-white/10 text-white/70'
                  }`}
                >
                  {isFrench ? 'Montant +' : 'Max'}
                </button>
                <button
                  onClick={() => setSortBy('amount-asc')}
                  className={`px-2 py-2 rounded-xl text-[11px] font-mono transition-colors ${
                    sortBy === 'amount-asc'
                      ? 'bg-indigo-600 text-white font-bold'
                      : 'bg-white/5 hover:bg-white/10 text-white/70'
                  }`}
                >
                  {isFrench ? 'Montant -' : 'Min'}
                </button>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSortBy('date-desc');
                  setIsFilterModalOpen(false);
                }}
                className="flex-1 py-3 text-xs font-mono uppercase tracking-wider text-white/60 bg-white/5 hover:bg-white/10 rounded-xl transition-colors"
              >
                {isFrench ? 'Réinitialiser' : 'Reset'}
              </button>
              <button
                onClick={() => setIsFilterModalOpen(false)}
                className="flex-1 py-3 text-xs font-mono uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors shadow-[0_0_12px_rgba(99,102,241,0.5)] font-bold"
              >
                {isFrench ? 'Appliquer' : 'Apply'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Add button */}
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
