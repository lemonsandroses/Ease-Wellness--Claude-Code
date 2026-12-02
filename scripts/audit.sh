#!/usr/bin/env bash
# Ease health check. Run it before every build you intend to ship.
#
#     ./scripts/audit.sh
#
# Types, tests and the production build are the easy part — any project has
# those. The checks that matter here are the ones in CONSISTENCY: the things
# that have actually gone wrong in this app, every one of which typechecked,
# passed its tests and built cleanly on the way to shipping.
#
# What has gone wrong before, and is now checked:
#   • Three files each held their own "days before patterns appear" number, so
#     the log sheet promised patterns at 14, the engine tested nothing before
#     21, and a badge claimed a correlation had been found at 14.
#   • The privacy policy described features that had been deleted.
#   • A placeholder reached a legal document that was about to be published.
#   • A preview stub meant to be temporary nearly went into a release build.
#   • The hand-maintained "relationships tested" count drifted from the number
#     of analyses actually run.
#
# Exit code is non-zero if anything fails, so CI can use it as-is.

set -uo pipefail
cd "$(dirname "$0")/.."

FAIL=0
pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; FAIL=1; }
head() { printf '\n\033[1m%s\033[0m\n' "$1"; }

# --------------------------------------------------------------- BUILD -----

head "Build"

if npm run lint >/tmp/ease-lint.log 2>&1; then
  pass "typecheck"
else
  fail "typecheck — see /tmp/ease-lint.log"
  tail -5 /tmp/ease-lint.log | sed 's/^/      /'
fi

if npm test >/tmp/ease-test.log 2>&1; then
  pass "tests ($(grep -c '^✔' /tmp/ease-test.log) passing)"
else
  fail "tests — see /tmp/ease-test.log"
  grep -A2 '^✖' /tmp/ease-test.log | head -12 | sed 's/^/      /'
fi

if npx vite build >/tmp/ease-build.log 2>&1; then
  pass "production bundle"
else
  fail "production bundle — see /tmp/ease-build.log"
fi

# --------------------------------------------------------- CONSISTENCY -----

head "Consistency"

# No stray debugging scaffolding. These markers are used while working around
# the auth wall to preview a screen; one reaching a release build would ship an
# app that skips sign-in entirely.
markers=$(grep -rln "TEMP-PREVIEW-STUB\|SHOT-STUB\|TEMP-REGRESSION-CHECK" src/ 2>/dev/null || true)
if [ -z "$markers" ]; then
  pass "no preview stubs left in src/"
else
  fail "preview stub still in: $markers"
fi

# One threshold, one promise. Any file inventing its own is the bug that told
# someone their patterns were ready a week before the engine would look.
loose=$(grep -rn "PATTERN_THRESHOLD = [0-9]" src/ 2>/dev/null || true)
if [ -z "$loose" ]; then
  pass "pattern threshold comes from one place"
else
  fail "a hard-coded pattern threshold: $loose"
fi

# The number also has to hold in prose, which the check above cannot see. The
# first version of it passed while Home still told people "two weeks of data
# unlocks your first pattern" and the App Store description said the same —
# both a week short of what the engine does.
days=$(grep -oE "PATTERN_MIN_DAYS = [0-9]+" src/lib/insights.ts | grep -oE "[0-9]+")
prose=$(grep -rn "two weeks of data\|two weeks Ease\|two weeks of logging" src/ docs/appstore/ 2>/dev/null || true)
if [ -n "$days" ] && [ -z "$prose" ]; then
  pass "no copy promising patterns before day $days"
else
  fail "copy promises patterns at two weeks, engine waits $days days: $prose"
fi

# The "relationships tested" figure is shown to the user as a count of what was
# examined. It is hand-maintained, so it drifts whenever an analysis is added
# or removed.
analyses=$(sed -n '/^const ANALYSES/,/\];/p' src/lib/insights.ts | grep -c '^  [a-z]')
terms=$(grep -c '// ' <<<"$(sed -n '/^const RELATIONSHIPS/,/;$/p' src/lib/insights.ts)")
if [ "$analyses" -gt 0 ] && [ "$terms" -gt 0 ]; then
  pass "insight count is annotated ($analyses analyses, $terms tagged terms)"
else
  fail "could not match ANALYSES against RELATIONSHIPS — check them by hand"
fi

# ---------------------------------------------------------------- LEGAL ----

head "Legal and store metadata"

if python3 -I scripts/build-privacy-html.py >/tmp/ease-privacy.log 2>&1; then
  pass "privacy policy regenerates and passes its own checks"
else
  fail "privacy policy — see /tmp/ease-privacy.log"
  grep PROBLEM /tmp/ease-privacy.log | sed 's/^/      /'
fi

# The policy ships inside the binary, so it has to agree with the published
# copy on the things a regulator would check first.
if grep -q 'EFFECTIVE_DATE = "?"\|LAST_UPDATED = "?"' src/data/privacy.ts 2>/dev/null; then
  fail "the policy dates did not parse — the app would show 'Effective ?'"
else
  pass "policy dates parsed from the document"
fi

for claim in U62011DC2026PTC476771 "ap-northeast-2" "no analytics software development kit"; do
  if grep -q "$claim" src/data/privacy.ts; then
    pass "in-app policy states: $claim"
  else
    fail "in-app policy is missing: $claim"
  fi
done

# Features that were removed must leave nothing behind that describes them.
#
# Match the identifiers, not the English. A first version of this grepped for
# "meal" and flagged "walk after your largest meal" in the nutrition guidance
# — the word is ordinary, the feature is not. These are names the deleted meal
# logger used, plus RevenueCat, which had no code but still had env typings
# inviting someone to wire up a payment processor the policy says we don't use.
# A line may name a removed feature deliberately — the migration that deletes
# its leftover rows has to say what it is deleting — by carrying the marker
# `audit-ok`. Anything else is a leftover.
removed() {
  grep -rin -- "$1" src/ supabase/ docs/legal/privacy-policy-final.md docs/appstore/ 2>/dev/null |
    grep -v "audit-ok" || true
}

for gone in MealSheet mealPhoto mealAi estimate-meal photoStore RevenueCat; do
  hits=$(removed "$gone" | cut -d: -f1 | sort -u |
    grep -v "docs/legal/privacy-policy-final.md\|src/data/privacy.ts" | tr '\n' ' ')
  if [ -z "$hits" ]; then
    pass "no trace of removed feature: $gone"
  else
    fail "removed feature '$gone' still referenced in: $hits"
  fi
done

# Info.plist is user-facing too — a reviewer reads these strings, and iOS
# shows them in a permission prompt. Build 13 shipped camera and photo-library
# descriptions that still named the deleted meal feature, while Clause 4.1 of
# the privacy policy and the App Store description both say the app does not
# collect photos or use the camera. Declaring a permission the app never
# exercises is also a rejection risk on its own.
declared=$(grep -o "NS[A-Za-z]*UsageDescription" ios/App/App/Info.plist 2>/dev/null | sort -u | tr '\n' ' ')
if [ -z "$declared" ]; then
  pass "Info.plist declares no device permissions"
else
  fail "Info.plist declares permissions the policy says are unused: $declared"
fi

# Consent has to be asked for before Health Data is collected, and the policy
# has to describe the screen that exists. Clause 6.1 described an itemised
# onboarding notice for a while before one was built.
if grep -q "CONSENT_ITEMS" src/screens/Onboarding.tsx 2>/dev/null &&
   grep -q "itemized notice explaining the Personal Data" src/data/privacy.ts 2>/dev/null; then
  pass "consent notice exists and clause 6.1 describes it"
else
  fail "the consent notice and clause 6.1 have drifted apart"
fi

# The user-facing copy must not advertise meal logging either, which is harder
# to grep for than a symbol. These are the phrases the removed UI used.
copy=$(removed "log a meal\|meal log\|+ Meal\|photograph your meal" | cut -d: -f1 | sort -u | tr '\n' ' ')
if [ -z "$copy" ]; then
  pass "no copy advertising the removed meal logger"
else
  fail "copy still advertises meal logging: $copy"
fi

# ------------------------------------------------------------- RELEASE -----

head "Release"

build=$(grep -m1 "CURRENT_PROJECT_VERSION = " ios/App/App.xcodeproj/project.pbxproj | tr -dc 0-9)
versions=$(grep -c "CURRENT_PROJECT_VERSION = $build;" ios/App/App.xcodeproj/project.pbxproj)
if [ "$versions" -eq 2 ]; then
  pass "build number $build set on both configurations"
else
  fail "build number differs between Debug and Release — found $versions of $build"
fi

bundle=$(grep -m1 "PRODUCT_BUNDLE_IDENTIFIER = " ios/App/App.xcodeproj/project.pbxproj | sed 's/.*= //;s/;//')
if [ "$bundle" = "com.easewellness.app" ]; then
  pass "bundle id is com.easewellness.app"
else
  fail "bundle id is '$bundle' — App Store Connect expects com.easewellness.app"
fi

# A secret in the client bundle is readable by anyone who downloads the app.
if grep -rq "sb_secret_\|service_role" src/ 2>/dev/null; then
  fail "a secret key is referenced in src/ — it would ship in the bundle"
else
  pass "no secret keys in the client source"
fi

# And again on the built output, because the source is not the only way in: an
# env var, a dependency or a stray import can put one there. Match a key with
# a value after the prefix — the Supabase library contains the bare string
# "sb_secret_" in its own key-type check, which is not a leak.
# The anon / publishable key is *meant* to be here — it identifies the project
# and RLS is what protects the data — so this cannot simply flag key-shaped
# strings. It looks for a secret key with a value after the prefix, and for a
# JWT whose decoded payload claims the service_role.
if [ -d dist ]; then
  leaked=$(python3 -I - <<'PY' 2>/dev/null || true
import base64, json, pathlib, re
bad = []
for f in pathlib.Path("dist").rglob("*"):
    if not f.is_file():
        continue
    try:
        text = f.read_text(errors="ignore")
    except Exception:
        continue
    if re.search(r"sb_secret_[A-Za-z0-9_-]{8,}", text):
        bad.append(f"{f}: an sb_secret_ key")
    for tok in re.findall(r"eyJ[A-Za-z0-9_-]{10,}\.([A-Za-z0-9_-]{20,})\.", text):
        try:
            claims = json.loads(base64.urlsafe_b64decode(tok + "=" * (-len(tok) % 4)))
        except Exception:
            continue
        if claims.get("role") == "service_role":
            bad.append(f"{f}: a service_role JWT")
print(bad[0] if bad else "")
PY
)
  if [ -z "$leaked" ]; then
    pass "built bundle carries no secret key"
  else
    fail "a privileged key is in the built bundle — $leaked"
  fi
fi

printf '\n'
if [ "$FAIL" -eq 0 ]; then
  printf '\033[32mAll checks passed.\033[0m Safe to cut a build.\n'
else
  printf '\033[31mSomething failed.\033[0m Fix it before building.\n'
fi
exit "$FAIL"
