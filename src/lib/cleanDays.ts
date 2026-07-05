// Clean-day count is COMPUTED from the clean date, never stored as a mutable counter. Spec §7.

const MS_PER_DAY = 24 * 60 * 60 * 1000

/** Parse a 'YYYY-MM-DD' date string into a local-midnight Date. */
function parseLocalDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number)
  return new Date(y, (m ?? 1) - 1, d ?? 1)
}

function startOfToday(): Date {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

/**
 * Whole days clean, inclusive of the clean date itself.
 * The clean date is Day 1 (recovery counts the day you started, not zero).
 */
export function cleanDays(cleanDate: string | null | undefined): number {
  if (!cleanDate) return 1
  const start = parseLocalDate(cleanDate)
  const today = startOfToday()
  const diff = Math.floor((today.getTime() - start.getTime()) / MS_PER_DAY)
  return Math.max(1, diff + 1)
}

/**
 * The program day to show today, clamped to the 30-day program.
 * Program day tracks alongside clean days but never exceeds 30.
 */
export function programDay(cleanDate: string | null | undefined): number {
  return Math.min(30, cleanDays(cleanDate))
}

/** Milestone reached exactly today, if any. */
export function milestoneForToday(cleanDate: string | null | undefined): 7 | 14 | 21 | 30 | null {
  const day = cleanDays(cleanDate)
  return ([7, 14, 21, 30] as const).find((m) => m === day) ?? null
}

/** Program phase label for a given day. Spec §10. */
export function phaseForDay(day: number): string {
  if (day <= 7) return 'Stabilization'
  if (day <= 14) return 'Strengthening'
  if (day <= 21) return 'Rebuilding'
  return 'Foundation'
}

/** Format an ISO date for display, e.g. "July 5, 2026". */
export function formatDate(dateStr: string): string {
  return parseLocalDate(dateStr).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/** Today as 'YYYY-MM-DD' in local time. */
export function todayISO(): string {
  const t = startOfToday()
  const mm = String(t.getMonth() + 1).padStart(2, '0')
  const dd = String(t.getDate()).padStart(2, '0')
  return `${t.getFullYear()}-${mm}-${dd}`
}
