# Password reset page

Supabase sends reset emails to the project's **Site URL**. While that was left
at the default, the link landed on `http://localhost:3000` — a page that exists
only on a developer's machine — so on a phone it dead-ends with
`ERR_CONNECTION_REFUSED` and **the account cannot be recovered**.

Fixing it needs two things: somewhere for the link to land, and Supabase
pointed at it.

---

## Where to host it

easewellness.org runs on **Hostinger Website Builder** (`x-powered-by:
HostingerWebsiteBuilder`). That matters: Builder sites have no `public_html`
and no File Manager, so a `.html` file cannot simply be uploaded. Two routes.

### Route A — the Builder's embed element (try first)

1. Builder → **Pages** → add a blank page, slug `reset`
2. Drag an **Embed code** / **Custom code** element onto it
3. Paste all of [`reset-embed.html`](reset-embed.html)
4. Replace `SUPABASE_URL` and `SUPABASE_ANON_KEY` on the two marked lines
5. Publish, then open `https://easewellness.org/reset` directly

**If the page says the embed is sandboxed, stop and use Route B.** Some builders
render embedded code inside an iframe, and a script in an iframe reads the
iframe's address, not the page's — so it can never see the recovery token. The
embed checks for this and says so rather than showing a form that silently
cannot work.

### Route B — host it anywhere that serves a plain file

Use [`reset.html`](reset.html) as-is on any static host, then point a subdomain
at it — `reset.easewellness.org`. All of these are free and take a few minutes:

- **Cloudflare Pages** — drag the file in, add the subdomain as a custom domain
- **GitHub Pages** — commit it to a repo, enable Pages
- **Netlify** — drag-and-drop deploy

Route B is also the more robust answer long-term: it is a real page on a real
path, with no builder in the way.

---

## Then point Supabase at it

**Authentication → URL Configuration**

```
Site URL        https://easewellness.org
Redirect URLs   https://easewellness.org/reset      (Route A)
                https://reset.easewellness.org      (Route B)
```

**And set it in the app** — it is inlined at build time, so this needs a rebuild:

```
VITE_AUTH_REDIRECT_URL=https://easewellness.org/reset
```

The same Site URL misconfiguration also breaks **email confirmation for new
sign-ups**, not just password resets. Fixing it fixes both.

---

## About the anon key in the page

`SUPABASE_ANON_KEY` is publishable. It already ships inside every copy of the
app, and row-level security is what protects the data — not the secrecy of that
key.

**Never put the `service_role` key in a web page.** It bypasses row-level
security entirely and would hand anyone who viewed source full read and write
access to every user's health records.

---

## How to check it works

1. In Ease, tap **Forgot your password?** and submit your email
2. Open the link on a phone, not just a desktop
3. The page should show a password field, not an error
4. Set a new password, return to Ease, sign in with it
5. Open the same link a second time — it should say the link has been used

Step 5 matters: recovery links are single-use, and a page that silently accepts
a spent link looks like it worked while changing nothing.
