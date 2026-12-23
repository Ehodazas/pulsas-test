// A calendar file with planned classes. It is a personal plan, not a booking: every entry says so and is marked TENTATIVE.

import { studioNow, type Occurrence } from './schedule';
import { toMinutes } from './util';

/** Vilnius wall-clock time → UTC, whatever the visitor's own time zone or the season. */
export function vilniusToUtc(date: string, minutes: number): Date {
  const wanted = Date.parse(`${date}T00:00:00Z`) + minutes * 60_000;
  let guess = wanted;
  for (let i = 0; i < 2; i++) {
    const s = studioNow(new Date(guess));
    guess += wanted - (Date.parse(`${s.date}T00:00:00Z`) + s.minutes * 60_000);
  }
  return new Date(guess);
}

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
const text = (s: string) => s.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');
/** Lines longer than 75 octets are folded (RFC 5545). */
const fold = (line: string) => {
  const enc = new TextEncoder();
  let out = '';
  let size = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (size + n > 74) { out += '\r\n '; size = 1; }
    out += ch;
    size += n;
  }
  return out;
};

export function toIcs(list: Occurrence[], label: (o: Occurrence) => { title: string; note: string }, now = new Date()): string {
  const events = list.flatMap((o) => {
    const start = toMinutes(o.session.start);
    const { title, note } = label(o);
    return ['BEGIN:VEVENT', `UID:${o.id}@pulsas.example`, `DTSTAMP:${stamp(now)}`, `DTSTART:${stamp(vilniusToUtc(o.date, start))}`, `DTEND:${stamp(vilniusToUtc(o.date, start + o.session.duration))}`, `SUMMARY:${text(title)}`, `DESCRIPTION:${text(note)}`, 'STATUS:TENTATIVE', 'TRANSP:TRANSPARENT', 'END:VEVENT'];
  });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PULSAS//Treniruociu planas//LT', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', ...events, 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
}
