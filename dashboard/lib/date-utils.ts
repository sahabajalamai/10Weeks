import { PLAN_START, PLAN_END } from "./weekly-plan";

/** Format a Date to local YYYY-MM-DD. */
export function toIso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Parse YYYY-MM-DD to a local Date, or null if invalid. */
export function fromIso(s: string | undefined | null): Date | null {
  if (!s) return null;
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return isNaN(d.getTime()) ? null : d;
}

/** Return a new Date shifted by n days. */
export function addDays(d: Date, n: number): Date {
  const out = new Date(d);
  out.setDate(d.getDate() + n);
  return out;
}

/**
 * Sunday of the week containing `d`. Weeks in this plan run Sun→Sat
 * (Jul 5 2026 is Sunday and is Day 1 of Week 1).
 */
export function sundayOf(d: Date): Date {
  return addDays(d, -d.getDay());
}

/** All 7 dates Sun..Sat for the week containing `d`. */
export function weekDates(d: Date): Date[] {
  const sun = sundayOf(d);
  return Array.from({ length: 7 }, (_, i) => addDays(sun, i));
}

/** Clamp a date into the plan window [PLAN_START, PLAN_END]. */
export function clampToPlan(d: Date): Date {
  const start = fromIso(PLAN_START)!;
  const end = fromIso(PLAN_END)!;
  if (d < start) return start;
  if (d > end) return end;
  return d;
}

/** Is `d` before the plan starts? */
export function beforePlan(d: Date): boolean {
  return d < fromIso(PLAN_START)!;
}

/** Is `d` after the plan ends? */
export function afterPlan(d: Date): boolean {
  return d > fromIso(PLAN_END)!;
}
