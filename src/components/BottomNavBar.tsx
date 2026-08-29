import React from 'react';
import { Home, History, Plus, BarChart3, Flag } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { NavigationTab } from '../types';

export const BottomNavBar: React.FC = () => {
  const { activeTab, setActiveTab, setIsAddModalOpen, language } = useFinance();
  const isFrench = language === 'fr';

  const navItems: { id: NavigationTab; labelFr: string; labelEn: string; icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }> }[] = [
    { id: 'home', labelFr: 'Accueil', labelEn: 'Home', icon: Home },
    { id: 'history', labelFr: 'Activité', labelEn: 'Activity', icon: History },
    { id: 'add', labelFr: 'Ajouter', labelEn: 'Add', icon: Plus },
    { id: 'stats', labelFr: 'Stats', labelEn: 'Stats', icon: BarChart3 },
    { id: 'goals', labelFr: 'Objectifs', labelEn: 'Goals', icon: Flag },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-3 py-2.5 pb-safe z-40 bg-[#080808]/95 backdrop-blur-xl border-t border-white/5 md:hidden">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        const isAdd = item.id === 'add';
        const label = isFrench ? item.labelFr : item.labelEn;

        if (isAdd) {
          return (
            <button
              key={item.id}
              onClick={() => setIsAddModalOpen(true)}
              className="flex flex-col items-center justify-center -mt-5 group active:scale-95"
            >
              <div className="w-12 h-12 rounded-full bg-indigo-600 border border-indigo-400/30 flex items-center justify-center text-white shadow-[0_0_16px_rgba(99,102,241,0.5)] group-hover:bg-indigo-500 transition-all">
                <Plus size={22} className="stroke-[2.5]" />
              </div>
              <span className="text-[10px] font-semibold text-white/50 mt-1 uppercase tracking-wider">{label}</span>
            </button>
          );
        }

        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-xl transition-all duration-150 active:scale-90 ${
              isActive
                ? 'text-white font-bold bg-white/5 border border-white/10'
                : 'text-white/40 hover:text-white'
            }`}
          >
            <Icon
              size={20}
              strokeWidth={isActive ? 2.5 : 1.8}
              className={`transition-transform duration-200 ${isActive ? 'scale-110 text-indigo-400' : ''}`}
            />
            <span className="text-[10px] font-medium mt-1 uppercase tracking-wider leading-tight">{label}</span>
          </button>
        );
      })}
    </nav>
  );
};
