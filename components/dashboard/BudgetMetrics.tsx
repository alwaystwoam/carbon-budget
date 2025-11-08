'use client';

import { motion } from 'framer-motion';
import { BudgetSummary, Currency } from '@/types/budget';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown, DollarSign, AlertCircle, Target, PiggyBank } from 'lucide-react';
import { formatAmount } from '@/lib/currency';
import { getBudgetHealthColor, getBudgetHealthLabel } from '@/lib/calculations';

interface BudgetMetricsProps {
  summary: BudgetSummary;
  currency: Currency;
}

export function BudgetMetrics({ summary, currency }: BudgetMetricsProps) {
  const healthColor = getBudgetHealthColor(summary.percentSpent, summary.isOverBudget);
  const healthLabel = getBudgetHealthLabel(summary.percentSpent, summary.isOverBudget);

  const metrics = [
    {
      title: 'Total Budget',
      value: formatAmount(summary.totalEstimatedAvg, currency),
      icon: DollarSign,
      description: `${formatAmount(summary.totalEstimatedMin, currency)} - ${formatAmount(summary.totalEstimatedMax, currency)}`,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Actual Spending',
      value: formatAmount(summary.totalActual, currency),
      icon: TrendingUp,
      description: `${summary.percentSpent.toFixed(1)}% of budget`,
      color: summary.isOverBudget ? 'text-red-600' : 'text-green-600',
      bgColor: summary.isOverBudget ? 'bg-red-50' : 'bg-green-50',
    },
    {
      title: 'Variance',
      value: formatAmount(Math.abs(summary.variance), currency),
      icon: summary.variance >= 0 ? TrendingUp : TrendingDown,
      description: `${summary.variancePercent > 0 ? '+' : ''}${summary.variancePercent.toFixed(1)}%`,
      color: summary.variance >= 0 ? 'text-red-600' : 'text-green-600',
      bgColor: summary.variance >= 0 ? 'bg-red-50' : 'bg-green-50',
    },
    {
      title: 'Remaining',
      value: formatAmount(Math.abs(summary.remainingBudget), currency),
      icon: summary.remainingBudget >= 0 ? PiggyBank : AlertCircle,
      description: summary.remainingBudget >= 0 ? 'Under budget' : 'Over budget',
      color: summary.remainingBudget >= 0 ? 'text-green-600' : 'text-red-600',
      bgColor: summary.remainingBudget >= 0 ? 'bg-green-50' : 'bg-red-50',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Budget Health Indicator */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Budget Health</CardTitle>
              <Badge
                variant={summary.isOverBudget ? 'destructive' : 'default'}
                className="text-sm"
              >
                {healthLabel}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Progress</span>
                <span className={`font-semibold ${healthColor}`}>
                  {summary.percentSpent.toFixed(1)}%
                </span>
              </div>
              <Progress
                value={Math.min(summary.percentSpent, 100)}
                className="h-3"
              />
              <p className="text-xs text-gray-500 mt-2">
                {summary.totalActual === 0
                  ? 'No spending recorded yet'
                  : `${formatAmount(summary.totalActual, currency)} spent of ${formatAmount(summary.totalEstimatedAvg, currency)} budgeted`}
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
          >
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                    <p className="text-2xl font-bold mt-2">{metric.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{metric.description}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                    <metric.icon className={`w-6 h-6 ${metric.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

