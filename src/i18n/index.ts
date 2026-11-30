import type { Locale } from './config';
import type { Dictionary } from './types';
import { en } from './en';
import { fr } from './fr';
import { zh } from './zh';

const DICTIONARIES: Record<Locale, Dictionary> = {
  en,
  fr,
  zh,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? en;
}

export * from './config';
export * from './types';
