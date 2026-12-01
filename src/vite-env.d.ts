/// <reference types="vite/client" />

// Payment-provider keys are deliberately absent. Ease is free, nothing is
// behind a paywall, and Clause 4.3 of the privacy policy states that no
// payment processor receives any data — so having those keys declared here
// invited someone to wire one up and quietly make that false. They go back
// in the same change that adds the paywall, the policy clause and the App
// Store Connect in-app purchase, not before.
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
