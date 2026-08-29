import React, { useState } from 'react';
import {
  Car,
  ShieldCheck,
  PlaneTakeoff,
  Home,
  Plus,
  MoreVertical,
  Clock,
  TrendingUp,
  X,
  Edit2,
  Trash2,
  PiggyBank,
  Check,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { SavingsGoal } from '../types';

export const GoalsView: React.FC = () => {
  const {
    goals,
    formatCurrency,
    setSelectedGoalForDeposit,
    addGoal,
    editGoal,
    deleteGoal,
    language,
  } = useFinance();

  const isFrench = language === 'fr';

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [activeMenuGoalId, setActiveMenuGoalId] = useState<string | null>(null);
  const [editingGoal, setEditingGoal] = useState<SavingsGoal | null>(null);

  // Form states for create/edit
  const [goalTitle, setGoalTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [initialAmount, setInitialAmount] = useState('');
  const [deadline, setDeadline] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('Car');
  const [category, setCategory] = useState('Transport');

  const handleOpenCreate = () => {
    setEditingGoal(null);
    setGoalTitle('');
    setTargetAmount('');
    setInitialAmount('0');
    setDeadline(isFrench ? 'Dans 6 mois' : 'In 6 months');
    setSelectedIcon('Car');
    setCategory(isFrench ? 'Personnel' : 'Personal');
    setIsCreateModalOpen(true);
  };

  const handleOpenEdit = (g: SavingsGoal) => {
    setEditingGoal(g);
    setGoalTitle(g.title);
    setTargetAmount(g.targetAmount.toString());
    setInitialAmount(g.currentAmount.toString());
    setDeadline(g.deadline || '');
    setSelectedIcon(g.icon);
    setCategory(g.category);
    setActiveMenuGoalId(null);
    setIsCreateModalOpen(true);
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const target = parseFloat(targetAmount);
    const current = parseFloat(initialAmount) || 0;

    if (!goalTitle.trim() || isNaN(target) || target <= 0) return;

    if (editingGoal) {
      editGoal(editingGoal.id, {
        title: goalTitle,
        targetAmount: target,
        currentAmount: current,
        deadline,
        icon: selectedIcon,
        category,
      });
    } else {
      addGoal({
        title: goalTitle,
        targetAmount: target,
        currentAmount: current,
        deadline,
        dueLabel: deadline,
        category,
        icon: selectedIcon,
        status: current >= target ? 'completed' : 'active',
      });
    }

    setIsCreateModalOpen(false);
  };

  const getGoalIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'PlaneTakeoff':
        return <PlaneTakeoff size={20} />;
      case 'ShieldCheck':
      case 'Security':
        return <ShieldCheck size={20} />;
      case 'Home':
        return <Home size={20} />;
      case 'Car':
      default:
        return <Car size={20} />;
    }
  };

  return (
    <div className="space-y-6 md:space-y-8 pb-24 md:pb-12">
      {/* 1. Header Section */}
      <section className="flex flex-col gap-2 md:flex-row md:justify-between md:items-end">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-400 font-semibold mb-1">
            {isFrench ? 'Planification & Capitalisation' : 'Capital Allocation'}
          </p>
          <h1 className="text-2xl md:text-3xl font-light tracking-tight text-white font-mono-nums">
            {isFrench ? "Objectifs d'Épargne" : 'Savings Goals'}
          </h1>
        </div>

        {/* Desktop Create Goal Button */}
        <div className="hidden md:block">
          <button
            onClick={handleOpenCreate}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(99,102,241,0.5)] transition-all flex items-center gap-2 active:scale-95 border border-indigo-400/30"
          >
            <Plus size={16} />
            <span>{isFrench ? 'Créer un Objectif' : 'Create New Goal'}</span>
          </button>
        </div>
      </section>

      {/* 2. Goals Grid (Bento style) */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {goals.map((goal) => {
          const pct = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
          const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);
          const isNearCompletion = pct >= 80 && pct < 100;

          return (
            <article
              key={goal.id}
              className="bg-[#0c0c0c] border border-white/5 rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden group hover:border-white/10 transition-all shadow-2xl"
            >
              {/* Subtle ambient light */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />

              <div>
                {/* Header of card: Icon + Title + Menu */}
                <div className="flex justify-between items-start z-10 relative">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border border-white/5 shadow-xs ${
                        goal.icon === 'Car'
                          ? 'bg-indigo-500/15 text-indigo-400'
                          : goal.icon === 'ShieldCheck'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : goal.icon === 'PlaneTakeoff'
                          ? 'bg-amber-500/15 text-amber-400'
                          : 'bg-indigo-500/15 text-indigo-400'
                      }`}
                    >
                      {getGoalIconComponent(goal.icon)}
                    </div>
                    <div>
                      <h2 className="font-medium text-base md:text-lg text-white leading-snug">
                        {goal.title}
                      </h2>
                      {goal.deadline && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-white/40 bg-white/5 px-2 py-0.5 rounded-md mt-1 border border-white/5">
                          <Clock size={10} />
                          {goal.deadline}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* 3-dots Menu trigger */}
                  <div className="relative">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveMenuGoalId(activeMenuGoalId === goal.id ? null : goal.id);
                      }}
                      className="p-1 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-colors"
                      aria-label="Options"
                    >
                      <MoreVertical size={18} />
                    </button>

                    {activeMenuGoalId === goal.id && (
                      <>
                        <div
                          className="fixed inset-0 z-30"
                          onClick={() => setActiveMenuGoalId(null)}
                        />
                        <div className="absolute right-0 mt-1 w-36 bg-[#111111] rounded-2xl shadow-2xl border border-white/10 p-1.5 z-40 animate-in fade-in zoom-in-95 font-mono text-xs">
                          <button
                            onClick={() => handleOpenEdit(goal)}
                            className="w-full flex items-center gap-2 px-3 py-2 text-white/80 hover:text-white hover:bg-white/5 rounded-xl text-left transition-colors"
                          >
                            <Edit2 size={13} />
                            {isFrench ? 'Modifier' : 'Edit'}
                          </button>
                          <button
                            onClick={() => {
                              deleteGoal(goal.id);
                              setActiveMenuGoalId(null);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-rose-400 hover:bg-rose-500/10 rounded-xl text-left transition-colors"
                          >
                            <Trash2 size={13} />
                            {isFrench ? 'Supprimer' : 'Delete'}
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Progress amounts line */}
                <div className="z-10 relative mt-6">
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <span className="text-white/60">
                      {formatCurrency(goal.currentAmount)}{' '}
                      <span className="text-white/30 font-normal">
                        {isFrench ? 'épargné' : 'saved'}
                      </span>
                    </span>
                    <span className="text-white font-medium">
                      {formatCurrency(goal.targetAmount)}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)] transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  {/* Percentage & remaining */}
                  <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider mt-2.5 text-white/40">
                    <span>{pct}% {isFrench ? 'Atteint' : 'Done'}</span>
                    <span>
                      {formatCurrency(remaining)} {isFrench ? 'restant' : 'left'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom actions & success badge */}
              <div className="mt-5 pt-2 z-10 relative space-y-2">
                {isNearCompletion && (
                  <div className="bg-green-500/10 rounded-2xl p-2.5 flex items-center gap-2 border border-green-500/20">
                    <TrendingUp size={14} className="text-green-400 shrink-0" />
                    <span className="text-xs font-mono text-green-300">
                      {isFrench ? 'Cap atteint à > 80% !' : 'Target reached > 80%!'}
                    </span>
                  </div>
                )}

                <button
                  onClick={() => setSelectedGoalForDeposit(goal)}
                  className="w-full py-2.5 bg-indigo-600/15 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 rounded-2xl text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 active:scale-95 shadow-sm"
                >
                  <PiggyBank size={15} />
                  <span>{isFrench ? 'Approvisionner' : 'Add Funds'}</span>
                </button>
              </div>
            </article>
          );
        })}

        {/* Create New Goal card (Desktop placeholder style) */}
        <button
          onClick={handleOpenCreate}
          className="hidden lg:flex bg-[#0c0c0c]/50 hover:bg-[#0c0c0c] rounded-3xl p-6 flex-col items-center justify-center gap-3 border border-dashed border-white/10 hover:border-indigo-500/50 transition-all text-white/40 hover:text-indigo-300 group min-h-[220px]"
        >
          <div className="w-12 h-12 rounded-full bg-white/5 group-hover:bg-indigo-500/20 flex items-center justify-center group-hover:scale-110 transition-transform border border-white/5">
            <Plus size={24} className="text-white/40 group-hover:text-indigo-400" />
          </div>
          <span className="text-xs font-mono uppercase tracking-wider mt-1">
            {isFrench ? 'Créer un Nouvel Objectif' : 'Create New Goal'}
          </span>
        </button>
      </section>

      {/* Mobile Floating Action Button */}
      <div className="md:hidden fixed bottom-20 right-5 z-30">
        <button
          onClick={handleOpenCreate}
          aria-label={isFrench ? 'Créer un Objectif' : 'Create Goal'}
          className="w-14 h-14 bg-indigo-600 text-white rounded-full shadow-[0_0_20px_rgba(99,102,241,0.6)] flex items-center justify-center active:scale-95 transition-all border border-indigo-400/40"
        >
          <Plus size={26} className="stroke-[2.5]" />
        </button>
      </div>

      {/* 3. Create / Edit Goal Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in">
          <div className="bg-[#0c0c0c] rounded-3xl p-6 max-w-md w-full space-y-5 shadow-2xl border border-white/10">
            <div className="flex justify-between items-center pb-3 border-b border-white/5">
              <h3 className="font-medium text-base text-white uppercase tracking-wider font-mono">
                {editingGoal
                  ? isFrench
                    ? "Modifier l'objectif"
                    : 'Edit Goal'
                  : isFrench
                  ? 'Nouvel objectif d’épargne'
                  : 'New Savings Goal'}
              </h3>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-white/40 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveGoal} className="space-y-4 font-mono">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-white/50">
                  {isFrench ? "Titre de l'objectif" : 'Goal Title'}
                </label>
                <input
                  type="text"
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                  placeholder={isFrench ? 'Ex: Achat véhicule, Voyage...' : 'E.g., Buy a car, Vacation...'}
                  required
                  className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-xs md:text-sm text-white placeholder-white/30 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-white/50">
                    {isFrench ? 'Montant cible (€)' : 'Target Amount'}
                  </label>
                  <input
                    type="number"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                    placeholder="50000"
                    required
                    min="1"
                    className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-xs md:text-sm text-white placeholder-white/30 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 font-mono-nums"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-white/50">
                    {isFrench ? 'Déjà épargné (€)' : 'Current Saved'}
                  </label>
                  <input
                    type="number"
                    value={initialAmount}
                    onChange={(e) => setInitialAmount(e.target.value)}
                    placeholder="0"
                    min="0"
                    className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-xs md:text-sm text-white placeholder-white/30 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 font-mono-nums"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-white/50">
                  {isFrench ? 'Échéance' : 'Deadline / Due date'}
                </label>
                <input
                  type="text"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  placeholder={isFrench ? 'Ex: Dans 6 mois, Q4 2026...' : 'E.g., In 6 months, Q4 2026...'}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-xs md:text-sm text-white placeholder-white/30 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30"
                />
              </div>

              {/* Icon selection */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-white/50">
                  {isFrench ? 'Icône' : 'Icon'}
                </label>
                <div className="flex gap-2">
                  {[
                    { id: 'Car', icon: Car, label: 'Voiture' },
                    { id: 'ShieldCheck', icon: ShieldCheck, label: 'Sécurité' },
                    { id: 'PlaneTakeoff', icon: PlaneTakeoff, label: 'Voyage' },
                    { id: 'Home', icon: Home, label: 'Maison' },
                  ].map((item) => {
                    const IconComp = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedIcon(item.id)}
                        className={`flex-1 py-3 rounded-xl border flex flex-col items-center justify-center transition-all ${
                          selectedIcon === item.id
                            ? 'bg-indigo-600 text-white border-indigo-400/40 shadow-xs'
                            : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10'
                        }`}
                      >
                        <IconComp size={18} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="flex-1 py-3 text-xs font-mono uppercase tracking-wider text-white/60 bg-white/5 hover:bg-white/10 rounded-xl transition-colors"
                >
                  {isFrench ? 'Annuler' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 text-xs font-mono uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors shadow-[0_0_12px_rgba(99,102,241,0.5)] font-bold"
                >
                  {editingGoal
                    ? isFrench
                      ? 'Enregistrer'
                      : 'Update'
                    : isFrench
                    ? 'Créer l’objectif'
                    : 'Create Goal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
