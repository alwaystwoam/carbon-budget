'use client';

import { useState, useEffect, useCallback } from 'react';
import { Budget, BudgetItem, Currency, BudgetSummary, BudgetItemStatus } from '@/types/budget';
import { SAMPLE_BUDGET } from '@/data/sample-budget';
import { saveBudgetToStorage, loadBudgetFromStorage } from '@/lib/storage';
import { calculateBudgetSummary } from '@/lib/calculations';
import { convertCurrency } from '@/lib/currency';

export function useBudget() {
  const [budget, setBudget] = useState<Budget>(SAMPLE_BUDGET);
  const [currentCurrency, setCurrentCurrency] = useState<Currency>('USD');
  const [isLoading, setIsLoading] = useState(true);

  // Load budget from localStorage on mount
  useEffect(() => {
    const savedBudget = loadBudgetFromStorage();
    if (savedBudget) {
      setBudget(savedBudget);
      setCurrentCurrency(savedBudget.metadata.baseCurrency);
    }
    setIsLoading(false);
  }, []);

  // Save to localStorage whenever budget changes
  useEffect(() => {
    if (!isLoading) {
      saveBudgetToStorage(budget);
    }
  }, [budget, isLoading]);

  const updateBudgetItem = useCallback((itemId: string, updates: Partial<BudgetItem>) => {
    setBudget((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === itemId ? { ...item, ...updates } : item
      ),
      lastModified: new Date().toISOString(),
    }));
  }, []);

  const addBudgetItem = useCallback((item: Omit<BudgetItem, 'id'>) => {
    const newItem: BudgetItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9),
    };
    setBudget((prev) => ({
      ...prev,
      items: [...prev.items, newItem],
      lastModified: new Date().toISOString(),
    }));
  }, []);

  const deleteBudgetItem = useCallback((itemId: string) => {
    setBudget((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== itemId),
      lastModified: new Date().toISOString(),
    }));
  }, []);

  const updateItemStatus = useCallback((itemId: string, status: BudgetItemStatus) => {
    updateBudgetItem(itemId, { status });
  }, [updateBudgetItem]);

  const changeCurrency = useCallback((newCurrency: Currency) => {
    setBudget((prev) => {
      const oldCurrency = prev.metadata.baseCurrency;
      
      // Convert all items to new currency
      const convertedItems = prev.items.map((item) => ({
        ...item,
        estimatedMin: convertCurrency(
          item.estimatedMin,
          oldCurrency,
          newCurrency,
          prev.metadata.exchangeRates
        ),
        estimatedMax: convertCurrency(
          item.estimatedMax,
          oldCurrency,
          newCurrency,
          prev.metadata.exchangeRates
        ),
        actual: convertCurrency(
          item.actual,
          oldCurrency,
          newCurrency,
          prev.metadata.exchangeRates
        ),
        taxesAndFees: convertCurrency(
          item.taxesAndFees,
          oldCurrency,
          newCurrency,
          prev.metadata.exchangeRates
        ),
        currency: newCurrency,
      }));

      return {
        ...prev,
        metadata: {
          ...prev.metadata,
          baseCurrency: newCurrency,
        },
        items: convertedItems,
        lastModified: new Date().toISOString(),
      };
    });
    setCurrentCurrency(newCurrency);
  }, []);

  const resetBudget = useCallback(() => {
    setBudget(SAMPLE_BUDGET);
    setCurrentCurrency(SAMPLE_BUDGET.metadata.baseCurrency);
  }, []);

  const getSummary = useCallback((): BudgetSummary => {
    return calculateBudgetSummary(budget.items, budget.contingencyPercent);
  }, [budget]);

  const updateMetadata = useCallback((updates: Partial<Budget['metadata']>) => {
    setBudget((prev) => ({
      ...prev,
      metadata: { ...prev.metadata, ...updates },
      lastModified: new Date().toISOString(),
    }));
  }, []);

  const importBudget = useCallback((importedBudget: Budget) => {
    setBudget(importedBudget);
    setCurrentCurrency(importedBudget.metadata.baseCurrency);
  }, []);

  return {
    budget,
    currentCurrency,
    isLoading,
    updateBudgetItem,
    addBudgetItem,
    deleteBudgetItem,
    updateItemStatus,
    changeCurrency,
    resetBudget,
    getSummary,
    updateMetadata,
    importBudget,
  };
}

