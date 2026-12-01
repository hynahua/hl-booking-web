/** Site dates are in Melbourne time and shown in Australian English. */
export const SITE_TZ = "Australia/Melbourne";

/** Today's date in Melbourne as YYYY-MM-DD. */
export function todayInMelbourne(now: Date = new Date()): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", { timeZone: SITE_TZ }).format(now);
}

export function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** e.g. "Sun 20 Dec 2026" */
export function formatDateAU(iso: string): string {
  return new Date(`${iso}T00:00:00Z`)
    .toLocaleDateString("en-AU", {
      timeZone: "UTC",
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    })
    .replace(/,/g, "");
}

/**
 * The next `count` days starting `from` (inclusive), as select options.
 * Labels leave out the year while it's the same as `from`'s, to fit narrow fields.
 */
export function dateOptions(from: string, count: number): { value: string; label: string }[] {
  const year = from.slice(0, 4);
  return Array.from({ length: count }, (_, i) => {
    const value = addDays(from, i);
    const label = formatDateAU(value);
    return { value, label: value.startsWith(year) ? label.replace(/ \d{4}$/, "") : label };
  });
}

/** "19:30" → "7:30 pm" */
export function formatTimeAU(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 && h < 24 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}
