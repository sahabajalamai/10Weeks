import { Fragment } from "react";
import Link from "next/link";
import { getToday } from "@/lib/today";
import { WEEKLY_PLAN, TOTAL_WEEKS } from "@/lib/weekly-plan";
import {
  addDays,
  afterPlan,
  beforePlan,
  clampToPlan,
  fromIso,
  sundayOf,
  toIso,
  weekDates,
} from "@/lib/date-utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface HomeProps {
  searchParams: Promise<{ date?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const requested = fromIso(params.date);
  const rawSelected = requested ?? new Date();
  const selected = clampToPlan(rawSelected);

  const today = await getToday(selected);
  const realTodayIso = toIso(new Date());
  const isRealToday = today.date === realTodayIso;

  // Prev / next week Sunday for arrows
  const selSunday = sundayOf(selected);
  const prevSunday = addDays(selSunday, -7);
  const nextSunday = addDays(selSunday, 7);
  const canGoPrev = !beforePlan(prevSunday);
  const canGoNext = !afterPlan(nextSunday);

  return (
    <main className="mx-auto max-w-2xl px-6 py-16 space-y-12">
      <Header
        today={today}
        isRealToday={isRealToday}
        realTodayIso={realTodayIso}
      />
      <TodayCard today={today} />
      <WeekCalendar
        selectedIso={today.date}
        realTodayIso={realTodayIso}
        prevSundayIso={canGoPrev ? toIso(prevSunday) : null}
        nextSundayIso={canGoNext ? toIso(nextSunday) : null}
        weekNumber={today.weekNumber}
        weekDateRange={today.weekly?.dateRange ?? ""}
      />
      <ProgressStrip today={today} />
    </main>
  );
}

function Header({
  today,
  isRealToday,
  realTodayIso,
}: {
  today: Awaited<ReturnType<typeof getToday>>;
  isRealToday: boolean;
  realTodayIso: string;
}) {
  return (
    <header className="flex items-baseline justify-between gap-4">
      <div>
        <div className="text-sm font-medium text-muted-foreground">
          {today.weekday} · {today.date}
          {!isRealToday && (
            <span className="ml-2 text-xs italic">(viewing)</span>
          )}
        </div>
        <h1 className="mt-1 text-lg font-semibold">
          Week {today.weekNumber} · {rhythmLabel(today.dayType)}
          {today.curriculum && (
            <span className="text-muted-foreground font-normal">
              {" · "}Day {today.curriculum.day} of {today.curriculumTotal}
            </span>
          )}
        </h1>
      </div>
      <nav className="flex items-center gap-3 text-sm">
        {!isRealToday && (
          <Link
            href={`/?date=${realTodayIso}`}
            className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Today
          </Link>
        )}
        <Link
          href="/read"
          className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Reader
        </Link>
      </nav>
    </header>
  );
}

function rhythmLabel(t: "work" | "free" | "review"): string {
  if (t === "work") return "work day (3 hr)";
  if (t === "free") return "free day (6–7 hr)";
  return "Sunday review (30 min)";
}

function TodayCard({
  today,
}: {
  today: Awaited<ReturnType<typeof getToday>>;
}) {
  if (today.beyondPlan) {
    return (
      <section className="rounded-lg border border-border p-6">
        <div className="text-sm text-muted-foreground">
          Plan window has ended. If no offer signed, revisit
          {" "}
          <code>plan/08_FOUR_MONTH_BLENDED_PLAN.md</code> §11 slip policy.
        </div>
      </section>
    );
  }

  const c = today.curriculum;

  return (
    <section className="rounded-lg border border-border p-6 space-y-5">
      {/* AI/ML — richest row; renders the full curriculum entry */}
      <div className="grid grid-cols-[72px_1fr] items-start gap-4">
        <div className="pt-0.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          AI/ML
        </div>
        {c ? (
          <div className="text-sm leading-relaxed space-y-2">
            <div className="font-semibold text-base">
              Day {c.day}: {c.title}
            </div>
            {c.why && (
              <div className="text-muted-foreground italic">{c.why}</div>
            )}
            {c.subtopics && (
              <Detail label="Subtopics" value={c.subtopics} />
            )}
            {c.exercise && (
              <Detail label="From-scratch exercise" value={c.exercise} />
            )}
            {c.defensibility && (
              <Detail label="Defensibility check" value={c.defensibility} />
            )}
            {c.gotchas && <Detail label="Gotchas" value={c.gotchas} />}
            {c.interviewAngle && (
              <Detail label="Interview angle" value={c.interviewAngle} />
            )}
            {c.tutorial && (
              <div className="text-xs text-muted-foreground pt-1">
                Tutorial to create:{" "}
                <code className="rounded bg-muted px-1 py-0.5">
                  {c.tutorial}
                </code>
              </div>
            )}
          </div>
        ) : (
          <div className="text-sm text-muted-foreground">
            — (no curriculum day for calendar day {today.calendarDay})
          </div>
        )}
      </div>

      <RowSimple label="Cloud" value={today.cloud} />
      <RowSimple label="Project" value={today.project} />
      <RowSimple label="Coding" value={today.coding} />
      <RowSimple
        label="Apps"
        value={
          today.appsToday > 0
            ? `${today.appsToday} today · ${today.appsThisWeek} this week`
            : today.appsThisWeek > 0
            ? `— · ${today.appsThisWeek} this week`
            : null
        }
      />
    </section>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}:{" "}
      </span>
      <span>{value}</span>
    </div>
  );
}

function RowSimple({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="grid grid-cols-[72px_1fr] items-start gap-4">
      <div className="pt-0.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      <div className="text-sm leading-relaxed">
        {value ?? <span className="text-muted-foreground">—</span>}
      </div>
    </div>
  );
}

function WeekCalendar({
  selectedIso,
  realTodayIso,
  prevSundayIso,
  nextSundayIso,
  weekNumber,
  weekDateRange,
}: {
  selectedIso: string;
  realTodayIso: string;
  prevSundayIso: string | null;
  nextSundayIso: string | null;
  weekNumber: number;
  weekDateRange: string;
}) {
  const selectedDate = fromIso(selectedIso)!;
  const days = weekDates(selectedDate);
  const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <section aria-label="Week calendar" className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        {prevSundayIso ? (
          <Link
            href={`/?date=${prevSundayIso}`}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Previous week"
          >
            ‹ prev
          </Link>
        ) : (
          <span className="text-muted-foreground/40 cursor-not-allowed" aria-hidden>
            ‹ prev
          </span>
        )}
        <div className="font-medium">
          Week {weekNumber} · {weekDateRange}
        </div>
        {nextSundayIso ? (
          <Link
            href={`/?date=${nextSundayIso}`}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Next week"
          >
            next ›
          </Link>
        ) : (
          <span className="text-muted-foreground/40 cursor-not-allowed" aria-hidden>
            next ›
          </span>
        )}
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {days.map((d, i) => {
          const iso = toIso(d);
          const isSelected = iso === selectedIso;
          const isRealToday = iso === realTodayIso;
          const outOfPlan = beforePlan(d) || afterPlan(d);

          const cellClasses = [
            "flex flex-col items-center justify-center gap-1 rounded-md border py-2.5 text-center transition-colors",
            outOfPlan
              ? "border-border/40 text-muted-foreground/50 cursor-not-allowed"
              : isSelected
              ? "border-foreground bg-foreground text-background"
              : "border-border hover:bg-accent hover:text-accent-foreground",
          ].join(" ");

          const content = (
            <>
              <span className="text-[10px] font-medium uppercase tracking-wider opacity-70">
                {weekdayLabels[i]}
              </span>
              <span className="text-base tabular-nums font-semibold">
                {d.getDate()}
              </span>
              {isRealToday && !isSelected && (
                <span
                  className="h-1 w-1 rounded-full bg-foreground"
                  aria-label="Real today"
                />
              )}
              {isRealToday && isSelected && (
                <span
                  className="h-1 w-1 rounded-full bg-background"
                  aria-label="Real today"
                />
              )}
              {!isRealToday && <span className="h-1 w-1" aria-hidden />}
            </>
          );

          if (outOfPlan) {
            return (
              <div
                key={iso}
                className={cellClasses}
                title={`${iso} · outside plan window`}
              >
                {content}
              </div>
            );
          }

          return (
            <Link
              key={iso}
              href={`/?date=${iso}`}
              className={cellClasses}
              title={iso}
              aria-current={isSelected ? "page" : undefined}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function ProgressStrip({
  today,
}: {
  today: Awaited<ReturnType<typeof getToday>>;
}) {
  const cells = WEEKLY_PLAN.map((w) => {
    let state: "past" | "current" | "future" = "future";
    if (w.week < today.weekNumber) state = "past";
    else if (w.week === today.weekNumber) state = "current";
    return { ...w, state };
  });

  return (
    <section aria-label="Overall progress" className="space-y-4">
      <div className="flex items-baseline justify-between">
        <div className="text-sm font-medium">
          Week {today.weekNumber} of {TOTAL_WEEKS}
        </div>
        <div className="text-xs text-muted-foreground tabular-nums">
          {today.percentComplete}%
        </div>
      </div>

      <div className="flex items-center gap-[3px]">
        {cells.map((cell, i) => {
          const showSep = i > 0 && cells[i - 1].month !== cell.month;
          return (
            <Fragment key={cell.week}>
              {showSep && (
                <div aria-hidden className="mx-1 h-6 w-px bg-border" />
              )}
              <div
                title={`Week ${cell.week} · ${cell.dateRange}`}
                aria-label={`Week ${cell.week}, ${cell.state}`}
                className={
                  "h-6 flex-1 rounded-sm border " +
                  (cell.state === "past"
                    ? "bg-foreground border-foreground"
                    : cell.state === "current"
                    ? "bg-foreground/20 border-foreground ring-2 ring-foreground/40"
                    : "bg-transparent border-border")
                }
              />
            </Fragment>
          );
        })}
      </div>

      <div className="flex justify-between text-[10px] uppercase tracking-wider text-muted-foreground">
        <span>Wk 1</span>
        <span>M1</span>
        <span>M2</span>
        <span>M3</span>
        <span>M4</span>
        <span>Wk 17</span>
      </div>
    </section>
  );
}
