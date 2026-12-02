import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import NavBar, { type Tab } from "@/components/NavBar";
import SettingsSheet from "@/components/SettingsSheet";
import Splash from "@/screens/Splash";
import Home from "@/screens/Home";
import { useStore } from "@/lib/store";
import { listenForRecovery } from "@/lib/deepLink";
import { page } from "@/lib/motion";
import type { Pillar } from "@/types";

// Home and the splash load eagerly — they're the first thing anyone sees.
// Everything else is fetched on demand, which keeps Recharts (the single
// heaviest dependency, used only by Patterns) out of the startup bundle.
const Calendar = lazy(() => import("@/screens/Calendar"));
const Body = lazy(() => import("@/screens/Body"));
const Patterns = lazy(() => import("@/screens/Patterns"));
const Onboarding = lazy(() => import("@/screens/Onboarding"));
const Auth = lazy(() => import("@/screens/Auth"));

/** Shown only for the instant a lazy chunk is in flight. */
function ScreenFallback() {
  return (
    <div className="mx-auto w-full max-w-md px-5 pt-10">
      <div className="skeleton h-4 w-24 rounded-full" />
      <div className="skeleton mt-4 h-9 w-48 rounded-lg" />
      <div className="skeleton mt-6 h-40 w-full rounded-[var(--radius-card)]" />
      <div className="skeleton mt-4 h-40 w-full rounded-[var(--radius-card)]" />
    </div>
  );
}

type Stage = "onboarding" | "auth" | "recovery" | "app";

/** The lit space every screen sits in. Fixed, so it never scrolls away. */
function Atmosphere() {
  return (
    <>
      <div className="atmosphere" aria-hidden />
      {/* Keeps scrolled content from colliding with the status bar glyphs. */}
      <div className="status-scrim" aria-hidden />
    </>
  );
}

const SetPassword = lazy(() => import("@/screens/SetPassword"));
// Lazy, because a sixteen-clause legal document is dead weight in the startup
// bundle — almost nobody opens it, and the people who do will wait a moment.
const Privacy = lazy(() => import("@/screens/Privacy"));

/**
 * Set once someone chooses to use Ease without an account.
 *
 * It has to outlive the session. Holding it in React state alone would put
 * the sign-in wall back in front of them on the next cold start, with a
 * phone full of logs behind it.
 */
const GUEST_KEY = "ease.guest.v1";

const readGuest = (): boolean => {
  try {
    return localStorage.getItem(GUEST_KEY) === "1";
  } catch {
    return false; // Private mode, or storage disabled. Fall back to the wall.
  }
};

const writeGuest = (on: boolean) => {
  try {
    if (on) localStorage.setItem(GUEST_KEY, "1");
    else localStorage.removeItem(GUEST_KEY);
  } catch {
    /* Not being able to remember the choice is survivable; crashing is not. */
  }
};

export default function App() {
  const { state, ready } = useStore();
  const [splashDone, setSplashDone] = useState(false);
  // Using Ease without an account. Everything works offline already — the
  // store writes to the device and `enqueue` no-ops with no user id — so the
  // only thing that ever required an account was this file's routing. Three
  // places said otherwise: the Settings copy for the signed-out state (which
  // no one could reach), the sign-up blurb, and the App Store review notes
  // telling Apple the app is "fully usable without signing in". Requiring
  // registration for a tracker that needs no server is also the shape of
  // thing Guideline 5.1.1(v) rejects.
  const [guest, setGuest] = useState(readGuest);
  // Set only when the user navigates somewhere the derived stage wouldn't send
  // them — signing out, or reaching sign-in from the onboarding screen.
  const [override, setOverride] = useState<Stage | null>(null);
  // Set when the app is opened by the reset link in a password-recovery email.
  const [recovering, setRecovering] = useState(false);
  const [recoveryExpired, setRecoveryExpired] = useState(false);

  useEffect(
    () =>
      listenForRecovery((outcome) => {
        if (outcome === "recovery") {
          setRecovering(true);
          setRecoveryExpired(false);
        } else if (outcome === "expired") {
          // Send them to sign-in rather than a dead end; the message there
          // tells them to request a fresh link.
          setRecovering(false);
          setRecoveryExpired(true);
          setOverride("auth");
        }
      }),
    [],
  );
  const [tab, setTab] = useState<Tab>("home");
  const [pillar, setPillar] = useState<Pillar>("nutrition");
  const [settingsOpen, setSettingsOpen] = useState(false);
  // The policy is a layer over whatever is behind it, not a tab: it has to be
  // reachable both from Settings inside the app and from the sign-in screen,
  // where Clause 6.1 promises it before anyone consents to anything.
  const [policyFrom, setPolicyFrom] = useState<"settings" | "auth" | "onboarding" | null>(null);

  // Each screen is a fresh page, so it starts at the top. Document scroll is
  // shared across them: without this, signing up lands on Home still scrolled
  // by however far the keyboard pushed the auth form, tucking the header under
  // the notch on a new user's very first view.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tab, override, state.session?.id, splashDone]);

  if (!splashDone)
    return (
      <>
        <Atmosphere />
        <Splash onDone={() => setSplashDone(true)} />
      </>
    );

  // Never decide where someone belongs until their profile has loaded once, or
  // a returning user on a new device gets pushed through onboarding again.
  // Only the first load blocks — later re-syncs happen behind the UI.
  if (!ready) {
    return (
      <div className="flex min-h-[calc(100dvh-var(--safe-top))] items-center justify-center">
        <p className="eyebrow">Loading your plan…</p>
      </div>
    );
  }

  // Every feature is free. Nothing in the app is gated on payment, and only
  // syncing across devices is gated on an account.
  const derived: Stage = state.session
    ? "app"
    : state.profile.onboardedAt
      ? guest
        ? "app"
        : "auth"
      : "onboarding";
  // Recovery wins over everything. The deep link establishes a session, so the
  // derived stage would otherwise be "app" — dropping someone into their data
  // with the old password still working and no prompt to change it.
  const stage: Stage = recovering ? "recovery" : (override ?? derived);
  const clear = () => setOverride(null);

  // Opaque and scrollable in its own right. It sits above the settings sheet
  // (z-50) rather than inside it: the sheet's panel is animated with a
  // transform, and a `fixed` child of a transformed element resolves against
  // that element instead of the viewport.
  const policy = (
    <AnimatePresence>
      {policyFrom ? (
        <motion.div
          className="fixed inset-0 z-[70] overflow-y-auto bg-void pt-[var(--safe-top)]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          <Suspense fallback={<ScreenFallback />}>
            <Privacy
              onBack={() => {
                // Back goes where it came from, so reading the policy mid-way
                // through Settings doesn't throw away where you were.
                if (policyFrom === "settings") setSettingsOpen(true);
                setPolicyFrom(null);
              }}
            />
          </Suspense>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  if (stage === "recovery") {
    return (
      <Suspense fallback={<ScreenFallback />}>
        <Atmosphere />
        <SetPassword onDone={() => setRecovering(false)} />
      </Suspense>
    );
  }

  if (stage === "onboarding") {
    return (
      <Suspense fallback={<ScreenFallback />}>
        <Atmosphere />
        <Onboarding
          onDone={clear}
          onSignIn={() => setOverride("auth")}
          onOpenPolicy={() => setPolicyFrom("onboarding")}
        />
        {policy}
      </Suspense>
    );
  }
  if (stage === "auth") {
    return (
      <Suspense fallback={<ScreenFallback />}>
        <Atmosphere />
        <Auth
          onDone={() => {
            // Signing in supersedes guest mode. The logs made on the device
            // are not lost: hydrate reconciles them against the account and
            // re-queues anything the server has never seen.
            writeGuest(false);
            setGuest(false);
            clear();
          }}
          linkExpired={recoveryExpired}
          onOpenPolicy={() => setPolicyFrom("auth")}
          onSkip={() => {
            writeGuest(true);
            setGuest(true);
            clear();
          }}
        />
        {policy}
      </Suspense>
    );
  }

  return (
    <div className="min-h-[calc(100dvh-var(--safe-top))]">
      <Atmosphere />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main key={tab} variants={page} initial="hidden" animate="show" exit="exit">
          {tab === "home" ? (
            <Home
              onOpenSettings={() => setSettingsOpen(true)}
              onOpenCalendar={() => setTab("calendar")}
              onOpenPillar={(p) => {
                setPillar(p);
                setTab("body");
              }}
            />
          ) : null}
          <Suspense fallback={<ScreenFallback />}>
            {tab === "calendar" ? <Calendar /> : null}
            {tab === "body" ? <Body pillar={pillar} onPillar={setPillar} /> : null}
            {tab === "patterns" ? <Patterns /> : null}
          </Suspense>
        </motion.main>
      </AnimatePresence>

      <NavBar tab={tab} onTab={setTab} />

      <SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onSignOut={() => {
          // Also the route a guest takes to reach sign-up, so the flag has to
          // come off or the wall is skipped straight back to the app.
          writeGuest(false);
          setGuest(false);
          setTab("home");
          setOverride("auth");
        }}
        onOpenPolicy={() => {
          setSettingsOpen(false);
          setPolicyFrom("settings");
        }}
      />

      {policy}
    </div>
  );
}
