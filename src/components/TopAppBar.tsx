import React, { useState } from 'react';
import { Bell, ChevronDown, Check, Globe, RefreshCw, Sparkles, User } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { CURRENCIES } from '../data/mockData';
import { CurrencyCode } from '../types';

interface TopAppBarProps {
  onOpenNotifications: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({ onOpenNotifications }) => {
  const {
    currency,
    setCurrency,
    language,
    setLanguage,
    activeTab,
    setActiveTab,
    setIsAddModalOpen,
    unreadNotificationCount,
    resetToDefaultData,
  } = useFinance();

  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const avatarUrl =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB6NEOUF6mNTulIbtE3ulOmQ1oAyZAvkDu8a3RsvrsKePfH6RgF0wiIMdkxEM-3dli9gch539EHepwe2eP8Vnv6lPR33czx4LAvnE2_XG90gInHEnhnh_Dy6VwjhCpCcPJVzPvio1I8qRRmocZjfK4o6PK-xU38-YmrYbmIF3D7Lspc4HZQgxchEQBqhmMpzwWTL4dqyH5bPs8QlhTErSrcig_u6k46sx4NmEK7s-DpcOddKXKIMPRFUg';

  const isFrench = language === 'fr';

  return (
    <header className="fixed top-0 w-full z-40 bg-[#080808]/90 backdrop-blur-xl border-b border-white/5 transition-all">
      <div className="flex justify-between items-center px-4 md:px-8 w-full h-20 max-w-5xl mx-auto">
        {/* Left: Brand + Profile Avatar */}
        <div className="flex items-center gap-3 md:gap-4">
          <div className="relative">
            <button
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              className="flex items-center gap-2 p-0.5 rounded-full hover:ring-2 hover:ring-indigo-500/40 transition-all active:scale-95 group"
              aria-label="User Profile"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden bg-[#151515] border border-white/10 flex items-center justify-center shrink-0 relative">
                <img
                  src={avatarUrl}
                  alt="Portrait utilisateur"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-[#080808] shadow-[0_0_8px_rgba(74,222,128,0.7)]" />
              </div>
            </button>

            {/* Profile Dropdown */}
            {isProfileMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsProfileMenuOpen(false)}
                />
                <div className="absolute left-0 mt-3 w-64 bg-[#0c0c0c] rounded-2xl shadow-2xl border border-white/10 p-3 z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-xl">
                  <div className="flex items-center gap-3 p-2 border-b border-white/5 pb-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-[#151515] border border-white/10">
                      <img src={avatarUrl} alt="Salma" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-white">Salma M.</p>
                      <p className="text-[11px] font-mono text-indigo-400 uppercase tracking-wider">Premium Member</p>
                    </div>
                  </div>

                  <div className="py-2 space-y-1">
                    <div className="flex items-center justify-between px-3 py-2 text-xs text-white/70 rounded-xl hover:bg-white/5">
                      <span className="flex items-center gap-2">
                        <Globe size={14} className="text-indigo-400" />
                        {isFrench ? 'Langue' : 'Language'}
                      </span>
                      <div className="flex bg-white/5 border border-white/10 rounded-lg p-0.5">
                        <button
                          onClick={() => setLanguage('fr')}
                          className={`px-2 py-0.5 rounded-md text-[10px] uppercase tracking-wider font-semibold transition-colors ${
                            isFrench ? 'bg-indigo-600 text-white shadow-sm' : 'text-white/40 hover:text-white'
                          }`}
                        >
                          FR
                        </button>
                        <button
                          onClick={() => setLanguage('en')}
                          className={`px-2 py-0.5 rounded-md text-[10px] uppercase tracking-wider font-semibold transition-colors ${
                            !isFrench ? 'bg-indigo-600 text-white shadow-sm' : 'text-white/40 hover:text-white'
                          }`}
                        >
                          EN
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        resetToDefaultData();
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs text-white/60 hover:text-white hover:bg-white/5 rounded-xl transition-colors text-left"
                    >
                      <RefreshCw size={14} className="text-indigo-400" />
                      {isFrench ? 'Réinitialiser les données' : 'Reset demo data'}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-[0_0_12px_rgba(99,102,241,0.4)] group-hover:scale-105 transition-transform">
              <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
            </div>
            <span className="text-base md:text-lg font-semibold tracking-tight text-white group-hover:text-indigo-200 transition-colors uppercase">
              MES<span className="text-indigo-400 font-light">FINANCES</span>
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex gap-7 items-center text-[11px] uppercase tracking-[0.2em] font-medium">
          <button
            onClick={() => setActiveTab('home')}
            className={`pb-1 transition-all ${
              activeTab === 'home'
                ? 'text-white border-b-2 border-indigo-400 font-bold'
                : 'text-white/40 hover:text-white'
            }`}
          >
            {isFrench ? 'Tableau de bord' : 'Dashboard'}
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`pb-1 transition-all ${
              activeTab === 'history'
                ? 'text-white border-b-2 border-indigo-400 font-bold'
                : 'text-white/40 hover:text-white'
            }`}
          >
            {isFrench ? 'Historique' : 'Activity'}
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`pb-1 transition-all ${
              activeTab === 'stats'
                ? 'text-white border-b-2 border-indigo-400 font-bold'
                : 'text-white/40 hover:text-white'
            }`}
          >
            {isFrench ? 'Analyses' : 'Analytics'}
          </button>
          <button
            onClick={() => setActiveTab('goals')}
            className={`pb-1 transition-all ${
              activeTab === 'goals'
                ? 'text-white border-b-2 border-indigo-400 font-bold'
                : 'text-white/40 hover:text-white'
            }`}
          >
            {isFrench ? 'Objectifs' : 'Goals'}
          </button>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-3.5 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] uppercase tracking-[0.15em] font-bold shadow-[0_0_12px_rgba(99,102,241,0.35)] transition-all active:scale-95 ml-1"
          >
            + {isFrench ? 'Transaction' : 'Entry'}
          </button>
        </nav>

        {/* Right Controls: Currency Selector & Notifications */}
        <div className="flex items-center gap-3">
          {/* Currency Switcher */}
          <div className="relative">
            <button
              onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
              className="flex items-center gap-1.5 text-xs font-mono font-medium text-white/80 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full transition-all border border-white/10"
            >
              <span>{currency}</span>
              <ChevronDown size={13} className="text-white/40" />
            </button>

            {isCurrencyDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsCurrencyDropdownOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-[#0c0c0c] rounded-2xl shadow-2xl border border-white/10 p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-xl">
                  <p className="px-2.5 py-1.5 text-[10px] font-semibold text-white/30 uppercase tracking-[0.2em]">
                    {isFrench ? 'Devise' : 'Currency'}
                  </p>
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                    <button
                      key={code}
                      onClick={() => {
                        setCurrency(code);
                        setIsCurrencyDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-xl transition-colors font-mono ${
                        currency === code
                          ? 'bg-indigo-600/20 text-indigo-300 font-bold border border-indigo-500/30'
                          : 'text-white/70 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span>{CURRENCIES[code].label}</span>
                      {currency === code && <Check size={14} className="text-indigo-400" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Notifications Button */}
          <button
            onClick={onOpenNotifications}
            className="w-10 h-10 rounded-full bg-[#111111] border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all relative active:scale-95"
            aria-label="Notifications"
          >
            <Bell size={18} />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-400 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.9)] animate-pulse" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
