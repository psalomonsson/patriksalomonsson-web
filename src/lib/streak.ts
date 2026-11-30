// Day 1 is the start date, counted by calendar date in Stockholm.
export function streakDays(start: string, now: Date) {
  const [y, m, d] = start.split('-').map(Number);
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Stockholm', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  const today = Date.UTC(get('year'), get('month') - 1, get('day'));
  return Math.round((today - Date.UTC(y, m - 1, d)) / 86400000) + 1;
}
