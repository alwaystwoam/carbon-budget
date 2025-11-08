'use client';

import { motion } from 'framer-motion';
import { BudgetMetadata, Currency } from '@/types/budget';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Download, Upload, MoreVertical, RefreshCw, ListChecks } from 'lucide-react';
import { CURRENCY_NAMES } from '@/lib/currency';

interface BudgetHeaderProps {
  metadata: BudgetMetadata;
  currentCurrency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  onExport: () => void;
  onImport: () => void;
  onReset: () => void;
  onCustomizeBudget: () => void;
}

export function BudgetHeader({
  metadata,
  currentCurrency,
  onCurrencyChange,
  onExport,
  onImport,
  onReset,
  onCustomizeBudget,
}: BudgetHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border-b shadow-sm"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Event Info */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              {metadata.eventName}
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              {metadata.location} • {new Date(metadata.startDate).toLocaleDateString()} -{' '}
              {new Date(metadata.endDate).toLocaleDateString()}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Currency Selector */}
            <Select value={currentCurrency} onValueChange={(value) => onCurrencyChange(value as Currency)}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(CURRENCY_NAMES).map(([code, name]) => (
                  <SelectItem key={code} value={code}>
                    {code} - {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* More Actions */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onCustomizeBudget}>
                  <ListChecks className="mr-2 h-4 w-4" />
                  Customize Budget Items
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onExport}>
                  <Download className="mr-2 h-4 w-4" />
                  Export Budget
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onImport}>
                  <Upload className="mr-2 h-4 w-4" />
                  Import Budget
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onReset}>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Reset to Default
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

