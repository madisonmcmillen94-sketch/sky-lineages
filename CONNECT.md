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

## 2. Email list (signup forms)

- The Home page and the bottom of each Learn page have a signup form for the
  free blank body chart page + the 7-day "Sky Lineages 101" email course.
- The form action is currently a placeholder (`action="#"`). Replace it with
  your MailerLite or Buttondown form endpoint (each gives you a form action
  URL when you create a form), and remove the `data-mailer` attribute so the
  "not connected yet" message stops showing.
- Then create the welcome email + the 7-day course in that tool.

## 3. Store checkout (Buy buttons)

- Printables & Store has three products: The Body Chart Guide ($9), the
  Body Chart Printable Pack ($5), and the Complete Bundle ($12, best value).
- Each Buy button is a placeholder that shows "Checkout isn't connected yet".
  Replace each button with your Stripe payment link, Gumroad product link,
  or Muse store link (marked with `TODO: connect checkout` in the HTML).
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
