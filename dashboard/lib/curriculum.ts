import fs from "node:fs/promises";
import path from "node:path";
import { WORKSPACE_ROOT } from "./workspace";

/**
 * Extracted from `plan/09_CURRICULUM.md`. Each field is optional — the parser
 * reads whatever labeled bullets are present under the day heading. Unlabelled
 * or missing fields just come back undefined; the today card renders what it
 * has and skips what it doesn't.
 */
export interface CurriculumDay {
  /** Day number (may be fractional, e.g. 60.5). */
  day: number;
  /** Title after the em-dash, e.g. "Linear regression + MSE". */
  title: string;
  /** Why this day matters (1-2 sentences, ties to portfolio / interview). */
  why?: string;
  /** Subtopics line — the concept surface for the day. */
  subtopics?: string;
  /** From-scratch exercise (short description of what to code). */
  exercise?: string;
  /** Defensibility questions (closed-laptop whiteboard prompts). */
  defensibility?: string;
  /** Common gotchas / pitfalls to avoid. */
  gotchas?: string;
  /** Interview angle — 1-2 typical junior-screen questions this maps to. */
  interviewAngle?: string;
  /** Path (rel to workspace root) of the tutorial file to create when starting this day. */
  tutorial?: string;
}

const CURRICULUM_PATH = path.join(WORKSPACE_ROOT, "plan", "09_CURRICULUM.md");
const DAY_HEADING = /^####\s+Day\s+(\d+(?:\.\d+)?)\s+—\s+(.+?)\s*$/gm;

/** Match a `- **Label:** value` line. Value can span the rest of the line. */
function extractField(body: string, label: string): string | undefined {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`^-\\s+\\*\\*${escaped}:\\*\\*\\s+(.+?)$`, "m");
  const m = body.match(re);
  return m ? m[1].trim() : undefined;
}

/** Same as extractField but strips backticks from the value (for file paths). */
function extractBacktickField(body: string, label: string): string | undefined {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`^-\\s+\\*\\*${escaped}:\\*\\*\\s+\`([^\`]+)\``, "m");
  const m = body.match(re);
  return m ? m[1].trim() : undefined;
}

let cache: { mtimeMs: number; days: Map<number, CurriculumDay> } | null = null;

async function loadCurriculum(): Promise<Map<number, CurriculumDay>> {
  const stat = await fs.stat(CURRICULUM_PATH);
  if (cache && cache.mtimeMs === stat.mtimeMs) return cache.days;

  const raw = await fs.readFile(CURRICULUM_PATH, "utf8");
  const days = new Map<number, CurriculumDay>();

  const matches: { day: number; title: string; startIdx: number }[] = [];
  for (const m of raw.matchAll(DAY_HEADING)) {
    matches.push({
      day: parseFloat(m[1]),
      title: m[2].trim(),
      startIdx: m.index! + m[0].length,
    });
  }

  for (let i = 0; i < matches.length; i++) {
    const { day, title, startIdx } = matches[i];
    const endIdx = i + 1 < matches.length ? matches[i + 1].startIdx : raw.length;
    const body = raw.slice(startIdx, endIdx);

    days.set(day, {
      day,
      title,
      why: extractField(body, "Why"),
      subtopics: extractField(body, "Subtopics"),
      exercise: extractField(body, "From-scratch exercise"),
      defensibility: extractField(body, "Defensibility check"),
      gotchas: extractField(body, "Gotchas"),
      interviewAngle: extractField(body, "Interview angle"),
      // Tutorial paths can use either the old "Tutorial file:" or the newer
      // "Tutorial to create:" label. Try both.
      tutorial:
        extractBacktickField(body, "Tutorial to create") ??
        extractBacktickField(body, "Tutorial file"),
    });
  }

  cache = { mtimeMs: stat.mtimeMs, days };
  return days;
}

export async function getCurriculumDay(day: number): Promise<CurriculumDay | null> {
  const days = await loadCurriculum();
  return days.get(day) ?? null;
}

export async function getAllCurriculumDays(): Promise<CurriculumDay[]> {
  const days = await loadCurriculum();
  return [...days.values()].sort((a, b) => a.day - b.day);
}
