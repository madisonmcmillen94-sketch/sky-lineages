# Sky Lineages — before launch checklist

**✅ LIVE Dec 3, 2026 — free, no funds spent.** Deployed to GitHub Pages (repo `madisonmcmillen94-sketch/sky-lineages`, branch `master`, `.nojekyll` included). Live at **https://thedealnest.site/sky-lineages/** — GitHub Pages is using the custom domain `thedealnest.site` already set on her account (the plain `madisonmcmillen94-sketch.github.io/sky-lineages/` URL redirects to it). Canonicals/sitemap/robots point at the github.io URL; they still work, but can be switched to thedealnest.site later if she wants. All internal links were converted to relative paths so the site works under the `/sky-lineages/` subpath; the Decan Wheel / Sky Diary script is byte-identical to her original file.

## 1. Domain + hosting — DONE (see above)

**Firebase Hosting**
- Create a Firebase project, run `firebase init hosting`, set the public
  directory to this folder, then `firebase deploy`.
- Add your domain under Hosting > Custom domain and follow the DNS steps.

**GitHub Pages (simpler)**
- Push this folder to a GitHub repo, enable Pages (Settings > Pages),
  choose the branch/folder. A custom domain is set in the same screen.
- GitHub Pages serves the pretty URLs (`/learn/babylonian/`) as-is.

## 2. Email list (signup forms) — DONE Dec 3, 2026

- **MailerLite chosen** (free plan: 250 subscribers, 2,500 emails/month, 3 automations — the 7-day course runs free). Account: **Sky Lineages**, madisonmcmillen94@gmail.com. Industry: Health & Wellness.
- Form **"Sky Lineages Starter Kit"** (embedded, ID 205881799671285206), subscriber group of the same name, 0 subscribers at creation. Fields: Email (required), First name (optional). Double opt-in is ON — new signups must click the confirmation email before they receive anything.
- All 4 site signup forms (Home + 3 Learn pages) now post to the MailerLite endpoint `https://assets.mailerlite.com/jsonp/2845174/forms/205881799671285206/subscribe` (fields `fields[email]` / `fields[name]`, hidden `ml-submit=1` + `anticsrf=true`) via a hidden iframe, so visitors stay on the page and see a "check your inbox to confirm" note. `data-mailer` removed; the "not connected yet" message is gone.
- Still to do in MailerLite: create the welcome email + the 7-day "Sky Lineages 101" course as ONE automation triggered when a subscriber joins the "Sky Lineages Starter Kit" group. Full draft ready at `~/workspace/sky-lineages-101-course-draft.md` (welcome + Days 1–7, each ~150 words + a 2-minute nightly practice, links to the live site). Freebie for the welcome email: a single body-outline page from the Body Chart printable pack — not the whole 10-page pack, so the $5 Printable Pack keeps its value.

## 3. Store checkout (Buy buttons) — DONE Dec 4, 2026

- Printables & Store has three products: The Body Chart Guide ($9), the
  Body Chart Printable Pack ($5), and the Complete Bundle ($12, best value).
- Each Buy button is now a plain Gumroad checkout link (`?wanted=true`, straight to the payment form):
  Guide https://9039124990590.gumroad.com/l/body-chart-guide, Pack https://9039124990590.gumroad.com/l/body-chart-guide-printable-pack, Bundle https://9039124990590.gumroad.com/l/body-chart-guide-complete-bundle. All three Gumroad products created Dec 4, 2026, published and verified live with their PDFs attached.
- The product files themselves (the Guide PDF/EPUB and the Printable Pack)
  live in the LunaAura app repo under `public/shop/`.

## 4. Contact form

- The Contact page form is a placeholder. Connect it to a Formspree
  endpoint (formspree.io) or replace it with a plain email address.

## 5. Replace the placeholder domain

- Every page has `<link rel="canonical" href="https://skylineages.example.com/...">`
  and the sitemap/robots.txt use the same placeholder. Search-and-replace
  `skylineages.example.com` with the real domain before launch.

## 6. Other small things

- Add a favicon (`/favicon.ico` or an SVG) — referenced nowhere yet.
- Optional: add an Open Graph image (`og:image`) for prettier link previews.
- Optional: if you want search analytics, add Google Search Console and
  submit the sitemap after the domain is live.
- The Decan Wheel and Sky Diary are fully self-contained (no external
  services); diary entries stay in each visitor's own browser.
