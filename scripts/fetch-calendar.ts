// scripts/fetch-calendar.ts
//
// Runs at build time (like fetch-sermons). Downloads the church's public Google Calendar
// (ICS feed), expands repeating events into individual dates, saves the next ~13 months
// to data/calendar-events.json, and writes filtered .ics feeds to public/calendar/.
//
//   npm run fetch-calendar
//
// - Handles repeating events (RRULE), removed dates (EXDATE), edited/moved
//   occurrences and cancelled events, so the calendar is the one place to edit.
// - Events whose title starts with "No " (e.g. "No Coffee Morning") are kept, the
//   "No " is stripped from the title, and they are flagged with cancelled: true so
//   the site can show a "Cancelled" label.
// - If the download fails, the last saved JSON is kept so the build never breaks.
// - For testing without the network:  CALENDAR_ICS_FILE=./sample.ics npm run fetch-calendar
// - Needs:  npm i -D node-ical
import 'dotenv/config';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import ical from 'node-ical';

const CALENDAR_URL = process.env.CALENDAR_ICS_URL;
// npm scripts run from the project root
const OUT_FILE = resolve(process.cwd(), 'data/calendar-events.json');
const ICS_DIR = resolve(process.cwd(), 'public/calendar');
const ICS_FILE = resolve(ICS_DIR, 'calendar.ics');
const DAYS_AHEAD = 400;
// Netlify sets CONTEXT to 'production' on live builds (and 'deploy-preview' etc. otherwise)
const IS_PRODUCTION = process.env.CONTEXT === 'production';

// A live build with no calendar address would publish a site with no events, so stop it
if (!CALENDAR_URL && !process.env.CALENDAR_ICS_FILE && IS_PRODUCTION) {
  console.error('[calendar] CALENDAR_ICS_URL is missing: stopping the production build');
  process.exit(1);
}

const CALENDAR_FEEDS: Record<string, string> = {
  'first-steps': 'First Steps',
  'discoverers': 'Discoverers',
  'coffee-morning': 'Coffee Morning',
  'all': '',
};

interface CalendarEvent {
  title: string;
  /** 'YYYY-MM-DD' (UK calendar day) */
  date: string;
  /** 'HH:MM' (UK time); left out for all-day events */
  time?: string;
  /** true when the calendar title started with "No " (e.g. "No Coffee Morning") */
  cancelled?: boolean;
}

// Matches titles like "No Coffee Morning" but not "Nobody's Perfect" or "Noah's Ark Club"
const NO_PREFIX = /^no\s+/i;

const londonDay = (d: Date): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(d);
const londonTime = (d: Date): string =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).format(d);

// node-ical sometimes gives text fields as { val, params } rather than a string
const text = (v: any): string => (typeof v === 'string' ? v : (v?.val ?? ''));
const cancelled = (ev: any): boolean => text(ev.status).toUpperCase() === 'CANCELLED';

const filterICS = (ics: string, match: string): string => {
  if (!match) return ics;
  return ics.replace(/BEGIN:VEVENT[\s\S]*?END:VEVENT\r?\n?/g, block => {
    const unfolded = block.replace(/\r?\n[ \t]/g, '');
    const title = unfolded.match(/^SUMMARY[^:\r\n]*:(.*)$/m)?.[1] ?? '';
    return title.toLowerCase().includes(match.toLowerCase()) ? block : '';
  });
};

const expandEvents = (icsText: string, now: Date = new Date()): CalendarEvent[] => {
  const today = londonDay(now);
  const rangeStart = new Date(now.getTime() - 36 * 3600 * 1000);
  const rangeEnd = new Date(now.getTime() + DAYS_AHEAD * 24 * 3600 * 1000);
  const found = new Map<string, CalendarEvent>();

  const add = (start: Date, ev: any, dateOnly: boolean) => {
    const date = dateOnly ? start.toISOString().slice(0, 10) : londonDay(start);
    let title = text(ev.summary).trim();
    const isNo = NO_PREFIX.test(title);
    if (isNo) title = title.replace(NO_PREFIX, '').trim();
    if (!title || date < today) return;

    const key = `${date}|${title.toLowerCase()}`;
    const existing = found.get(key);
    // Keep the first one seen, unless this is a "No ..." entry replacing a normal one
    // for the same day, in which case the cancellation wins.
    if (existing && !(isNo && !existing.cancelled)) return;

    found.set(key, {
      title,
      date,
      ...(dateOnly ? {} : { time: londonTime(start) }),
      ...(isNo ? { cancelled: true } : {})
    });
  };

  for (const item of Object.values(ical.sync.parseICS(icsText)) as any[]) {
    if (!item || item.type !== 'VEVENT') continue;
    const dateOnly = item.datetype === 'date';

    if (item.rrule) {
      for (const occ of item.rrule.between(rangeStart, rangeEnd, true)) {
        const key = occ.toISOString().slice(0, 10);
        const override = item.recurrences?.[key];
        if (!override && item.exdate?.[key]) continue; // this date was removed
        const ev = override ?? item;
        if (cancelled(ev)) continue;
        add(override?.start ?? occ, ev, dateOnly);
      }
    } else if (item.start && !cancelled(item)) {
      if (item.start >= rangeStart && item.start <= rangeEnd) add(item.start, item, dateOnly);
    }
  }

  return [...found.values()].sort(
    (a, b) => a.date.localeCompare(b.date) || (a.time ?? '').localeCompare(b.time ?? '')
  );
};

const main = async () => {
  try {
    const file = process.env.CALENDAR_ICS_FILE;
    let icsText: string;
    if (file) {
      icsText = await readFile(file, 'utf8');
    } else {
      if (!CALENDAR_URL) throw new Error('CALENDAR_ICS_URL is not set');
      const res = await fetch(CALENDAR_URL);
      if (!res.ok) throw new Error(`Calendar responded ${res.status}`);
      icsText = await res.text();
    }
    if (!icsText.includes('BEGIN:VCALENDAR')) throw new Error('Response is not an ICS file');
    const events = expandEvents(icsText);

    await mkdir(ICS_DIR, { recursive: true });
    await writeFile(ICS_FILE, icsText, 'utf8');
    for (const [name, match] of Object.entries(CALENDAR_FEEDS)) {
      await writeFile(resolve(ICS_DIR, `${name}.ics`), filterICS(icsText, match), 'utf8');
    }

    await mkdir(dirname(OUT_FILE), { recursive: true });
    await writeFile(
      OUT_FILE,
      JSON.stringify({ generatedAt: new Date().toISOString(), events: events.filter(ev => !ev.title.includes("Lord's Supper") && !ev.title.includes("Men's Meeting")) }, null, 2) + '\n'
    );
    console.log(`[calendar] saved ${events.length} upcoming events to data/calendar-events.json and wrote .ics feeds to public/calendar/`);
  } catch (err) {
    console.warn(`[calendar] WARNING: could not update the calendar (${(err as Error).message}).`);
    if (existsSync(OUT_FILE)) {
      console.warn('[calendar] Keeping the previously saved data/calendar-events.json.');
    } else {
      if (IS_PRODUCTION) {
        console.error('[calendar] No events and no earlier file: stopping the production build');
        process.exit(1);
      }
      await mkdir(dirname(OUT_FILE), { recursive: true });
      await writeFile(OUT_FILE, JSON.stringify({ generatedAt: null, events: [] }, null, 2) + '\n');
      console.warn('[calendar] No earlier file found, wrote an empty one.');
    }
  }
};

main();