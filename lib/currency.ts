import { Currency, ExchangeRates } from '@/types/budget';

// Exchange rates to USD as base
export const DEFAULT_EXCHANGE_RATES: ExchangeRates = {
  USD: 1,
  SAR: 0.2666, // 1 SAR = 0.2666 USD
  EUR: 1.08,   // 1 EUR = 1.08 USD
  GBP: 1.27,   // 1 GBP = 1.27 USD
  JPY: 0.0067, // 1 JPY = 0.0067 USD
  CNY: 0.14,   // 1 CNY = 0.14 USD
};

export const CURRENCY_SYMBOLS: { [key in Currency]: string } = {
  USD: '$',
  SAR: 'SAR ',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  CNY: '¥',
};

export const CURRENCY_NAMES: { [key in Currency]: string } = {
  USD: 'US Dollar',
  SAR: 'Saudi Riyal',
  EUR: 'Euro',
  GBP: 'British Pound',
  JPY: 'Japanese Yen',
  CNY: 'Chinese Yuan',
};

/**
 * Convert an amount from one currency to another
 */
export function convertCurrency(
  amount: number,
  fromCurrency: Currency,
  toCurrency: Currency,
  exchangeRates: ExchangeRates = DEFAULT_EXCHANGE_RATES
): number {
  if (fromCurrency === toCurrency) return amount;
  
  // Convert to USD first, then to target currency
  const amountInUSD = amount * exchangeRates[fromCurrency];
  const amountInTargetCurrency = amountInUSD / exchangeRates[toCurrency];
  
  return amountInTargetCurrency;
}

/**
 * Get currency symbol
 */
export function getCurrencySymbol(currency: Currency): string {
  return CURRENCY_SYMBOLS[currency];
}

/**
 * Get currency name
 */
export function getCurrencyName(currency: Currency): string {
  return CURRENCY_NAMES[currency];
}

/**
 * Format amount with currency symbol
 */
export function formatAmount(
  amount: number,
  currency: Currency,
  options?: {
    abbreviated?: boolean;
    decimals?: number;
  }
): string {
  const { abbreviated = false, decimals = 0 } = options || {};
  const symbol = getCurrencySymbol(currency);

  if (abbreviated) {
    if (Math.abs(amount) >= 1000000) {
      return `${symbol}${(amount / 1000000).toFixed(1)}M`;
    } else if (Math.abs(amount) >= 1000) {
      return `${symbol}${(amount / 1000).toFixed(0)}K`;
    }
  }

  return `${symbol}${amount.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

