'use client';

import { useState } from 'react';
import { BudgetItem, Currency, Priority } from '@/types/budget';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface AddBudgetItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (item: Omit<BudgetItem, 'id'>) => void;
  currency: Currency;
}

export function AddBudgetItemDialog({
  open,
  onOpenChange,
  onAdd,
  currency,
}: AddBudgetItemDialogProps) {
  const [formData, setFormData] = useState<Omit<BudgetItem, 'id'>>({
    category: '',
    estimatedMin: 0,
    estimatedMax: 0,
    actual: 0,
    taxesAndFees: 0,
    priority: 'Important',
    isFlexible: true,
    currency,
    status: 'keep',
    notes: '',
  });

  const handleSubmit = () => {
    if (!formData.category.trim()) {
      alert('Please enter a category name');
      return;
    }
    if (formData.estimatedMin < 0 || formData.estimatedMax < 0) {
      alert('Estimated amounts must be positive');
      return;
    }
    if (formData.estimatedMin > formData.estimatedMax) {
      alert('Minimum estimate cannot be greater than maximum');
      return;
    }
    
    onAdd({ ...formData, currency });
    
    // Reset form
    setFormData({
      category: '',
      estimatedMin: 0,
      estimatedMax: 0,
      actual: 0,
      taxesAndFees: 0,
      priority: 'Important',
      isFlexible: true,
      currency,
      status: 'keep',
      notes: '',
    });
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Budget Item</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div>
            <label className="text-sm font-medium">Category Name *</label>
            <Input
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              placeholder="e.g., Venue Rental, Catering, Marketing"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Estimated Min *</label>
              <Input
                type="number"
                value={formData.estimatedMin}
                onChange={(e) => setFormData({ ...formData, estimatedMin: parseFloat(e.target.value) || 0 })}
                placeholder="0"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Estimated Max *</label>
              <Input
                type="number"
                value={formData.estimatedMax}
                onChange={(e) => setFormData({ ...formData, estimatedMax: parseFloat(e.target.value) || 0 })}
                placeholder="0"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Actual Spending</label>
              <Input
                type="number"
                value={formData.actual}
                onChange={(e) => setFormData({ ...formData, actual: parseFloat(e.target.value) || 0 })}
                placeholder="0"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Taxes & Fees</label>
              <Input
                type="number"
                value={formData.taxesAndFees}
                onChange={(e) => setFormData({ ...formData, taxesAndFees: parseFloat(e.target.value) || 0 })}
                placeholder="0"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Priority</label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData({ ...formData, priority: value as Priority })}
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
                  checked={formData.isFlexible}
                  onCheckedChange={(checked) => setFormData({ ...formData, isFlexible: checked })}
                />
                <span className="text-sm font-medium">Flexible Budget</span>
              </label>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Notes</label>
            <Input
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Additional information about this item"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add Item</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

