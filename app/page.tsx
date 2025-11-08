'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useBudget } from '@/hooks/useBudget';
import { OnboardingFlow } from '@/components/onboarding/OnboardingFlow';
import { BudgetHeader } from '@/components/dashboard/BudgetHeader';
import { BudgetMetrics } from '@/components/dashboard/BudgetMetrics';
import { BudgetPieChart } from '@/components/charts/BudgetPieChart';
import { BudgetBarChart } from '@/components/charts/BudgetBarChart';
import { BudgetItemList } from '@/components/budget/BudgetItemList';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { isOnboardingComplete, setOnboardingComplete } from '@/lib/storage';
import { exportBudget, importBudget } from '@/lib/storage';
import { FileText } from 'lucide-react';
import { toast } from 'sonner';
import { BudgetItemStatus } from '@/types/budget';

export default function Home() {
  const {
    budget,
    currentCurrency,
    isLoading,
    updateBudgetItem,
    addBudgetItem,
    deleteBudgetItem,
    changeCurrency,
    resetBudget,
    getSummary,
    importBudget: importBudgetData,
  } = useBudget();

  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    if (!isLoading && !isOnboardingComplete()) {
      setShowOnboarding(true);
    }
  }, [isLoading]);

  const handleOnboardingComplete = (selections: { [key: string]: BudgetItemStatus }) => {
    // Update all items with their selections
    Object.entries(selections).forEach(([itemId, status]) => {
      updateBudgetItem(itemId, { status });
    });
    
    setOnboardingComplete(true);
    setShowOnboarding(false);
    toast.success('Budget customized successfully!');
  };

  const handleExport = () => {
    exportBudget(budget);
    toast.success('Budget exported successfully!');
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        try {
          const imported = await importBudget(file);
          importBudgetData(imported);
          toast.success('Budget imported successfully!');
        } catch (error) {
          toast.error('Failed to import budget');
        }
      }
    };
    input.click();
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset to the default budget? This will lose all your changes.')) {
      resetBudget();
      setOnboardingComplete(false);
      toast.success('Budget reset to default');
    }
  };

  const handleCustomizeBudget = () => {
    setShowOnboarding(true);
    toast.info('Customize which items to keep, maybe, or remove');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading budget...</p>
        </div>
      </div>
    );
  }

  if (showOnboarding) {
    return (
      <OnboardingFlow
        items={budget.items}
        onComplete={handleOnboardingComplete}
      />
    );
  }

  const summary = getSummary();

  return (
    <div className="min-h-screen bg-white">
      <BudgetHeader
        metadata={budget.metadata}
        currentCurrency={currentCurrency}
        onCurrencyChange={changeCurrency}
        onExport={handleExport}
        onImport={handleImport}
        onReset={handleReset}
        onCustomizeBudget={handleCustomizeBudget}
      />

      <div className="container mx-auto px-4 py-8">
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex justify-end"
        >
          <Link href="/summary">
            <Button variant="outline">
              <FileText className="w-4 h-4 mr-2" />
              View Summary Report
            </Button>
          </Link>
        </motion.div>

        {/* Metrics */}
        <BudgetMetrics summary={summary} currency={currentCurrency} />

        {/* Charts and Budget Items */}
        <div className="mt-8">
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="items">Budget Items</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <BudgetPieChart items={budget.items} currency={currentCurrency} />
                <BudgetBarChart items={budget.items} currency={currentCurrency} />
              </div>
            </TabsContent>

            <TabsContent value="items">
              <BudgetItemList
                items={budget.items}
                currency={currentCurrency}
                onUpdateItem={updateBudgetItem}
                onDeleteItem={deleteBudgetItem}
                onAddItem={addBudgetItem}
              />
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <BudgetBarChart items={budget.items} currency={currentCurrency} />
                <BudgetPieChart items={budget.items} currency={currentCurrency} />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
