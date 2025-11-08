'use client';

import { useBudget } from '@/hooks/useBudget';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Printer } from 'lucide-react';
import Link from 'next/link';
import { formatAmount } from '@/lib/currency';
import { motion } from 'framer-motion';

export default function SummaryPage() {
  const { budget, currentCurrency, getSummary } = useBudget();
  const summary = getSummary();
  const activeItems = budget.items.filter(item => item.status !== 'remove');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header - Hidden in print */}
      <div className="print:hidden bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <Button onClick={handlePrint}>
            <Printer className="w-4 h-4 mr-2" />
            Print / Save as PDF
          </Button>
        </div>
      </div>

      {/* Summary Content */}
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">{budget.metadata.eventName}</h1>
          <p className="text-gray-600">Budget Summary Report</p>
          <p className="text-sm text-gray-500 mt-2">
            {new Date(budget.metadata.startDate).toLocaleDateString()} -{' '}
            {new Date(budget.metadata.endDate).toLocaleDateString()} • {budget.metadata.location}
          </p>
          <p className="text-sm text-gray-500">
            Expected Attendance: {budget.metadata.expectedAttendance.toLocaleString()}
          </p>
        </motion.div>

        {/* Executive Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Executive Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Total Budget</div>
                  <div className="text-2xl font-bold text-blue-900">
                    {formatAmount(summary.totalEstimatedAvg, currentCurrency, { abbreviated: true })}
                  </div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Actual Spending</div>
                  <div className="text-2xl font-bold text-purple-900">
                    {formatAmount(summary.totalActual, currentCurrency, { abbreviated: true })}
                  </div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Remaining</div>
                  <div className="text-2xl font-bold text-green-900">
                    {formatAmount(Math.abs(summary.remainingBudget), currentCurrency, { abbreviated: true })}
                  </div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">% Spent</div>
                  <div className="text-2xl font-bold text-orange-900">
                    {summary.percentSpent.toFixed(1)}%
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Detailed Budget Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Detailed Budget Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2 font-semibold">Category</th>
                      <th className="text-left py-3 px-2 font-semibold">Priority</th>
                      <th className="text-right py-3 px-2 font-semibold">Est. Min</th>
                      <th className="text-right py-3 px-2 font-semibold">Est. Max</th>
                      <th className="text-right py-3 px-2 font-semibold">Actual</th>
                      <th className="text-right py-3 px-2 font-semibold">Variance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeItems.map((item, index) => {
                      const estimatedAvg = (item.estimatedMin + item.estimatedMax) / 2;
                      const variance = item.actual - estimatedAvg;
                      
                      return (
                        <tr key={item.id} className={index % 2 === 0 ? 'bg-gray-50' : ''}>
                          <td className="py-3 px-2">
                            <div className="font-medium">{item.category}</div>
                            {item.notes && (
                              <div className="text-xs text-gray-500">{item.notes}</div>
                            )}
                          </td>
                          <td className="py-3 px-2">
                            <Badge
                              variant={
                                item.priority === 'Essential'
                                  ? 'destructive'
                                  : item.priority === 'Important'
                                  ? 'default'
                                  : 'secondary'
                              }
                              className="text-xs"
                            >
                              {item.priority}
                            </Badge>
                          </td>
                          <td className="py-3 px-2 text-right">
                            {formatAmount(item.estimatedMin, currentCurrency)}
                          </td>
                          <td className="py-3 px-2 text-right">
                            {formatAmount(item.estimatedMax, currentCurrency)}
                          </td>
                          <td className="py-3 px-2 text-right font-semibold">
                            {item.actual > 0 ? formatAmount(item.actual, currentCurrency) : '-'}
                          </td>
                          <td className={`py-3 px-2 text-right font-semibold ${
                            variance > 0 ? 'text-red-600' : variance < 0 ? 'text-green-600' : ''
                          }`}>
                            {item.actual > 0
                              ? `${variance > 0 ? '+' : ''}${formatAmount(variance, currentCurrency)}`
                              : '-'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 font-bold">
                      <td className="py-3 px-2" colSpan={2}>TOTAL</td>
                      <td className="py-3 px-2 text-right">
                        {formatAmount(summary.totalEstimatedMin, currentCurrency)}
                      </td>
                      <td className="py-3 px-2 text-right">
                        {formatAmount(summary.totalEstimatedMax, currentCurrency)}
                      </td>
                      <td className="py-3 px-2 text-right">
                        {formatAmount(summary.totalActual, currentCurrency)}
                      </td>
                      <td className={`py-3 px-2 text-right ${
                        summary.variance > 0 ? 'text-red-600' : 'text-green-600'
                      }`}>
                        {summary.variance > 0 ? '+' : ''}
                        {formatAmount(summary.variance, currentCurrency)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Summary Footer */}
              <div className="mt-6 pt-6 border-t space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Estimated (Average):</span>
                  <span className="font-semibold">
                    {formatAmount(summary.totalEstimatedAvg, currentCurrency)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Taxes & Fees:</span>
                  <span className="font-semibold">
                    {formatAmount(summary.totalTaxesAndFees, currentCurrency)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">With Contingency ({budget.contingencyPercent}%):</span>
                  <span className="font-semibold">
                    {formatAmount(summary.totalWithContingency, currentCurrency)}
                  </span>
                </div>
                <div className="flex justify-between text-lg pt-2 border-t">
                  <span className="font-bold">Budget Status:</span>
                  <span className={`font-bold ${
                    summary.isOverBudget ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {summary.isOverBudget ? 'Over Budget' : 'Within Budget'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Generated on {new Date().toLocaleDateString()}</p>
          <p className="mt-1">Last modified: {new Date(budget.lastModified).toLocaleString()}</p>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          .print\\:hidden {
            display: none !important;
          }
          @page {
            margin: 1cm;
          }
        }
      `}</style>
    </div>
  );
}

