import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const FALLBACK_IMAGE = new URL('../assets/fallback-cinema.svg', import.meta.url).href;
