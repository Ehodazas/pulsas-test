// What a plan really costs at a given pace. Two different numbers are kept apart on purpose:
//  • what the visitor pays (15 € each time, 89 € at once, 119 € every calendar month)
//  • what one attended class then costs on average.
// The pack is measured over its own 6 weeks, the membership over an average calendar month (52 weeks / 12) – never "4 weeks = a month".

import { plans } from '../data/pricing';

export type PlanId = 'single' | 'pack-8' | 'unlimited';
export const PACK_CLASSES = 8;
export const PACK_WEEKS = 6;
export const WEEKS_PER_MONTH = 52 / 12;

export interface PlanCost {
  id: PlanId;
  /** Paid in one go */
  pay: number;
  /** Average price of one class that is actually attended */
  perClass: number;
  /** Pack only: classes used and lost within the 6 weeks, and how long the pack lasts at this pace */
  used?: number;
  unused?: number;
  weeks?: number;
  /** Membership only: classes in an average month */
  perMonth?: number;
}

const price = (id: PlanId) => plans.find((p) => p.id === id)!.price;

export function compare(timesAWeek: number): PlanCost[] {
  const n = timesAWeek;
  const used = Math.min(PACK_CLASSES, n * PACK_WEEKS);
  const perMonth = n * WEEKS_PER_MONTH;
  return [
    { id: 'single', pay: price('single'), perClass: price('single') },
    { id: 'pack-8', pay: price('pack-8'), perClass: price('pack-8') / used, used, unused: PACK_CLASSES - used, weeks: Math.min(PACK_WEEKS, PACK_CLASSES / n) },
    { id: 'unlimited', pay: price('unlimited'), perClass: price('unlimited') / perMonth, perMonth },
  ];
}

/** The lowest price per attended class – except that a pack with classes left to expire is never recommended for a few cents. */
export function recommend(timesAWeek: number): PlanCost {
  const [single, ...rest] = compare(timesAWeek);
  return rest.filter((c) => !c.unused).reduce((best, c) => (c.perClass < best.perClass ? c : best), single);
}
