'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BudgetItem, Currency, Priority } from '@/types/budget';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Pencil, Trash2, Check, X, Plus } from 'lucide-react';
import { formatAmount } from '@/lib/currency';
import { AddBudgetItemDialog } from './AddBudgetItemDialog';

interface BudgetItemListProps {
  items: BudgetItem[];
  currency: Currency;
  onUpdateItem: (itemId: string, updates: Partial<BudgetItem>) => void;
  onDeleteItem: (itemId: string) => void;
  onAddItem: (item: Omit<BudgetItem, 'id'>) => void;
}

export function BudgetItemList({
  items,
  currency,
  onUpdateItem,
  onDeleteItem,
  onAddItem,
}: BudgetItemListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<BudgetItem>>({});
  const [showAddDialog, setShowAddDialog] = useState(false);

  const activeItems = items.filter(item => item.status !== 'remove');
  const removedItems = items.filter(item => item.status === 'remove');

  const startEditing = (item: BudgetItem) => {
    setEditingId(item.id);
    setEditValues({
      category: item.category,
      estimatedMin: item.estimatedMin,
      estimatedMax: item.estimatedMax,
      actual: item.actual,
      taxesAndFees: item.taxesAndFees,
      priority: item.priority,
      isFlexible: item.isFlexible,
      notes: item.notes,
    });
  };

  const saveEditing = () => {
    if (editingId) {
      onUpdateItem(editingId, editValues);
      setEditingId(null);
      setEditValues({});
    }
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditValues({});
  };

  const renderItem = (item: BudgetItem, index: number) => {
    const isEditing = editingId === item.id;
    const estimatedAvg = (item.estimatedMin + item.estimatedMax) / 2;
    const variance = item.actual - estimatedAvg;

    return (
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, x: -100 }}
        transition={{ delay: index * 0.03 }}
      >
        <Card className="mb-3">
          <CardContent className="pt-6">
            {isEditing ? (
              // Edit Mode
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Category Name</label>
                  <Input
                    value={editValues.category || ''}
                    onChange={(e) => setEditValues({ ...editValues, category: e.target.value })}
                    placeholder="Category name"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Estimated Min</label>
                    <Input
                      type="number"
                      value={editValues.estimatedMin || 0}
                      onChange={(e) => setEditValues({ ...editValues, estimatedMin: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Estimated Max</label>
                    <Input
                      type="number"
                      value={editValues.estimatedMax || 0}
                      onChange={(e) => setEditValues({ ...editValues, estimatedMax: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Actual Spending</label>
                    <Input
                      type="number"
                      value={editValues.actual || 0}
                      onChange={(e) => setEditValues({ ...editValues, actual: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Taxes & Fees</label>
                    <Input
                      type="number"
                      value={editValues.taxesAndFees || 0}
                      onChange={(e) => setEditValues({ ...editValues, taxesAndFees: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Priority</label>
                    <Select
                      value={editValues.priority || 'Important'}
                      onValueChange={(value) => setEditValues({ ...editValues, priority: value as Priority })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Essential">Essential</SelectItem>
                        <SelectItem value="Important">Important</SelectItem>
                        <SelectItem value="Optional">Optional</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center space-x-2">
                      <Switch
                        checked={editValues.isFlexible || false}
                        onCheckedChange={(checked) => setEditValues({ ...editValues, isFlexible: checked })}
                      />
                      <span className="text-sm font-medium">Flexible</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Notes</label>
                  <Input
                    value={editValues.notes || ''}
                    onChange={(e) => setEditValues({ ...editValues, notes: e.target.value })}
                    placeholder="Additional notes"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <Button onClick={saveEditing} size="sm">
                    <Check className="w-4 h-4 mr-1" />
                    Save
                  </Button>
                  <Button onClick={cancelEditing} variant="outline" size="sm">
                    <X className="w-4 h-4 mr-1" />
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              // View Mode
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{item.category}</h3>
                      {item.notes && (
                        <p className="text-sm text-gray-600 mt-1">{item.notes}</p>
                      )}
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge
                          variant={
                            item.priority === 'Essential'
                              ? 'destructive'
                              : item.priority === 'Important'
                              ? 'default'
                              : 'secondary'
                          }
                        >
                          {item.priority}
                        </Badge>
                        {item.isFlexible && (
                          <Badge variant="outline">Flexible</Badge>
                        )}
                        {item.status === 'maybe' && (
                          <Badge variant="outline" className="bg-yellow-50">Maybe</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Estimated Range</div>
                    <div className="font-semibold">
                      {formatAmount(item.estimatedMin, currency)} - {formatAmount(item.estimatedMax, currency)}
                    </div>
                    {item.actual > 0 && (
                      <>
                        <div className="text-sm text-gray-600 mt-2">Actual</div>
                        <div className="font-semibold">{formatAmount(item.actual, currency)}</div>
                        <div className={`text-xs ${variance >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                          {variance >= 0 ? '+' : ''}{formatAmount(variance, currency)}
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => startEditing(item)}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        if (confirm(`Delete "${item.category}"?`)) {
                          onDeleteItem(item.id);
                        }
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Budget Items</CardTitle>
            <Button onClick={() => setShowAddDialog(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <AnimatePresence>
            {activeItems.map((item, index) => renderItem(item, index))}
          </AnimatePresence>
          
          {activeItems.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No budget items yet. Add one to get started!
            </div>
          )}
        </CardContent>
      </Card>

      {removedItems.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-600">Removed Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {removedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg opacity-60"
                >
                  <span className="line-through">{item.category}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onUpdateItem(item.id, { status: 'keep' })}
                  >
                    Restore
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <AddBudgetItemDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        onAdd={onAddItem}
        currency={currency}
      />
    </div>
  );
}

