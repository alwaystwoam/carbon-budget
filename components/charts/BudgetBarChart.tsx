'use client';

import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { BudgetItem, Currency } from '@/types/budget';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatAmount } from '@/lib/currency';

interface BudgetBarChartProps {
  items: BudgetItem[];
  currency: Currency;
}

export function BudgetBarChart({ items, currency }: BudgetBarChartProps) {
  // Filter out removed items
  const activeItems = items.filter(item => item.status !== 'remove');
  
  const data = activeItems.map(item => ({
    name: item.category.length > 20 
      ? item.category.substring(0, 17) + '...'
      : item.category,
    fullName: item.category,
    estimated: (item.estimatedMin + item.estimatedMax) / 2,
    actual: item.actual,
  }));

  // Sort by estimated value and take top 15
  const sortedData = data
    .sort((a, b) => b.estimated - a.estimated)
    .slice(0, 15);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border rounded-lg shadow-lg">
          <p className="font-semibold mb-2">{payload[0].payload.fullName}</p>
          <p className="text-sm text-blue-600">
            Estimated: {formatAmount(payload[0].value, currency)}
          </p>
          {payload[1] && (
            <p className="text-sm text-purple-600">
              Actual: {formatAmount(payload[1].value, currency)}
            </p>
          )}
          {payload[1] && payload[1].value > 0 && (
            <p className="text-sm text-gray-600 mt-1">
              Variance: {formatAmount(Math.abs(payload[1].value - payload[0].value), currency)}
              {payload[1].value > payload[0].value ? ' over' : ' under'}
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
      transition={{ delay: 0.3 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Estimated vs Actual Spending</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={sortedData}
                margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
              >
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="name" 
                  angle={-45}
                  textAnchor="end"
                  height={100}
                  tick={{ fontSize: 11 }}
                />
                <YAxis 
                  tickFormatter={(value) => formatAmount(value, currency, { abbreviated: true })}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="estimated" fill="#3b82f6" name="Estimated" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actual" fill="#8b5cf6" name="Actual" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

