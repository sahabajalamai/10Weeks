import { getAllCurriculumDays, type CurriculumDay } from "./curriculum";
import {
  getWeeklyPlan,
  PLAN_START,
  TOTAL_WEEKS,
  type WeeklyPlan,
} from "./weekly-plan";

export type DayType = "work" | "free" | "review";

export interface Today {
  /** ISO date, YYYY-MM-DD, in local time. */
  date: string;
  /** Weekday label: Sun, Mon, ..., Sat. */
  weekday: string;
  /** Calendar day since plan start (1-indexed). Day 1 = Tue 2026-07-14 (v1.2). */
  calendarDay: number;
  /** 1..17. Clamped after the plan ends. */
  weekNumber: number;
  /** True after the calendar rolls past PLAN_END. */
  beyondPlan: boolean;
  /** work (Mon–Thu) · free (Fri–Sat) · review (Sun). */
  dayType: DayType;
  /** Full curriculum day at today's calendar position (with all extracted fields), or null past Day 63.5. */
  curriculum: CurriculumDay | null;
  /** Total curriculum days (usually 65 including .5s). */
  curriculumTotal: number;
  /** This week's weekly-plan row, or null after Wk 17. */
  weekly: WeeklyPlan | null;
  /** One-line summaries per stream — null means "nothing today". */
  cloud: string | null;
  project: string | null;
  /** Today's coding drill (v1.3 stream: 4 hr/wk split across Mon-Thu). */
  coding: string | null;
  /** Application targets (daily and weekly). */
  appsToday: number;
  appsThisWeek: number;
  /** Progress percent based on completed calendar days. */
  percentComplete: number;
}

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function classifyDay(dow: number): DayType {
  if (dow === 0) return "review"; // Sunday
  if (dow >= 1 && dow <= 4) return "work"; // Mon–Thu
  return "free"; // Fri–Sat
}

/**
 * Coding-drills stream mapping (v1.3 §4 — 4 hr/wk split across the 4 work days).
 * Fixed by day-of-week so it's a stable habit anchor:
 * - Mon: 1 hr DSA (NeetCode 150 easy/medium)
 * - Tue: 1 hr DSA
 * - Wed: 1 hr SQL (LeetCode SQL50 / StrataScratch)
 * - Thu: 1 hr backend kata (async patterns, pytest, small AlloyNext refactor)
 * - Fri/Sat/Sun: no drill (Fri/Sat = free-day deep work, Sun = review)
 */
function codingDrill(dow: number): string | null {
  if (dow === 1) return "1 hr DSA — NeetCode 150 (easy/medium)";
  if (dow === 2) return "1 hr DSA — NeetCode 150 (easy/medium)";
  if (dow === 3) return "1 hr SQL — LeetCode SQL50 / StrataScratch";
  if (dow === 4) return "1 hr backend kata — async / pytest / small AlloyNext refactor";
  return null;
}

function toLocalIso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Calendar days between two dates at local midnight (inclusive on start, so start→start = 1). */
function daysSince(startIso: string, now: Date): number {
  const [y, m, d] = startIso.split("-").map(Number);
  const start = new Date(y, m - 1, d).getTime();
  const nowMs = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  ).getTime();
  return Math.floor((nowMs - start) / (24 * 60 * 60 * 1000)) + 1;
}

export async function getToday(now: Date = new Date()): Promise<Today> {
  const calendarDay = daysSince(PLAN_START, now);
  const weekNumber = Math.max(
    1,
    Math.min(TOTAL_WEEKS, Math.ceil(calendarDay / 7)),
  );
  const beyondPlan = calendarDay > TOTAL_WEEKS * 7;
  const dow = now.getDay();
  const dayType = classifyDay(dow);

  const curriculumDays = await getAllCurriculumDays();
  const curriculum =
    calendarDay >= 1 && calendarDay <= curriculumDays.length
      ? curriculumDays[calendarDay - 1]
      : null;

  const weekly = getWeeklyPlan(weekNumber);

  let cloud: string | null = null;
  let project: string | null = null;

  if (weekly?.cloud) {
    if (dayType === "work") {
      cloud = `concept study (30 min): ${weekly.cloud}`;
    } else if (dayType === "free") {
      cloud = `hands-on lab: ${weekly.cloud}`;
    }
  }

  if (weekly?.project) {
    project = dayType === "free" ? `sprint (2 hr): ${weekly.project}` : weekly.project;
  }

  const coding = codingDrill(dow);

  const appsThisWeek = weekly?.appsPerWeek ?? 0;
  const isAppDay = dayType === "work" || dow === 5; // Mon–Thu (work) + Fri (still apps-relevant)
  const appsToday = isAppDay ? Math.ceil(appsThisWeek / 5) : 0;

  const totalDays = TOTAL_WEEKS * 7; // 119
  const percentComplete = Math.min(
    100,
    Math.max(0, Math.round((calendarDay / totalDays) * 100)),
  );

  return {
    date: toLocalIso(now),
    weekday: WEEKDAY_LABELS[dow],
    calendarDay,
    weekNumber,
    beyondPlan,
    dayType,
    curriculum,
    curriculumTotal: curriculumDays.length,
    weekly,
    cloud,
    project,
    coding,
    appsToday,
    appsThisWeek,
    percentComplete,
  };
}
