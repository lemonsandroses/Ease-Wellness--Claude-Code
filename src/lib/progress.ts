import type { AppState, DayLog } from "@/types";
import { ACHIEVEMENTS } from "@/data/content";
import { addDays, daysBetween, today } from "./date";
import { periodStarts } from "./cycle";
import { buildInsights } from "./insights";

export interface Streak {
  current: number;
  longest: number;
  dates: Set<string>;
}

export function computeStreak(logs: DayLog[], now = today()): Streak {
  const dates = new Set(logs.map((l) => l.date));
  if (!dates.size) return { current: 0, longest: 0, dates };

  // A streak stays alive if you logged today or yesterday.
  let cursor = dates.has(now) ? now : dates.has(addDays(now, -1)) ? addDays(now, -1) : null;
  let current = 0;
  while (cursor && dates.has(cursor)) {
    current++;
    cursor = addDays(cursor, -1);
  }

  const sorted = [...dates].sort();
  let longest = 1;
  let run = 1;
  for (let i = 1; i < sorted.length; i++) {
    run = daysBetween(sorted[i - 1], sorted[i]) === 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
  }

  return { current, longest: Math.max(longest, current), dates };
}

function consecutiveDays(dates: string[], n: number, test: (d: string) => boolean): boolean {
  if (dates.length < n) return false;
  const sorted = [...new Set(dates)].sort();
  let run = 0;
  for (let i = 0; i < sorted.length; i++) {
    const contiguous = i === 0 || daysBetween(sorted[i - 1], sorted[i]) === 1;
    run = contiguous && test(sorted[i]) ? run + 1 : test(sorted[i]) ? 1 : 0;
    if (run >= n) return true;
  }
  return false;
}

/** Ids the user currently qualifies for, regardless of when they were granted. */
export function qualifyingAchievements(state: AppState): Set<string> {
  const { logs } = state;
  const streak = computeStreak(logs);
  const logDates = logs.map((l) => l.date);
  const earned = new Set<string>();

  for (const a of ACHIEVEMENTS) {
    if (a.threshold && streak.longest >= a.threshold) earned.add(a.id);
  }

  if (logs.length >= 1) earned.add("first_log");
  if (periodStarts(logs).length >= 2) earned.add("first_cycle");
  if (consecutiveDays(logDates, 7, (d) => !!logs.find((l) => l.date === d)?.movement)) earned.add("movement_week");

  if (logs.length >= 7) earned.add("consistent_7");
  if (logs.length >= 30) earned.add("consistent_30");
  if (logs.length >= 90) earned.add("consistent_90");

  // "Complete picture" means every section was answered. It also required at
  // least one symptom, which made a day you felt well — every field filled,
  // nothing wrong — permanently ineligible for the badge about filling every
  // field. The scales are 1-5 and the sleep slider 3-11, so none of these can
  // legitimately be zero; `!= null` keeps that true if a scale ever gains one.
  const complete = logs.some(
    (l) => l.energy != null && l.mood != null && l.sleepHours != null && l.stress != null,
  );
  if (complete) earned.add("full_day");

  // Granted only when an insight genuinely exists. It used to arrive at 14
  // logged days while the engine tests nothing before 21, so a badge reading
  // "unlocked your first correlation insight" was guaranteed false the moment
  // it appeared — and stayed false for anyone whose data holds no correlation.
  if (buildInsights(logs, state.profile).insights.length > 0) earned.add("first_pattern");

  return earned;
}

export const MILESTONES = ACHIEVEMENTS.filter((a) => a.threshold).map((a) => a.threshold!) as number[];

export function nextMilestone(current: number): number | null {
  return MILESTONES.find((m) => m > current) ?? null;
}
