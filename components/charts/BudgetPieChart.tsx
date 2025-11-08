'use client';

import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { BudgetItem, Currency } from '@/types/budget';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatAmount } from '@/lib/currency';

interface BudgetPieChartProps {
  items: BudgetItem[];
  currency: Currency;
}

const COLORS = [
  '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981',
  '#06b6d4', '#6366f1', '#f43f5e', '#84cc16', '#a855f7',
];

export function BudgetPieChart({ items, currency }: BudgetPieChartProps) {
  // Filter out removed items and calculate data
  const activeItems = items.filter(item => item.status !== 'remove');
  
  const data = activeItems.map(item => ({
    name: item.category,
    value: (item.estimatedMin + item.estimatedMax) / 2,
    actual: item.actual,
  }));

  // Sort by value and take top 10 for readability
  const sortedData = data.sort((a, b) => b.value - a.value);
  const topItems = sortedData.slice(0, 10);
  
  // If there are more items, group the rest as "Other"
  if (sortedData.length > 10) {
    const otherValue = sortedData
      .slice(10)
      .reduce((sum, item) => sum + item.value, 0);
    topItems.push({
      name: 'Other',
      value: otherValue,
      actual: 0,
    });
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border rounded-lg shadow-lg">
          <p className="font-semibold">{payload[0].name}</p>
          <p className="text-sm text-gray-600">
            Estimated: {formatAmount(payload[0].value, currency)}
          </p>
          {payload[0].payload.actual > 0 && (
            <p className="text-sm text-gray-600">
              Actual: {formatAmount(payload[0].payload.actual, currency)}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Budget Allocation</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={topItems}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(props: any) => {
                    const percent = props.percent;
                    return percent > 0.05 ? `${(percent * 100).toFixed(0)}%` : '';
                  }}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {topItems.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  formatter={(value) => {
                    if (value.length > 30) {
                      return value.substring(0, 27) + '...';
                    }
                    return value;
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

