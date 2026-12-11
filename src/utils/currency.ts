import type { CurrencyCode } from '../types/store';

export const USD_TO_UZS_RATE = 12850;

export function formatUsd(amountUsd: number): string {
  return `$${amountUsd.toLocaleString('en-US')}`;
}

export function formatUzs(amountUsd: number): string {
  const rawUzs = amountUsd * USD_TO_UZS_RATE;
  const roundedUzs = Math.round(rawUzs / 10000) * 10000;
  return `${roundedUzs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so'm`;
}

export function formatPrice(amountUsd: number, currency: CurrencyCode): string {
  return currency === 'USD' ? formatUsd(amountUsd) : formatUzs(amountUsd);
}

export function formatSecondaryPrice(amountUsd: number, currency: CurrencyCode): string {
  return currency === 'USD' ? `≈ ${formatUzs(amountUsd)}` : `≈ ${formatUsd(amountUsd)}`;
}
