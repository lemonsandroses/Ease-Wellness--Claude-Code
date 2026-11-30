import type { CalendarItem, DayLog } from "@/types";

/**
 * Reconcile what the server has with what is on the device.
 *
 * This exists because the write queue lives in memory. A log written while
 * offline — or a moment before the app was killed — is queued in a ref and
 * nowhere else. Hydrate used to adopt the server's rows wholesale, which
 * deleted that log from the device too: the entry appeared to save, and was
 * gone by the next launch.
 *
 * The rule is that the device never loses a write it has not managed to send.
 * Anything the server has not got comes back out of here in `unsyncedLogDates`
 * / `unsyncedEventIds` so it can be queued again, which makes losing the
 * in-memory queue cost one round trip rather than someone's health record.
 *
 * Pure and separate from the store so it can be tested directly — the cost of
 * getting it wrong is silent data loss, which is the kind of bug that does not
 * announce itself.
 */

export interface Side {
  logs: DayLog[];
  events: CalendarItem[];
  achievements: Record<string, string>;
}

export interface Reconciled extends Side {
  /** Local logs the server has not got, or holds an older copy of. */
  unsyncedLogDates: string[];
  /** Local events the server has never seen. */
  unsyncedEventIds: string[];
}

export function reconcile(server: Side, local: Side): Reconciled {
  const serverByDate = new Map(server.logs.map((l) => [l.date, l]));

  // A local log wins when the server has nothing for that date, or when it was
  // edited more recently. `loggedAt` is an ISO string, so it compares
  // lexicographically without parsing.
  const unsyncedLogs = local.logs.filter((l) => {
    const remote = serverByDate.get(l.date);
    return !remote || l.loggedAt > remote.loggedAt;
  });
  const unsyncedDates = new Set(unsyncedLogs.map((l) => l.date));

  const logs = [...server.logs.filter((r) => !unsyncedDates.has(r.date)), ...unsyncedLogs].sort((a, b) =>
    a.date.localeCompare(b.date),
  );

  const serverEventIds = new Set(server.events.map((e) => e.id));
  const unsyncedEvents = local.events.filter((e) => !serverEventIds.has(e.id));

  return {
    logs,
    events: [...server.events, ...unsyncedEvents],
    // Achievements are grant dates that only ever accumulate, so the union is
    // right and the earlier date should win — being told you earned something
    // twice, later than you did, reads as a bug.
    achievements: mergeAchievements(server.achievements, local.achievements),
    unsyncedLogDates: unsyncedLogs.map((l) => l.date),
    unsyncedEventIds: unsyncedEvents.map((e) => e.id),
  };
}

function mergeAchievements(a: Record<string, string>, b: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = { ...a };
  for (const [id, granted] of Object.entries(b)) {
    if (!out[id] || granted < out[id]) out[id] = granted;
  }
  return out;
}
