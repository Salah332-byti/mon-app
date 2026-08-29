export type TransactionType = 'expense' | 'income';

export type CategoryId =
  | 'food'
  | 'groceries'
  | 'transport'
  | 'salary'
  | 'rent'
  | 'housing'
  | 'entertainment'
  | 'business'
  | 'savings'
  | 'shopping'
  | 'health'
  | 'utilities'
  | 'other';

export interface CategoryInfo {
  id: CategoryId;
  labelFr: string;
  labelEn: string;
  icon: string;
  colorClass: string;
  bgClass: string;
  textClass: string;
  defaultType: TransactionType;
}

export interface Transaction {
  id: string;
  title: string;
  amount: number; // in base currency (EUR or raw value)
  type: TransactionType;
  category: CategoryId;
  date: string; // ISO date string (YYYY-MM-DD)
  time?: string;
  note?: string;
  account?: string;
  createdAt: number;
}

export interface SavingsGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string;
  dueLabel?: string;
  category: string;
  icon: string;
  status: 'active' | 'completed' | 'paused';
  notes?: string;
  colorTheme?: string;
}

export type CurrencyCode = 'AED' | 'EUR' | 'USD' | 'MAD' | 'GBP' | 'CAD';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rateAgainstEUR: number; // 1 EUR = rate
  position: 'before' | 'after';
  label: string;
}

export interface KeyInsight {
  id: string;
  type: 'positive' | 'warning' | 'info';
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  icon: string;
}

export interface AppNotification {
  id: string;
  titleFr: string;
  titleEn: string;
  messageFr: string;
  messageEn: string;
  date: string;
  read: boolean;
  type: 'goal' | 'budget' | 'security' | 'tip';
}

export type NavigationTab = 'home' | 'history' | 'add' | 'stats' | 'goals';
export type Language = 'fr' | 'en';
