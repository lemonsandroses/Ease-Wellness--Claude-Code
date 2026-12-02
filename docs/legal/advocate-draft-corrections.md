# Corrections to the advocate's privacy policy draft

Checked clause by clause against the shipping code (build 16). Every item
below is verified against a file and line, not assumed. Clause numbers refer
to the advocate's draft, `(Clean) Ease_Privacy Policy (1).docx`.

The draft is sound as legal drafting. The problem is that it describes four
features Ease does not have. A privacy policy that over-declares is not
"safely conservative": it tells a regulator we process data we never touch,
and it contradicts the App Store listing, which states the app is free and
collects no photos.

---

## A. Features described that do not exist — must be removed

### A1. Meal and nutrition logging — Clause 4.2.2

> "meals and their nutritional breakdown"

**Removed from the app in build 11.** The meal logger, its photo capture, the
AI estimation edge function and the photo store were all deleted.
`scripts/audit.sh` fails the build if any reference returns.

**Action:** delete that phrase from 4.2.2.

### A2. Google Calendar import — Clauses 4.2.3, 5.1 (table row), 6.2.1, 8.3 (Google Calendar row), 8.6 (entire Google API Limited Use clause)

The draft says we take read-only access to the user's Google Calendar and
store event titles, times, locations and notes.

**The feature is disabled.** `src/components/GoogleConnect.tsx:19`:

```ts
const GOOGLE_CALENDAR_ENABLED: boolean = false;
```

Tapping Connect shows a "coming soon" message. `fetchGoogleEvents` is never
reached. **No calendar data has ever been imported from Google.**

Calendar events in Ease are created by the user inside the app. That is a
real data category and should stay — but as user-entered data, not imported
data.

**Action:**
- Rewrite 4.2.3 as: events and tasks *you create inside Ease* — title, date,
  times, location, notes, done state. State plainly that Ease does not read
  from or write to Google Calendar, Apple Calendar or any external calendar.
- Delete 6.2.1 (nothing to disconnect).
- Delete the Google Calendar row from 8.3.
- **Delete Clause 8.6 entirely.** Google's Limited Use policy applies to apps
  that receive Google API user data. Ease receives none. Asserting compliance
  with a policy that does not apply is a claim about a data flow that does
  not exist.
- Reinstate 8.6 and 4.2.3's import language in the same change that sets
  `GOOGLE_CALENDAR_ENABLED = true`, not before.

### A3. Subscriptions and RevenueCat — Clauses 2.1.10, 4.2.4, 5.1 (table row), 8.3 (RevenueCat and Apple/Google payment rows), 8.4, 10.2.2, 10.4

**Ease is free.** There is no in-app purchase, no paywall, and RevenueCat is
not integrated — its SDK is absent and even its environment typings were
removed (`src/vite-env.d.ts`). No payment data of any kind is received.

This one matters beyond accuracy: the App Store listing states "No
subscription, no in-app purchases, nothing behind a paywall." A policy
describing subscription data contradicts the submitted metadata.

**Action:** remove all subscription and RevenueCat content, including
"RevenueCat in the United States" from 8.4 and the deletion instruction in
10.2.2. Keep 10.4's deletion route, dropping the cancellation paragraph.

The database does carry a `subscriptions` table and a `subscribed` flag,
unused. They hold no data today. Reinstate these clauses in the same change
that ships a paywall.

### A4. Google sign-in — Clause 4.2.1

> "If you sign in with Apple or Google"

Google sign-in is **not offered in this build**. `socialAuth.ts:42`
(`googleConfigured`) requires a Google client ID; none is configured, so the
provider list omits Google. The sign-in screen shows Sign in with Apple only.

**Action:** say Apple only. Add Google back when it is configured — note that
Guideline 4.8 then requires Apple alongside it, which the code already
handles.

---

## B. Factually wrong — must be corrected

### B1. Hosting region — Clause 8.1 (contradicts itself)

> "hosted in Northeast Asia, Seoul  (AWS ap-south-1)"

These are two different places. **`ap-south-1` is Mumbai**; Seoul is
`ap-northeast-2`. The same clause then says "Primary hosting in India".

This is not cosmetic. Clause 10.3 relies on CERT-In's requirement to hold ICT
logs **in India**, and Clause 8.4 on transfer rules. If the database is in
Seoul, data is outside India and the analysis changes.

**I cannot verify the region from here.** Check Supabase → Project Settings →
General → Region and tell me what it says.

### B2. Website domain — header and Clause 2.1.11

Draft says `easetracker.app`. The live site, the published policy, the App
Store listing and the in-app link are all **`easewellness.org`**.
`easetracker.app` is the domain that was moved away from.

### B3. Effective date — header

`[13 April 2016]` — ten years early. Should be the date of publication.

### B4. Registered office — Clauses 1.1 and 14.1 disagree

- 1.1: "Org letters, banarasidas estate, New Delhi"
- 14.1: "org letters, banarsidas lane, New Delhi"

Two spellings, and both differ from the address in the currently published
policy ("Ease Office, Third Floor, B-6/B, Vijay Nagar, Delhi"). Needs the
registered office exactly as on the MCA record, used identically in both
clauses.

### B5. Grievance email — Clause 14.1

Draft: `sarasharma@easewellness.org`. The app and the published policy use
`easehealthapp@gmail.com`. Confirm which mailbox is monitored — a grievance
address that bounces is a DPDP failure, not a typo.

---

## C. Describes app behaviour that does not exist yet

### C1. In-app "Withdraw consent" control — Clause 6.2.2

The draft already flags this: *"[CONFIRM: in-app control to be built]"*.

It does not exist. Settings contains **Privacy policy** and **Delete my
account** (`SettingsSheet.tsx:121,184`).

**Action:** either point 6.2.2 at Settings → Delete my account, which is the
honest description, or build the control. Deleting the account is withdrawal
for every category, so the simpler route is to describe what exists.

### C2. Itemized consent notice during onboarding — Clause 6.1

The draft describes a separate screen shown **before any Health Data is
collected**, with an itemized notice, recording "the notice version, choices
and time of Consent".

**This screen does not exist.** Onboarding collects name, date of birth,
cycle details, focus areas and baseline symptoms — Health Data — with no
consent step. The sign-in screen that follows carries a summary and a link to
the policy, which is after collection, not before.

**This is the one item where I would change the app rather than the
document.** Clause 6.1 describes how DPDP consent is meant to work, and
section 6 requires consent to be free, specific, informed and given before
processing. I can build it: an itemized notice as the first onboarding step,
with an explicit affirmative action, storing notice version and timestamp.
Roughly half a day.

Until it exists, 6.1 is a statement about the app that is not true.

---

## D. Conflicts with decisions taken after the draft

### D1. Territory — Clause 3.2

Draft: "The Services are offered in India only."

The App Store listing was opened to **175 territories**, including the EEA
and UK. The two cannot both stand.

Either restore India-only distribution, or the policy needs the GDPR terms —
Article 6(1)(a) and 9(2)(a) bases, data-subject rights, supervisory-authority
complaints, Article 33 breach notification, and an Article 49(1)(a) basis for
the transfer to India, which has no adequacy decision. A clause doing this
was drafted (Clause 17 of the interim policy) and can be given to the
advocate rather than written fresh.

Also note GDPR Article 27: a non-EU controller offering services to EU
residents must appoint an EU representative, and the health-data exemption
does not apply. The representative must be named in the policy.

### D2. Use without an account

The draft assumes an account always exists. The app now offers **"Use Ease
without an account"**, where logs stay on the device and no Personal Data
reaches our servers at all.

Worth a sentence: it is the most privacy-protective thing the app does, and
it is currently undocumented.

---

## E. Cannot verify — confirm before publishing

- **10.2.5, backups 750 days.** This must match Supabase's actual backup
  retention for your plan. I cannot read it.
- **8.2, "documented security program".** Marked "[Confirm if applicable]" in
  the draft. Only claim it if the document exists.
- **4.4, website cookies.** Depends on what Hostinger sets. Worth checking
  what the live site actually drops.
- **10.1, retention schedule and inactivity review trigger.** Marked for
  confirmation; no inactivity review is implemented today.

---

## Summary of what is needed from you

1. Supabase region — Mumbai or Seoul?
2. Registered office, exactly as on the MCA record
3. Grievance email — `easehealthapp@gmail.com` or `sarasharma@easewellness.org`?
4. Territory — India only, or worldwide with GDPR terms added?
5. Whether to build the onboarding consent screen (C2)

With those five answers the draft can be corrected and published in one pass:
markdown source, the in-app copy in `src/data/privacy.ts`, and the website
embed, all generated from one source by `scripts/build-privacy-html.py`.
