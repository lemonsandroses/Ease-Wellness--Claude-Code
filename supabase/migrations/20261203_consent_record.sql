-- Store the consent record alongside the profile.
--
-- DPDP section 6 requires consent to be specific and informed, and the
-- Digital Personal Data Protection Rules expect a Data Fiduciary to be able
-- to show what a person agreed to. The onboarding notice records two things:
-- which version of the notice was shown, and when it was accepted.
--
-- Today that record lives only on the device, so a reinstall loses it. These
-- columns give it somewhere durable.
--
-- Run this in the Supabase SQL editor BEFORE the app starts writing the
-- columns. The order matters: `profileToRow` in src/lib/remote.ts deliberately
-- does not send them yet, because a write to a column that does not exist
-- fails the whole profile upsert — which would stop every profile change
-- syncing, not just consent.

alter table public.profiles
  add column if not exists consent_version text,
  add column if not exists consent_at timestamptz;

comment on column public.profiles.consent_version is
  'Version of the onboarding privacy notice the user accepted. Matches CONSENT_VERSION in src/data/privacy.ts, which tracks the policy date.';

comment on column public.profiles.consent_at is
  'When the user accepted that notice, by clear affirmative action.';

-- No backfill. Accounts created before the notice existed did not give
-- consent through it, and writing a value for them would fabricate a record
-- of something that never happened. They are correctly left null, which is
-- the signal that fresh consent is needed under Clause 15.1.
