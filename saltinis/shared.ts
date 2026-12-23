import type { FormatId } from '../src/data/formats';
import { isEn } from '../src/lib/i18n';

/** From calm to intense: the order everywhere. Four classes, four bars of the logo. */
export const ORDER: FormatId[] = ['mobility', 'functional', 'strength', 'hiit'];
export const OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
export const INOUT = 'cubic-bezier(0.77, 0, 0.175, 1)';
/** Shrinking stagger: a group reads as one wave, not a queue. */
export const wave = (i: number, step = 36) => step * i * (1 - Math.min(i, 8) * 0.05);
export const phone = globalThis.matchMedia?.('(max-width: 960px)');

/** File names per language. English pages live in /en/. */
export const SLUGS = {
  home: ['', ''],
  classes: ['treniruotes', 'classes'],
  timetable: ['tvarkarastis', 'timetable'],
  prices: ['kainos', 'prices'],
  coaches: ['treneriai', 'coaches'],
  studio: ['studija', 'studio'],
  first: ['pirma-treniruote', 'first-class'],
  contacts: ['kontaktai', 'contacts'],
  privacy: ['privatumas', 'privacy'],
} as const;
export type PageKey = keyof typeof SLUGS;
const file = (key: PageKey, en: boolean) => (SLUGS[key][en ? 1 : 0] ? `${SLUGS[key][en ? 1 : 0]}.html` : '');
/** Link to a page in the same language. */
export const href = (key: PageKey) => file(key, isEn) || './';
/** Link to the same page in the other language. */
export const otherHref = (key: PageKey) => (isEn ? '../' : 'en/') + file(key, !isEn);
