# Shipping Ease

The routine for getting a build out, and the reasoning behind each step. Run
it the same way every time; the point of a routine is that it catches the
thing you were not looking for.

## Before every build

```bash
./scripts/audit.sh
```

Nothing ships until that prints **All checks passed**. It takes under a minute.

It runs three kinds of check, and the first kind is the least interesting:

**Build.** Typecheck, the test suite, and a real production bundle. Any
project has these.

**Consistency.** The checks that exist because of specific things that went
wrong in this app — all of which typechecked, passed their tests, and built
cleanly on the way to shipping:

| Check | What it caught |
|---|---|
| No preview stubs in `src/` | The marker used to skip the auth wall while previewing a screen. One in a release build ships an app with no sign-in. |
| One pattern threshold | Three files each held their own number, so the log sheet promised patterns at 14 days and the engine tested nothing before 21. |
| Insight count annotated | The "relationships tested" figure shown to users is hand-maintained and had already drifted once, counting analyses that were deleted. |
| No removed features described | Meal logging was deleted but the App Store screenshots still advertised it. |
| No placeholders in the policy | `[Backup Retention Period]` reached a legal document that was about to be published. |
| Build number on both configs | Debug and Release can drift apart silently. |
| No secrets in `src/` | Anything in the client bundle is readable by anyone who downloads the app. |

A line that names a removed feature on purpose — the migration that deletes
its leftover rows has to say what it is deleting — carries the marker
`audit-ok`. Use it sparingly and only on the line that needs it.

**Legal.** Regenerates the privacy policy HTML from the markdown and refuses
to write if a placeholder, a removed feature or the stale contact domain
survives. Also checks the in-app copy still states the facts a regulator
checks first: the CIN, where data is stored, and the no-analytics claim.

## Cutting the build

```bash
./scripts/release-ios.sh
```

Web build → `cap sync` → archive → export. Produces
`ios/App/build/export/App.ipa`.

Bump `CURRENT_PROJECT_VERSION` in `ios/App/App.xcodeproj/project.pbxproj`
first — both occurrences — and commit that on its own, so the build number in
App Store Connect maps to exactly one commit.

Then confirm the binary is the one you think it is, rather than trusting the
script:

```bash
unzip -q -o ios/App/build/export/App.ipa -d /tmp/ipa && /usr/libexec/PlistBuddy -c "Print :CFBundleIdentifier" -c "Print :CFBundleVersion" /tmp/ipa/Payload/App.app/Info.plist
```

## Uploading

Validate first. It is the same round trip as an upload and it fails faster.

```bash
xcrun altool --validate-app -f ios/App/build/export/App.ipa -t ios --apiKey YXRJJ5RD87 --apiIssuer 3c9886fc-e0e6-4806-9c67-0869b3e73bbb
```

```bash
xcrun altool --upload-app -f ios/App/build/export/App.ipa -t ios --apiKey YXRJJ5RD87 --apiIssuer 3c9886fc-e0e6-4806-9c67-0869b3e73bbb
```

The key itself lives in `~/.appstoreconnect/private_keys/` and is read by
path. Never paste its contents anywhere.

Processing takes 10–30 minutes. The build then has to be **attached to the
App Store version** — uploading alone does not do it.

## Reviewing a change by hand

The audit cannot read intent. Before shipping anything that touches what the
app tells a user about their health, check these by hand:

1. **Does every sentence on screen match what the code computes?** The
   worst bugs in this app were not crashes. They were a badge saying a
   correlation had been found when none had, and a phase comparison
   reporting a rhythm that was an artefact of how days were labelled.
2. **Does every chart's axis mean what it appears to mean?** Two line charts
   plotted one point per *logged* day, so a seventeen-day gap rendered as a
   single step. Nothing was wrong with the numbers; the axis was lying.
3. **Can a value legitimately be zero?** Several checks used `if (x)` on
   scales that start at 1 today. They are correct now and would break
   silently the day a scale gains a zero.
4. **What happens at 200 days, and at 0?** Both are in the test suite. Add to
   it rather than checking by hand twice.

## Verifying on a simulator

The app is behind a sign-in wall, so previewing an inner screen needs a
temporary stub in `App.tsx`. If you add one, mark it `TEMP-PREVIEW-STUB` —
`audit.sh` refuses to pass while one is present, which is the only reason it
has never shipped.
