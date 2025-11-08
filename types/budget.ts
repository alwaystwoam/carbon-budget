export type Currency = 'USD' | 'SAR' | 'EUR' | 'GBP' | 'JPY' | 'CNY';

export type Priority = 'Essential' | 'Important' | 'Optional';

export type BudgetItemStatus = 'keep' | 'maybe' | 'remove' | 'pending';

export interface BudgetItem {
  id: string;
  category: string;
  estimatedMin: number;
  estimatedMax: number;
  actual: number;
  taxesAndFees: number;
  priority: Priority;
  isFlexible: boolean;
  currency: Currency;
  status: BudgetItemStatus;
  notes?: string;
}

export interface ExchangeRates {
  [key: string]: number; // Currency code to USD rate
}

export interface BudgetMetadata {
  eventName: string;
  location: string;
  startDate: string;
  endDate: string;
  duration: number; // in days
  expectedAttendance: number;
  baseCurrency: Currency;
  exchangeRates: ExchangeRates;
}

export interface Budget {
  metadata: BudgetMetadata;
  items: BudgetItem[];
  contingencyPercent: number;
  lastModified: string;
}

export interface BudgetSummary {
  totalEstimatedMin: number;
  totalEstimatedMax: number;
  totalEstimatedAvg: number;
  totalActual: number;
  totalTaxesAndFees: number;
  totalWithContingency: number;
  variance: number;
  variancePercent: number;
  isOverBudget: boolean;
  remainingBudget: number;
  percentSpent: number;
}

export interface CategorySummary {
  category: string;
  estimatedAvg: number;
  actual: number;
  variance: number;
  percentOfTotal: number;
  priority: Priority;
  isFlexible: boolean;
}

// Helper type for onboarding
export interface OnboardingItem extends BudgetItem {
  description?: string;
  icon?: string;
}

