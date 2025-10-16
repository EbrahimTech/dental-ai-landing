import { ar } from './ar';
import { en } from './en';

export const messages = {
  ar,
  en,
} as const;

export type Locale = keyof typeof messages;
export type Messages = (typeof messages)[Locale];

export function getDir(locale: Locale) {
  return locale === 'ar' ? 'rtl' : 'ltr';
}
