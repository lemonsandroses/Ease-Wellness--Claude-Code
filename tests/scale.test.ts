/**
 * Scale simulation for the sync reconciliation.
 *
 * This does NOT simulate 20 million real users against Supabase — that is load
 * testing against live infrastructure, and is not something to run from here.
 * What it does do is exercise the reconciliation logic across a very large
 * number of randomised user-days, because that is where silent data loss would
 * come from: not from load, but from an ordering or merge case nobody thought of.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { reconcile } from "@/lib/reconcile";
import { computeStreak } from "@/lib/progress";
import type { DayLog } from "@/types";

const DAYS = 200;
// Default small so `npm test` stays quick. The full run is
//     USERS=100000 npx tsx --test tests/scale.test.ts
// which is 20,000,000 user-days and takes about two and a half minutes.
const USERS = Number(process.env.USERS ?? 2_000);

function mulberry32(a: number) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const key = (i: number) => {
  const d = new Date(Date.UTC(2025, 0, 1) + i * 86_400_000);
  return d.toISOString().slice(0, 10);
};

test(`${USERS.toLocaleString()} users x ${DAYS} days: no user loses a single day`, () => {
  let lostDays = 0, wrongOrder = 0, badStreak = 0, totalDays = 0;

  for (let u = 0; u < USERS; u++) {
    const rnd = mulberry32(u * 2654435761);
    let server: { logs: DayLog[]; events: never[]; achievements: Record<string, string> } =
      { logs: [], events: [], achievements: {} };
    let local = { logs: [] as DayLog[], events: [] as never[], achievements: {} as Record<string, string> };

    for (let d = 0; d < DAYS; d++) {
      const date = key(d);
      const log: DayLog = {
        date, bleeding: "none", symptoms: {}, energy: 3,
        loggedAt: `${date}T${String(8 + (d % 12)).padStart(2, "0")}:00:00.000Z`,
      } as DayLog;

      local = { ...local, logs: [...local.logs.filter((l) => l.date !== date), log] };

      // Hydrate at random moments, as a real app does on launch and foreground.
      if (rnd() < 0.35) {
        const r = reconcile(server, local);
        local = { logs: r.logs, events: [], achievements: r.achievements };
      }
      // The push succeeds most of the time; sometimes the network or the app dies.
      if (rnd() > 0.25) server = { ...server, logs: [...server.logs.filter((l) => l.date !== date), log] };
    }

    const final = reconcile(server, local);
    totalDays += final.logs.length;
    if (final.logs.length !== DAYS) lostDays += DAYS - final.logs.length;
    const dates = final.logs.map((l) => l.date);
    if (dates.join() !== [...dates].sort().join()) wrongOrder++;
    if (computeStreak(final.logs, key(DAYS - 1)).current !== DAYS) badStreak++;
  }

  console.log(`    simulated ${totalDays.toLocaleString()} user-days`);
  assert.equal(lostDays, 0, `${lostDays} days lost across ${USERS} users`);
  assert.equal(wrongOrder, 0, `${wrongOrder} users had logs out of order`);
  assert.equal(badStreak, 0, `${badStreak} users had a broken streak`);
});
