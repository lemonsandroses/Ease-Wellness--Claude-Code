import { App } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import { supabase } from "./supabase";

/**
 * Password recovery, handled inside the app.
 *
 * The alternative is a web page: Supabase's email links to a site you host,
 * the person types a new password in a browser, then goes back to the app and
 * signs in. That works, but it is three context switches and it depends on a
 * page staying up forever. Worse, while the project's Site URL was still the
 * default the link went to `http://localhost:3000` and the account simply could
 * not be recovered.
 *
 * So the email now points at a custom scheme — `com.easewellness.app://reset` —
 * which iOS and Android hand straight to Ease. The app takes the one-time token
 * out of the URL, establishes the recovery session, and shows a screen to set a
 * new password. No browser, no second sign-in.
 *
 * Both link shapes are handled, because which one Supabase sends depends on the
 * project's flow setting:
 *   ?code=…                        PKCE     → exchangeCodeForSession
 *   #access_token=…&refresh_token=…  implicit → setSession
 *
 * PKCE needs the verifier stored by the client that asked for the reset, so it
 * only completes on the device that requested it. That is the common case —
 * you tap "forgot password" on your phone and open the email on your phone —
 * and the implicit branch covers the rest.
 */

export const RECOVERY_SCHEME = "com.easewellness.app";
export const RECOVERY_URL = `${RECOVERY_SCHEME}://reset`;

type Outcome = "recovery" | "expired" | "ignored";

/** Pull both the query and the fragment, whichever the link used. */
function params(url: string): URLSearchParams {
  const out = new URLSearchParams();
  const q = url.indexOf("?");
  const h = url.indexOf("#");
  if (q !== -1) {
    const slice = h !== -1 && h > q ? url.slice(q + 1, h) : url.slice(q + 1);
    new URLSearchParams(slice).forEach((v, k) => out.set(k, v));
  }
  if (h !== -1) new URLSearchParams(url.slice(h + 1)).forEach((v, k) => out.set(k, v));
  return out;
}

export async function handleRecoveryUrl(url: string): Promise<Outcome> {
  if (!supabase) return "ignored";
  const p = params(url);

  // An error coming back in the link is the usual sign of an expired or
  // already-used token. Say so rather than failing silently.
  if (p.get("error") || p.get("error_code")) return "expired";

  const code = p.get("code");
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    return error ? "expired" : "recovery";
  }

  const access = p.get("access_token");
  const refresh = p.get("refresh_token");
  if (access && refresh) {
    const { error } = await supabase.auth.setSession({ access_token: access, refresh_token: refresh });
    return error ? "expired" : "recovery";
  }

  // Some other deep link into the app — not ours to act on.
  return "ignored";
}

/**
 * Start listening for the email link. Returns a teardown function.
 *
 * `getLaunchUrl` is checked as well as the live listener: if the app was not
 * already running, iOS launches it with the URL rather than firing appUrlOpen,
 * and only handling the event would miss every cold start — which is most of
 * them, since people are rarely in the app when they open their email.
 */
export function listenForRecovery(onResult: (outcome: Outcome) => void): () => void {
  if (!Capacitor.isNativePlatform()) return () => {};

  let stopped = false;
  const handle = async (url: string | undefined) => {
    if (stopped || !url || !url.startsWith(`${RECOVERY_SCHEME}://`)) return;
    onResult(await handleRecoveryUrl(url));
  };

  void App.getLaunchUrl().then((r) => handle(r?.url));
  const listener = App.addListener("appUrlOpen", (event) => void handle(event.url));

  return () => {
    stopped = true;
    void listener.then((l) => l.remove());
  };
}
