import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Transaction,
  SavingsGoal,
  CurrencyCode,
  Language,
  NavigationTab,
  AppNotification,
  KeyInsight,
} from '../types';
import {
  CURRENCIES,
  INITIAL_TRANSACTIONS,
  INITIAL_GOALS,
  INITIAL_INSIGHTS,
  INITIAL_NOTIFICATIONS,
} from '../data/mockData';

interface FinanceContextType {
  transactions: Transaction[];
  goals: SavingsGoal[];
  currency: CurrencyCode;
  language: Language;
  activeTab: NavigationTab;
  isAddModalOpen: boolean;
  selectedGoalForDeposit: SavingsGoal | null;
  selectedTransactionForEdit: Transaction | null;
  notifications: AppNotification[];
  insights: KeyInsight[];
  unreadNotificationCount: number;

  // Actions
  setCurrency: (code: CurrencyCode) => void;
  setLanguage: (lang: Language) => void;
  setActiveTab: (tab: NavigationTab) => void;
  setIsAddModalOpen: (open: boolean) => void;
  setSelectedGoalForDeposit: (goal: SavingsGoal | null) => void;
  setSelectedTransactionForEdit: (tx: Transaction | null) => void;

  addTransaction: (tx: Omit<Transaction, 'id' | 'createdAt'>) => void;
  editTransaction: (id: string, updated: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;

  addGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  editGoal: (id: string, updated: Partial<SavingsGoal>) => void;
  deleteGoal: (id: string) => void;
  depositToGoal: (goalId: string, amount: number) => void;

  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  resetToDefaultData: () => void;

  // Calculators & Formatter
  formatCurrency: (amount: number, overrideCurrency?: CurrencyCode) => string;
  totalIncome: number;
  totalExpense: number;
  availableBalance: number;
  totalSavings: number;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // LocalStorage initialization
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    const saved = localStorage.getItem('mesfinances_currency');
    return (saved as CurrencyCode) || 'AED';
  });

  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('mesfinances_lang');
    return (saved as Language) || 'fr';
  });

  const [activeTab, setActiveTab] = useState<NavigationTab>('home');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedGoalForDeposit, setSelectedGoalForDeposit] = useState<SavingsGoal | null>(null);
  const [selectedTransactionForEdit, setSelectedTransactionForEdit] = useState<Transaction | null>(null);

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('mesfinances_tx');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_TRANSACTIONS;
  });

  const [goals, setGoals] = useState<SavingsGoal[]>(() => {
    const saved = localStorage.getItem('mesfinances_goals');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_GOALS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('mesfinances_notifs');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_NOTIFICATIONS;
  });

  const [insights] = useState<KeyInsight[]>(INITIAL_INSIGHTS);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('mesfinances_currency', currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem('mesfinances_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('mesfinances_tx', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('mesfinances_goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('mesfinances_notifs', JSON.stringify(notifications));
  }, [notifications]);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  // Finance calculations
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  // Available balance
  const initialBaseBalance = 10100; // Starting anchor
  const availableBalance = initialBaseBalance + totalIncome - totalExpense;

  const totalSavings = goals.reduce((acc, curr) => acc + curr.currentAmount, 0);

  const formatCurrency = (amount: number, overrideCurrency?: CurrencyCode): string => {
    const currCode = overrideCurrency || currency;
    const config = CURRENCIES[currCode] || CURRENCIES.AED;

    // Convert amount if base is AED:
    // Base amount is treated as 1:1 with AED
    const rateAED = CURRENCIES.AED.rateAgainstEUR; // 4.0
    const targetRate = config.rateAgainstEUR;
    // ratio = targetRate / rateAED
    const converted = amount * (targetRate / rateAED);

    const isFrench = language === 'fr';
    const formattedNumber = converted.toLocaleString(isFrench ? 'fr-FR' : 'en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    if (config.position === 'before') {
      return `${config.symbol}${formattedNumber}`;
    }
    return `${formattedNumber} ${config.symbol}`;
  };

  const addTransaction = (tx: Omit<Transaction, 'id' | 'createdAt'>) => {
    const newTx: Transaction = {
      ...tx,
      id: `tx-${Date.now()}`,
      createdAt: Date.now(),
    };
    setTransactions((prev) => [newTx, ...prev]);

    // Add a notification
    const isIncome = tx.type === 'income';
    const notif: AppNotification = {
      id: `notif-${Date.now()}`,
      titleFr: isIncome ? 'Revenu ajouté' : 'Dépense enregistrée',
      titleEn: isIncome ? 'Income added' : 'Expense recorded',
      messageFr: `${tx.title}: ${formatCurrency(tx.amount)}`,
      messageEn: `${tx.title}: ${formatCurrency(tx.amount)}`,
      date: language === 'fr' ? "À l'instant" : 'Just now',
      read: false,
      type: 'budget',
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  const editTransaction = (id: string, updated: Partial<Transaction>) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updated } : t))
    );
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const addGoal = (goal: Omit<SavingsGoal, 'id'>) => {
    const newGoal: SavingsGoal = {
      ...goal,
      id: `goal-${Date.now()}`,
    };
    setGoals((prev) => [...prev, newGoal]);
  };

  const editGoal = (id: string, updated: Partial<SavingsGoal>) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, ...updated } : g))
    );
  };

  const deleteGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const depositToGoal = (goalId: string, amount: number) => {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id === goalId) {
          const newCurrent = Math.min(g.targetAmount, g.currentAmount + amount);
          const reached = newCurrent >= g.targetAmount;
          if (reached && g.currentAmount < g.targetAmount) {
            // Confetti celebration!
            try {
              confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
              });
            } catch (e) {
              console.error(e);
            }
          }
          return {
            ...g,
            currentAmount: newCurrent,
            status: reached ? 'completed' : g.status,
          };
        }
        return g;
      })
    );

    // Also optionally record as savings expense/deposit
    const goal = goals.find((g) => g.id === goalId);
    if (goal) {
      addTransaction({
        title: `Épargne: ${goal.title}`,
        amount,
        type: 'expense',
        category: 'savings',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        note: `Versement sur l'objectif "${goal.title}"`,
      });
    }
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const resetToDefaultData = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setGoals(INITIAL_GOALS);
    setNotifications(INITIAL_NOTIFICATIONS);
    localStorage.removeItem('mesfinances_tx');
    localStorage.removeItem('mesfinances_goals');
    localStorage.removeItem('mesfinances_notifs');
  };

  const unreadNotificationCount = notifications.filter((n) => !n.read).length;

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        goals,
        currency,
        language,
        activeTab,
        isAddModalOpen,
        selectedGoalForDeposit,
        selectedTransactionForEdit,
        notifications,
        insights,
        unreadNotificationCount,

        setCurrency,
        setLanguage,
        setActiveTab,
        setIsAddModalOpen,
        setSelectedGoalForDeposit,
        setSelectedTransactionForEdit,

        addTransaction,
        editTransaction,
        deleteTransaction,

        addGoal,
        editGoal,
        deleteGoal,
        depositToGoal,

        markNotificationAsRead,
        markAllNotificationsAsRead,
        resetToDefaultData,

        formatCurrency,
        totalIncome,
        totalExpense,
        availableBalance,
        totalSavings,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
