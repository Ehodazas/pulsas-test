import type { FormatId } from '../src/data/formats';

/** From calm to intense: the order everywhere. Four classes, four bars of the logo. */
export const ORDER: FormatId[] = ['mobility', 'functional', 'strength', 'hiit'];
export const OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
export const INOUT = 'cubic-bezier(0.77, 0, 0.175, 1)';
/** Shrinking stagger: a group reads as one wave, not a queue. */
export const wave = (i: number, step = 36) => step * i * (1 - Math.min(i, 8) * 0.05);
export const phone = matchMedia('(max-width: 960px)');
