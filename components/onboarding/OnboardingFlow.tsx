'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BudgetItem, BudgetItemStatus } from '@/types/budget';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Check, X, HelpCircle, ChevronRight } from 'lucide-react';
import { formatAmount } from '@/lib/currency';

interface OnboardingFlowProps {
  items: BudgetItem[];
  onComplete: (selections: { [key: string]: BudgetItemStatus }) => void;
}

export function OnboardingFlow({ items, onComplete }: OnboardingFlowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  // Initialize with current item statuses
  const [selections, setSelections] = useState<{ [key: string]: BudgetItemStatus }>(() => {
    const initial: { [key: string]: BudgetItemStatus } = {};
    items.forEach(item => {
      initial[item.id] = item.status;
    });
    return initial;
  });
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

  const currentItem = items[currentIndex];
  const progress = ((currentIndex + 1) / items.length) * 100;
  const currentSelection = selections[currentItem.id];

  // Calculate total budget based on current selections
  const calculateTotals = () => {
    const activeItems = items.filter(item => {
      const status = selections[item.id];
      return status !== 'remove';
    });
    const total = activeItems.reduce((sum, item) => {
      return sum + (item.estimatedMin + item.estimatedMax) / 2;
    }, 0);
    
    const originalTotal = items.reduce((sum, item) => {
      return sum + (item.estimatedMin + item.estimatedMax) / 2;
    }, 0);
    
    return { 
      total, 
      originalTotal, 
      savings: originalTotal - total,
      activeCount: activeItems.length,
      totalCount: items.length,
      removedCount: items.length - activeItems.length
    };
  };

  const { total, originalTotal, savings, activeCount, totalCount, removedCount } = calculateTotals();

  const handleSelection = (status: BudgetItemStatus) => {
    setSelections({ ...selections, [currentItem.id]: status });
    
    if (currentIndex < items.length - 1) {
      setDirection('forward');
      setCurrentIndex(currentIndex + 1);
    } else {
      // All items reviewed, complete onboarding
      onComplete({ ...selections, [currentItem.id]: status });
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setDirection('backward');
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSkip = () => {
    // Mark all remaining as "keep"
    const remainingSelections = items.reduce((acc, item) => {
      if (!selections[item.id]) {
        acc[item.id] = 'keep';
      }
      return acc;
    }, { ...selections });
    onComplete(remainingSelections);
  };

  const variants = {
    enter: (direction: 'forward' | 'backward') => ({
      x: direction === 'forward' ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: 'forward' | 'backward') => ({
      zIndex: 0,
      x: direction === 'forward' ? -1000 : 1000,
      opacity: 0,
    }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          >
            Let's Customize Your Budget
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600"
          >
            Review each budget item and decide what you need for your event
          </motion.p>
          
          {/* Budget Total Display */}
          <motion.div
            key={`total-${total}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="mt-6 bg-white rounded-xl shadow-lg p-6 border-2 border-blue-100"
          >
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <div className="text-center">
                <div className="text-sm text-gray-600 mb-1">Current Total Budget</div>
                <motion.div 
                  key={total}
                  initial={{ scale: 1.1, color: '#3b82f6' }}
                  animate={{ scale: 1, color: '#2563eb' }}
                  className="text-3xl font-bold text-blue-600"
                >
                  {formatAmount(total, currentItem.currency, { abbreviated: true })}
                </motion.div>
                <div className="text-xs text-gray-500 mt-1">
                  {activeCount} of {totalCount} items included
                </div>
              </div>
              
              {savings > 0 && (
                <>
                  <div className="hidden md:block text-gray-400 text-2xl">→</div>
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-center"
                  >
                    <div className="text-sm text-green-600 mb-1">💰 You're Saving</div>
                    <div className="text-2xl font-bold text-green-600">
                      {formatAmount(savings, currentItem.currency, { abbreviated: true })}
                    </div>
                    <div className="text-xs text-gray-500">
                      {((savings / originalTotal) * 100).toFixed(1)}% reduction • {removedCount} items removed
                    </div>
                  </motion.div>
                </>
              )}
            </div>
          </motion.div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>{currentIndex + 1} of {items.length}</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Card Stack */}
        <div className="relative h-[500px] mb-6">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="absolute inset-0"
            >
              <Card className="h-full shadow-xl border-2">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl mb-2">{currentItem.category}</CardTitle>
                      <CardDescription className="text-base">
                        {currentItem.notes || 'Budget item for your event'}
                      </CardDescription>
                    </div>
                    <Badge
                      variant={
                        currentItem.priority === 'Essential'
                          ? 'destructive'
                          : currentItem.priority === 'Important'
                          ? 'default'
                          : 'secondary'
                      }
                    >
                      {currentItem.priority}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Budget Range */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-2">Estimated Cost Range</div>
                    <div className="text-3xl font-bold text-gray-900">
                      {formatAmount(currentItem.estimatedMin, currentItem.currency)} -{' '}
                      {formatAmount(currentItem.estimatedMax, currentItem.currency)}
                    </div>
                    {currentItem.taxesAndFees > 0 && (
                      <div className="text-sm text-gray-600 mt-2">
                        + {formatAmount(currentItem.taxesAndFees, currentItem.currency)} in taxes & fees
                      </div>
                    )}
                  </div>

                  {/* Properties */}
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <div className="text-sm text-gray-600">Flexibility</div>
                      <div className="font-semibold">
                        {currentItem.isFlexible ? 'Flexible' : 'Fixed'}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-gray-600">Priority</div>
                      <div className="font-semibold">{currentItem.priority}</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-3 gap-3 pt-4">
                    <Button
                      variant="outline"
                      size="lg"
                      className={`h-24 flex-col gap-2 border-2 hover:border-red-500 hover:bg-red-50 ${
                        currentSelection === 'remove' ? 'border-red-500 bg-red-50' : ''
                      }`}
                      onClick={() => handleSelection('remove')}
                    >
                      <X className="w-6 h-6 text-red-500" />
                      <span>Remove</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className={`h-24 flex-col gap-2 border-2 hover:border-yellow-500 hover:bg-yellow-50 ${
                        currentSelection === 'maybe' ? 'border-yellow-500 bg-yellow-50' : ''
                      }`}
                      onClick={() => handleSelection('maybe')}
                    >
                      <HelpCircle className="w-6 h-6 text-yellow-500" />
                      <span>Maybe</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className={`h-24 flex-col gap-2 border-2 hover:border-green-500 hover:bg-green-50 ${
                        currentSelection === 'keep' || currentSelection === 'pending' ? 'border-green-500 bg-green-50' : ''
                      }`}
                      onClick={() => handleSelection('keep')}
                    >
                      <Check className="w-6 h-6 text-green-500" />
                      <span>Keep</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentIndex === 0}
          >
            ← Back
          </Button>
          <Button variant="ghost" onClick={handleSkip}>
            Skip All <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}

