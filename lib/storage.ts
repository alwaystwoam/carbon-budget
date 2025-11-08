import { Budget } from '@/types/budget';

const STORAGE_KEY = 'event-budget-data';
const ONBOARDING_KEY = 'event-budget-onboarding-complete';

export function saveBudgetToStorage(budget: Budget): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(budget));
    } catch (error) {
      console.error('Error saving budget to localStorage:', error);
    }
  }
}

export function loadBudgetFromStorage(): Budget | null {
  if (typeof window !== 'undefined') {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (error) {
      console.error('Error loading budget from localStorage:', error);
    }
  }
  return null;
}

export function clearBudgetStorage(): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(ONBOARDING_KEY);
    } catch (error) {
      console.error('Error clearing budget storage:', error);
    }
  }
}

export function setOnboardingComplete(complete: boolean): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(ONBOARDING_KEY, complete.toString());
    } catch (error) {
      console.error('Error saving onboarding status:', error);
    }
  }
}

export function isOnboardingComplete(): boolean {
  if (typeof window !== 'undefined') {
    try {
      const data = localStorage.getItem(ONBOARDING_KEY);
      return data === 'true';
    } catch (error) {
      console.error('Error loading onboarding status:', error);
    }
  }
  return false;
}

export function exportBudget(budget: Budget): void {
  const dataStr = JSON.stringify(budget, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${budget.metadata.eventName.replace(/\s+/g, '-')}-budget.json`;
  link.click();
  URL.revokeObjectURL(url);
}

export function importBudget(file: File): Promise<Budget> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const budget = JSON.parse(e.target?.result as string);
        resolve(budget);
      } catch (error) {
        reject(new Error('Invalid budget file format'));
      }
    };
    reader.onerror = () => reject(new Error('Error reading file'));
    reader.readAsText(file);
  });
}

