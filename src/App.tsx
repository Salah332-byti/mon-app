import React, { useState } from 'react';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import { TopAppBar } from './components/TopAppBar';
import { BottomNavBar } from './components/BottomNavBar';
import { HomeView } from './components/HomeView';
import { HistoryView } from './components/HistoryView';
import { StatsView } from './components/StatsView';
import { GoalsView } from './components/GoalsView';
import { AddTransactionModal } from './components/AddTransactionModal';
import { GoalDetailModal } from './components/GoalDetailModal';
import { TransactionDetailModal } from './components/TransactionDetailModal';
import { NotificationsModal } from './components/NotificationsModal';

const MainLayout: React.FC = () => {
  const {
    activeTab,
    isAddModalOpen,
    setIsAddModalOpen,
    selectedGoalForDeposit,
    setSelectedGoalForDeposit,
    selectedTransactionForEdit,
    setSelectedTransactionForEdit,
  } = useFinance();

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#080808] text-[#e0e0e0] relative selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Ambient background glows */}
      <div className="ambient-blob-1" />
      <div className="ambient-blob-2" />

      {/* Top Header Bar */}
      <TopAppBar onOpenNotifications={() => setIsNotificationsOpen(true)} />

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pt-20 md:pt-24 min-h-[calc(100vh-80px)] relative z-10">
        {activeTab === 'home' && <HomeView />}
        {activeTab === 'history' && <HistoryView />}
        {activeTab === 'stats' && <StatsView />}
        {activeTab === 'goals' && <GoalsView />}
      </main>

      {/* Bottom Navigation for Mobile */}
      <BottomNavBar />

      {/* Modals & Dialogs */}
      <AddTransactionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      <GoalDetailModal
        goal={selectedGoalForDeposit}
        onClose={() => setSelectedGoalForDeposit(null)}
      />

      <TransactionDetailModal
        transaction={selectedTransactionForEdit}
        onClose={() => setSelectedTransactionForEdit(null)}
      />

      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <FinanceProvider>
      <MainLayout />
    </FinanceProvider>
  );
}
