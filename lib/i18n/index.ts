export type Locale = 'ar' | 'en';
import { ar } from './ar';
import { en } from './en';

export const messages = { ar, en } as const;
export function getDir(locale: Locale) { return locale === 'ar' ? 'rtl' : 'ltr'; }
