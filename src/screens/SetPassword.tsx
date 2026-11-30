import { useState } from "react";
import { KeyRound, Lock } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { supabase } from "@/lib/supabase";

/**
 * Set a new password, reached by opening the reset link from an email.
 *
 * By the time this renders the recovery session already exists — the deep link
 * carried a one-time token and lib/deepLink exchanged it. All that is left is
 * to choose the password, which is why there is no email field and no way back
 * to the rest of the app: a recovery session is not a normal sign-in, and
 * letting someone wander off into the app with one would leave an account
 * half-recovered with the old password still live.
 */
export default function SetPassword({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const save = async () => {
    if (password.length < 8) {
      setError("Use at least 8 characters.");
      return;
    }
    if (!supabase) {
      setError("Ease can't reach the server right now. Try again in a moment.");
      return;
    }
    setBusy(true);
    setError("");
    const { error: err } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (err) {
      setError(err.message);
      return;
    }
    onDone();
  };

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-var(--safe-top))] w-full max-w-md flex-col px-5 pb-10 pt-16">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gloss-veil text-gloss">
        <KeyRound className="h-6 w-6" />
      </span>

      <Eyebrow>Password reset</Eyebrow>
      <h1 className="display-xl lit mt-2 text-[40px]">Choose a new one.</h1>
      <p className="mt-3 text-[14px] leading-relaxed text-ash">
        You opened this from the link in your email. Set a password and Ease signs you straight in.
      </p>

      <div className="mt-7">
        <label htmlFor="new-password" className="mb-2 block text-[11.5px] font-semibold uppercase tracking-[0.14em] text-ash">
          New password
        </label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-dusk" />
          <input
            id="new-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void save();
            }}
            placeholder="At least 8 characters"
            className="min-h-[52px] w-full rounded-2xl border border-veil bg-slate pl-11 pr-4 text-[15px] outline-none transition-colors focus:border-gloss focus:shadow-[0_0_0_3px_rgba(255,45,135,0.12)]"
          />
        </div>

        {error ? <p className="mt-3 text-[13px] font-medium text-alarm">{error}</p> : null}

        <Button full onClick={save} disabled={busy} className="mt-6">
          {busy ? "Saving…" : "Save and continue"}
        </Button>
      </div>

      <p className="mt-auto pt-8 text-center text-[11.5px] leading-relaxed text-dusk">
        Reset links can only be used once. If this one has expired, ask for a new one from the sign-in screen.
      </p>
    </div>
  );
}
