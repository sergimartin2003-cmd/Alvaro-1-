import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge Tailwind classes with conflict resolution. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a price in EUR, lounge-style (e.g. 12 → "12€", 12.5 → "12,5€"). */
export function formatPrice(value: number) {
  const formatted = Number.isInteger(value)
    ? value.toString()
    : value.toFixed(2).replace('.', ',').replace(/,?0+$/, '');
  return `${formatted}€`;
}

/** Clamp a number between a min and max. */
export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
