// Logic for /washing-machine: when is it cheapest to run a whole washing program?
// Pure functions only (plus one fetch helper), so it can be tested without a browser.

import { locale, type Lang } from '../i18n';

/** Price area for elprisetjustnu.se (SE1–SE4). */
export const AREA = 'SE3';
export const TIME_ZONE = 'Europe/Stockholm';
/** Prices come in 15-minute slots. */
export const SLOT_MS = 15 * 60 * 1000;
/** Starting now is "OK" if it costs at most this much more than the best start. */
export const OK_MARGIN = 0.1;
/** ...but never require being closer than this (SEK/kWh), so near-zero prices don't make it fussy. */
export const OK_FLOOR_SEK = 0.02;

/**
 * Energy the program uses in each 15-minute step, in kWh. The length of the array is the length
 * of the program (6 steps = 1.5 h). Default: a typical 40 °C wash of about 0.8 kWh, most of it
 * spent heating the water in the first 30 minutes. Replace with measured values when we have them.
 */
export const loadProfile: number[] = [0.25, 0.25, 0.07, 0.07, 0.08, 0.08];
export const KWH_PER_RUN = loadProfile.reduce((a, b) => a + b, 0);

/** Swedish energy tax 2026, SEK/kWh excl. VAT (Skatteverket). */
export const ENERGY_TAX_SEK = 0.36;
export const VAT = 0.25;
/**
 * Other per-kWh charges, SEK/kWh excl. VAT: grid transfer fee and any Tibber surcharge.
 * Check the bill and fill in; 0 until then. Monthly fixed fees don't belong here.
 */
export const OTHER_PER_KWH_SEK = 0;

/** What a run actually costs in SEK: spot + energy tax + other per-kWh charges, plus VAT. */
export function totalCost(run: RunCost, profile: number[] = loadProfile): number {
  const kwh = profile.reduce((a, b) => a + b, 0);
  return (run.sek + kwh * (ENERGY_TAX_SEK + OTHER_PER_KWH_SEK)) * (1 + VAT);
}

export const programMinutes = (profile: number[] = loadProfile) => profile.length * 15;

export interface Slot {
  start: number; // epoch ms
  end: number; // epoch ms
  sek: number; // SEK per kWh, spot price excl. VAT and fees
}

export interface RunCost {
  start: number;
  end: number;
  sek: number; // cost of the whole run in SEK
  avg: number; // average SEK/kWh, weighted by the load profile
}

export interface Advice {
  now: RunCost | null; // null if a run started now isn't fully covered by known prices
  best: RunCost;
  ok: boolean;
}

/** YYYY/MM-DD for a moment, as a date in Stockholm. */
export function stockholmDate(ms: number): { y: string; m: string; d: string } {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(new Date(ms));
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  return { y: get('year'), m: get('month'), d: get('day') };
}

export function priceUrl(ms: number, area = AREA): string {
  const { y, m, d } = stockholmDate(ms);
  return `https://www.elprisetjustnu.se/api/v1/prices/${y}/${m}-${d}_${area}.json`;
}

interface ApiSlot { SEK_per_kWh: number; time_start: string; time_end: string }

async function fetchDay(ms: number): Promise<Slot[]> {
  const res = await fetch(priceUrl(ms));
  // Tomorrow's prices are published around 13:00; until then the file doesn't exist.
  if (res.status === 404) return [];
  if (!res.ok) throw new Error(`Price API answered ${res.status}`);
  const data = (await res.json()) as ApiSlot[];
  return data.map((s) => ({ start: Date.parse(s.time_start), end: Date.parse(s.time_end), sek: s.SEK_per_kWh }));
}

/** Today's and (when published) tomorrow's prices, sorted. */
export async function fetchPrices(now = Date.now()): Promise<Slot[]> {
  // +24 h lands on tomorrow's date also on the 23- and 25-hour DST days, as long as "now" isn't
  // within an hour of midnight on those two nights; good enough for a washing machine.
  const days = await Promise.all([fetchDay(now), fetchDay(now + 24 * 3600 * 1000)]);
  if (days[0].length === 0) throw new Error('No prices for today yet');
  return days.flat().sort((a, b) => a.start - b.start);
}

/** Cost of a run starting at `start`, or null if any part of it falls outside the known prices. */
export function runCost(slots: Slot[], start: number, profile: number[] = loadProfile): RunCost | null {
  const end = start + profile.length * SLOT_MS;
  if (slots.length === 0 || start < slots[0].start || end > slots[slots.length - 1].end) return null;

  let sek = 0;
  let i = 0;
  for (let step = 0; step < profile.length; step++) {
    const from = start + step * SLOT_MS;
    const to = from + SLOT_MS;
    const kwhPerMs = profile[step] / SLOT_MS;
    while (i < slots.length && slots[i].end <= from) i++;
    // A step overlaps at most two slots when the run starts mid-slot.
    let covered = 0;
    for (let j = i; j < slots.length && slots[j].start < to; j++) {
      const overlap = Math.min(to, slots[j].end) - Math.max(from, slots[j].start);
      if (overlap > 0) {
        sek += overlap * kwhPerMs * slots[j].sek;
        covered += overlap;
      }
    }
    if (covered < SLOT_MS) return null; // a gap in the price data
  }
  const kwh = profile.reduce((a, b) => a + b, 0);
  return { start, end, sek, avg: kwh > 0 ? sek / kwh : 0 };
}

/** Should we start now, and if not, when? Candidates are now and every later quarter hour. */
export function advise(slots: Slot[], now: number, profile: number[] = loadProfile): Advice | null {
  const nowCost = runCost(slots, now, profile);
  let best = nowCost;
  const firstQuarter = Math.ceil(now / SLOT_MS) * SLOT_MS;
  for (let t = firstQuarter === now ? now + SLOT_MS : firstQuarter; ; t += SLOT_MS) {
    const c = runCost(slots, t, profile);
    if (!c) {
      if (slots.length && t + profile.length * SLOT_MS > slots[slots.length - 1].end) break;
      continue;
    }
    if (!best || c.sek < best.sek - 1e-9) best = c;
  }
  if (!best) return null;
  const ok = !!nowCost && nowCost.avg <= best.avg + Math.max(OK_MARGIN * Math.abs(best.avg), OK_FLOOR_SEK);
  return { now: nowCost, best, ok };
}

/** HH:MM in Stockholm time. */
export function clock(ms: number): string {
  return new Date(ms).toLocaleTimeString('sv-SE', { timeZone: TIME_ZONE, hour: '2-digit', minute: '2-digit' });
}


const weekday = (ms: number, lang: Lang) =>
  new Date(ms).toLocaleDateString(locale[lang], { timeZone: TIME_ZONE, weekday: 'long' });

/** "today" / "tomorrow" / weekday ("i dag" / "i morgon" / veckodag), relative to `now`, in Stockholm. */
export function dayLabel(ms: number, now: number, lang: Lang = 'en'): string {
  const a = stockholmDate(ms);
  const b = stockholmDate(now);
  const key = (x: { y: string; m: string; d: string }) => `${x.y}-${x.m}-${x.d}`;
  if (key(a) === key(b)) return lang === 'sv' ? 'i dag' : 'today';
  if (key(a) === key(stockholmDate(now + 24 * 3600 * 1000))) return lang === 'sv' ? 'i morgon' : 'tomorrow';
  return weekday(ms, lang);
}

/** Short day name for the chart axis: "TOM"/"WED" in English, "LÖR"/"SÖN" in Swedish. */
export function axisDay(ms: number, now: number, lang: Lang = 'en'): string {
  if (lang === 'en') return dayLabel(ms, now, lang).slice(0, 3).toUpperCase();
  return new Date(ms).toLocaleDateString(locale.sv, { timeZone: TIME_ZONE, weekday: 'short' }).replace('.', '').toUpperCase();
}

/** Whole days between the Stockholm dates of `now` and `ms` (0 = same day, 1 = the next day...). */
function dayOffset(ms: number, now: number): number {
  const utc = (x: { y: string; m: string; d: string }) => Date.UTC(+x.y, +x.m - 1, +x.d);
  return Math.round((utc(stockholmDate(ms)) - utc(stockholmDate(now))) / (24 * 3600 * 1000));
}

type Part = 'night' | 'morning' | 'afternoon' | 'evening';
const SV_PART: Record<Part, string> = { night: 'natt', morning: 'förmiddag', afternoon: 'eftermiddag', evening: 'kväll' };

/**
 * When a start time is, the way people say it: "tonight at 03:00", "tomorrow morning at 07:15",
 * "this afternoon at 15:30" (Swedish: "i natt kl. 03:00", "i morgon förmiddag kl. 07:15",
 * "i eftermiddag kl. 15:30"). Hours 00–05 count as the night of the day before, so 03:00 after
 * midnight is "tonight", not "tomorrow".
 */
export function whenPhrase(ms: number, now: number, lang: Lang = 'en'): string {
  const time = clock(ms);
  const hour = Number(time.slice(0, 2));
  const nowHour = Number(clock(now).slice(0, 2));
  let offset = dayOffset(ms, now);
  let part: Part;
  if (hour < 6) {
    part = 'night';
    offset -= 1;
    // In the small hours "tonight" is the night we're in.
    if (nowHour < 6) offset += 1;
  } else if (hour < 12) part = 'morning';
  else if (hour < 18) part = 'afternoon';
  else if (hour < 22) part = 'evening';
  else part = 'night';

  const weekdayOf = part === 'night' && hour < 6 ? ms - 24 * 3600 * 1000 : ms;
  if (lang === 'sv') {
    const p = SV_PART[part];
    const day = offset <= 0 ? `i ${p}` : offset === 1 ? `i morgon ${p}` : `på ${weekday(weekdayOf, 'sv')} ${p}`;
    return `${day} kl. ${time}`;
  }
  let day: string;
  if (offset <= 0) day = part === 'night' ? 'tonight' : `this ${part}`;
  else if (offset === 1) day = `tomorrow ${part}`;
  else day = `${weekday(weekdayOf, 'en')} ${part}`;
  return `${day} at ${time}`;
}

/** "in 2 h 15 min" ("om 2 h 15 min") */
export function inHowLong(ms: number, now: number, lang: Lang = 'en'): string {
  const word = lang === 'sv' ? 'om' : 'in';
  const mins = Math.max(0, Math.round((ms - now) / 60000));
  if (mins < 60) return `${word} ${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${word} ${h} h ${m} min` : `${word} ${h} h`;
}
