# App Store listing copy

Draft for App Store Connect. Everything here is checked against what build 9
actually does — nothing describes a feature that was removed, and nothing
promises a diagnosis.

Two rules shaped it. **Apple rejects health apps that imply medical claims**,
so this says "patterns" and "track", never "diagnose", "treat" or "cure". And
it never says *predict* — Ease estimates, and the app itself says so on screen.

---

## Name (30 max)

```
Ease
```

## Subtitle (30 max)

```
PCOS & cycle patterns
```
*29 characters. Carries the two words someone searches for and the thing the
app is actually good at.*

Alternatives if you want a different emphasis:
- `Cycle, symptoms, patterns` — 25, broader, less PCOS-specific
- `Track your cycle & symptoms` — 27, plainest

---

## Promotional text (170 max — editable any time, no review)

```
Log a minute a day. After three weeks Ease starts testing your data for what
your symptoms actually track with — your cycle, your sleep, your stress.
```
*Change this freely between releases; it does not need App Review.*

---

## Description (4000 max)

```
Ease is a cycle and symptom tracker built for irregular cycles and PCOS.

Most trackers assume a 28-day cycle and quietly fail when yours is 41 days.
Ease doesn't. It keeps counting, tells you plainly that the cycle is running
long, and keeps the estimate honest instead of pretending to know.

A MINUTE A DAY

Log bleeding, symptoms, energy, mood, sleep, stress and movement from one
screen. Every symptom is in front of you — tap once for mild, again for
moderate, again for strong. Nothing is hidden behind a menu, because a symptom
you skip is a gap in the picture.

PATTERNS, NOT GUESSES

After about three weeks of logging, Ease looks for relationships across your own
data: which symptoms cluster in which phase, how your sleep tracks with your
energy, whether stress shows up before a flare. It tests every relationship
statistically and only reports what holds up — and it tells you how many days
each finding rests on, so you can judge it for yourself.

When nothing stands out, it says so. An app that always has something clever
to tell you is making it up.

WHAT TO ACTUALLY DO

Six areas — nutrition, exercise, stress, metabolism, skin and hair — each with
specific, practical guidance written for PCOS rather than general wellness.
Pair protein with carbs. Walk after your largest meal. Expect twelve weeks
before hair changes show. Concrete things, with the reasoning behind them.

YOUR CYCLE, DRAWN HONESTLY

A ring that shows where you are and which phase you're in, with the day count
that keeps going past the expected date — because a long cycle is the signal,
not an error to hide.

BUILT TO NOT LOSE YOUR DATA

Everything is kept on your device first and synced to your account when you're
signed in. A log written offline is never discarded; it syncs when the
connection returns.

PRIVATE BY DEFAULT

No advertising SDK. No analytics SDK. No tracking pixel. Ease does not collect
your location, contacts, photos, microphone or camera. Your health data is
never sold and never shared with advertisers.

FREE

Every feature, for everyone. No subscription, no in-app purchases, nothing
behind a paywall.

Ease is not a medical device and does not diagnose or treat anything. It is
not contraception. Talk to a doctor about symptoms that concern you,
particularly if long cycles repeat.
```

---

## Keywords (100 max, comma-separated, no spaces)

```
pcos,period,cycle,menstrual,ovulation,symptom,tracker,hormone,fertility,irregular,women,health,log
```
*99 characters. Do not repeat the app name or subtitle — Apple already indexes
those, so repeating wastes the field.*

---

## Support URL (required)

```
https://easewellness.org
```

## Marketing URL (optional)

```
https://easewellness.org
```

## Privacy Policy URL (required — review rejects a health app without it)

```
https://easewellness.org/privacy
```
**Check this resolves before submitting.** The policy is in
`docs/legal/privacy-policy.html`; publish it at that path, or change this to
wherever it actually lives.

---

## What's New (first release)

```
First release.
```

---

## App Review notes

```
Ease is free. There are no in-app purchases, no subscriptions and no paywall;
every feature is available to every account.

No account is required. To review the app without creating one:

  1. Complete the short onboarding (name, date of birth, cycle details).
  2. On the sign-in screen that follows, tap "Use Ease without an account".

Every screen and feature is then reachable, with data kept on the device.
Signing in only adds syncing across devices.

Sign in with Apple is offered. There is no other third-party sign-in.

Ease makes no medical claims. Cycle phases are presented as estimates, and the
app states on screen that the estimate is approximate. It is not contraception
and does not diagnose or treat any condition.
```

---

## Age rating

- **Medical or Treatment Information: Frequent**
- **Health or Wellness Topics: Yes**
- Everything else: None / No. Verified against the content — no profanity,
  horror, dating, and no mention of alcohol, tobacco or drugs anywhere.

This said "Infrequent" until it was checked against the app. Infrequent means
users *rarely* encounter the content; Ease puts PCOS guidance in front of
them every session — six pillars, 29 guidance items, and "what to do this
week" on Home. Frequent raises the rating to 17+, which is right: onboarding
already rejects under-18s and Clause 12 of the privacy policy requires it.

---

## Category

- **Primary:** Health & Fitness
- **Secondary:** Medical *(optional — Health & Fitness alone is fine, and
  Medical draws closer review scrutiny)*
