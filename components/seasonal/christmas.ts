/**
 * Seasonal decorations — self-contained on purpose.
 *
 * Everything Christmas lives in this folder plus the `snow-*` rules at the
 * bottom of app/globals.css. To remove it all: delete components/seasonal/,
 * those CSS rules, and the <SeasonalProvider>/<Snowfall>/<SantaHat>/
 * <DecorationsToggle> usages (layout.tsx, portal-shell.tsx, login/page.tsx,
 * reset-password/page.tsx).
 */

/** Decorations run Dec 1 → Jan 6 inclusive, in Athens local time. */
export function isChristmasSeason(now: Date = new Date()): boolean {
  const athens = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Athens",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);

  const [, month, day] = athens.split("-").map(Number);

  if (month === 12) return true;
  return month === 1 && day <= 6;
}

/**
 * Evaluated per render on the server and on mount in the client, so the
 * season ends on its own with no code change.
 */
export const CHRISTMAS_MODE = isChristmasSeason();

export const DECORATIONS_STORAGE_KEY = "cb-decorations";
