import { BudgetItem, BudgetSummary, CategorySummary, Budget } from '@/types/budget';

export function calculateBudgetSummary(
  items: BudgetItem[],
  contingencyPercent: number = 12
): BudgetSummary {
  // Only calculate for items that aren't removed
  const activeItems = items.filter(item => item.status !== 'remove');
  
  const totalEstimatedMin = activeItems.reduce((sum, item) => sum + item.estimatedMin, 0);
  const totalEstimatedMax = activeItems.reduce((sum, item) => sum + item.estimatedMax, 0);
  const totalEstimatedAvg = (totalEstimatedMin + totalEstimatedMax) / 2;
  const totalActual = activeItems.reduce((sum, item) => sum + item.actual, 0);
  const totalTaxesAndFees = activeItems.reduce((sum, item) => sum + item.taxesAndFees, 0);
  
  const totalWithContingency = totalEstimatedAvg * (1 + contingencyPercent / 100);
  const variance = totalActual - totalEstimatedAvg;
  const variancePercent = totalEstimatedAvg > 0 ? (variance / totalEstimatedAvg) * 100 : 0;
  const isOverBudget = totalActual > totalEstimatedAvg;
  const remainingBudget = totalEstimatedAvg - totalActual;
  const percentSpent = totalEstimatedAvg > 0 ? (totalActual / totalEstimatedAvg) * 100 : 0;

  return {
    totalEstimatedMin,
    totalEstimatedMax,
    totalEstimatedAvg,
    totalActual,
    totalTaxesAndFees,
    totalWithContingency,
    variance,
    variancePercent,
    isOverBudget,
    remainingBudget,
    percentSpent,
  };
}

export function calculateCategorySummary(items: BudgetItem[]): CategorySummary[] {
  const activeItems = items.filter(item => item.status !== 'remove');
  const totalEstimated = activeItems.reduce(
    (sum, item) => sum + (item.estimatedMin + item.estimatedMax) / 2,
    0
  );

  return activeItems.map(item => {
    const estimatedAvg = (item.estimatedMin + item.estimatedMax) / 2;
    const variance = item.actual - estimatedAvg;
    const percentOfTotal = totalEstimated > 0 ? (estimatedAvg / totalEstimated) * 100 : 0;

    return {
      category: item.category,
      estimatedAvg,
      actual: item.actual,
      variance,
      percentOfTotal,
      priority: item.priority,
      isFlexible: item.isFlexible,
    };
  });
}

export function formatCurrency(
  amount: number,
  currency: string,
  abbreviated: boolean = false
): string {
  const symbols: { [key: string]: string } = {
    USD: '$',
    SAR: 'SAR ',
    EUR: '€',
    GBP: '£',
    JPY: '¥',
    CNY: '¥',
  };

  const symbol = symbols[currency] || currency + ' ';

  if (abbreviated) {
    if (Math.abs(amount) >= 1000000) {
      return `${symbol}${(amount / 1000000).toFixed(1)}M`;
    } else if (Math.abs(amount) >= 1000) {
      return `${symbol}${(amount / 1000).toFixed(0)}K`;
    }
  }

  return `${symbol}${amount.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function getBudgetHealthColor(percentSpent: number, isOverBudget: boolean): string {
  if (isOverBudget) return 'text-red-600';
  if (percentSpent > 90) return 'text-orange-600';
  if (percentSpent > 75) return 'text-yellow-600';
  return 'text-green-600';
}

export function getBudgetHealthLabel(percentSpent: number, isOverBudget: boolean): string {
  if (isOverBudget) return 'Over Budget';
  if (percentSpent > 90) return 'Near Limit';
  if (percentSpent > 75) return 'On Track';
  return 'Under Budget';
}

export function exportBudgetToJSON(budget: Budget): string {
  return JSON.stringify(budget, null, 2);
}

export function importBudgetFromJSON(json: string): Budget {
  return JSON.parse(json);
}

