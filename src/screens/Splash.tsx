import { useEffect, useMemo } from "react";
import { motion } from "motion/react";
import { useStore } from "@/lib/store";
import { computeStreak } from "@/lib/progress";
import { today } from "@/lib/date";

/**
 * The first screen of every launch.
 *
 * For someone opening Ease for the first time it is the product's name and
 * what it is for. For everyone after that it is a greeting — their name, the
 * time of day, and one line about where they actually are. An app opened
 * twenty times a month should recognise the person opening it rather than
 * introduce itself again every time.
 *
 * The line underneath comes from real state, not decoration: whether today is
 * already logged, whether a streak is running, whether there is any history at
 * all. Same instructional voice as the rest of the app — what to do, not how
 * to feel.
 *
 * Everything read here comes from the cache, which `read()` loads
 * synchronously, so it is correct on the first frame and waits for nothing.
 */

function partOfDay(hour: number): string {
  if (hour < 5) return "Still up";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  if (hour < 22) return "Good evening";
  return "Good night";
}

export default function Splash({ onDone }: { onDone: () => void }) {
  const { state } = useStore();

  useEffect(() => {
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, [onDone]);

  const { heading, line } = useMemo(() => {
    const name = state.profile.name?.trim().split(/\s+/)[0];
    const returning = Boolean(state.profile.onboardedAt);

    // Never greet someone who has not told us who they are yet.
    if (!returning) {
      return {
        heading: "Ease",
        line: "Your cycle, your symptoms and what helps — in one place.",
      };
    }

    const greeting = partOfDay(new Date().getHours());
    const streak = computeStreak(state.logs);
    const loggedToday = state.logs.some((l) => l.date === today());

    let body: string;
    if (loggedToday) {
      body = streak.current > 1 ? `Today is logged. ${streak.current} days in a row.` : "Today is logged.";
    } else if (streak.current > 0) {
      body = `${streak.current} ${streak.current === 1 ? "day" : "days"} in a row. Keep it going.`;
    } else if (state.logs.length) {
      body = "Log today to pick the thread back up.";
    } else {
      body = "Log your first day whenever you are ready.";
    }

    return { heading: name ? `${greeting}, ${name}.` : `${greeting}.`, line: body };
  }, [state.profile.name, state.profile.onboardedAt, state.logs]);

  // The wordmark is one short word and carries a much larger size; a greeting
  // is a sentence that wraps. Sizing them the same would either shrink the logo
  // or push a two-line greeting off a small screen.
  const isWordmark = heading === "Ease";

  return (
    <motion.button
      onClick={onDone}
      aria-label="Continue"
      className="flex min-h-[calc(100dvh-var(--safe-top))] w-full flex-col items-center justify-center px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h1
        className={`display-xl lit text-center ${isWordmark ? "text-[88px]" : "text-[44px] leading-[1.1]"}`}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {heading}
      </motion.h1>
      <motion.p
        className="mt-5 max-w-[28ch] text-center text-[14.5px] leading-relaxed text-ash"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.6 }}
      >
        {line}
      </motion.p>
      <motion.div
        className="gilt-hair mt-12 h-px w-24"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.5, duration: 0.9, ease: "easeOut" }}
      />
    </motion.button>
  );
}
