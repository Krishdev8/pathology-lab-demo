# Pathology lab website (demo and client template)

A fast, three-language (English, हिंदी, मराठी) website for small pathology labs, sonography and X-ray centres.
One codebase: change `lab.config.ts` and the files in `data/` and you have a new lab's site.

- **Stack:** Next.js (App Router, static export), TypeScript, Tailwind CSS. No database, login or backend.
- **Extra libraries:** `zod` (checks the data files at build time, so a typo in a price or a missing translation stops the build instead of reaching patients) and `@fontsource/mukta` (the Mukta font, self-hosted, so pages don't wait on Google Fonts).
- **Output:** plain HTML, CSS and JS in `out/`. Every rate is in the HTML itself, not loaded later.

## Pages

| URL | What it is |
| --- | --- |
| `/en/`, `/hi/`, `/mr/` | Home: name, area, open or closed now (Asia/Kolkata), test search, popular tests, packages, home collection, steps, timings, address |
| `/{lang}/rates/` | All test rates: search in any language, group filter, select tests and send the list on WhatsApp, share one test, print an A4 rate list |
| `/{lang}/packages/` | Health packages with included tests and price |
| `/{lang}/home-collection/` | Booking form that only opens WhatsApp with the message filled in. Nothing is stored or sent anywhere else |
| `/{lang}/about/` | Contact, timings, registration number, pathologist and photo slots |
| `/demo/{slug}/{lang}/...` | Personalised demo for one lab (see below) |

`/` sends the visitor to the language they used last time (saved in their browser), or English.

## Design direction

- **Colours:** report-letterhead blue `#1d4e89` (dark `#13355e`) for the name, headings and prices, white ground, pale blue `#eef3f9` bands, WhatsApp-style green `#0f7b45` only for WhatsApp and "Open now", red `#b42318` for "Closed". Blue on white is what patients already see on printed lab reports, so it reads as "lab" without the usual hospital teal or purple gradients. All text passes WCAG AA.
- **The one memorable thing:** sample-tube cap colours. The hero is an original drawing of a tube rack, and every test on the rates page carries the colour dot of the tube it goes in (purple EDTA, grey fluoride, yellow serum, blue citrate, urine and stool cups). It's the most recognisable object in a lab and it also tells patients what kind of sample is taken.
- **Type:** Mukta (Ek Type) for everything. It was designed for Latin and Devanagari together, so Marathi and Hindi sit at the same weight and height as English. Body 17px, line height 1.55 (1.7 for Devanagari), prices in tabular figures, titles 34–52px.
- **Layout:** mobile first at 360px. 44px or larger tap targets, a fixed bottom bar on phones (Call, WhatsApp, Rates), rate rows styled like a printed rate card (name, dotted leader, price).
- **No** stock doctor photos, fake reviews, patient counts, NABL or ISO badges, or "was ₹5000" prices. Package cards show "₹X if booked one by one", which is the real sum of the listed rates.

## Config and data

| File | What to change |
| --- | --- |
| `lab.config.ts` | `mode` (`demo` or `live`), name, area, tagline, phone, WhatsApp, address, map link, timings, holidays, colours, logo, services offered, registration number, pathologist, accreditation, rates date, site URL |
| `data/tests.json` | Each test: `id`, `group`, `short`, `name` (en, hi, mr), `keywords` (extra search words in any language), `price`, `sample` (`edta`, `fluoride`, `serum`, `citrate`, `urine`, `stool`, `none`), `fasting` (hours, 0 for none), `report` (`30-min`, `1-hour`, `same-day`, `next-day`, `2-days`), `popular` |
| `data/packages.json` | Each package: `id`, `name`, `suits` (en, hi, mr), `tests` (test ids), `price` |
| `data/demo-labs.json` | Personalised demo links: `slug`, `name`, `area` only |
| `lib/i18n.ts` | All interface text in three languages |

Run `npm run validate` to check the data files. `npm run build` runs it first and stops on any error.

## How to add a demo lab

1. Add a line to `data/demo-labs.json`, for example `{ "slug": "shree-path-lab-kondhwa", "name": "Shree Path Lab", "area": "Kondhwa, Pune" }`.
2. Push to `main`. GitHub Actions rebuilds and deploys.
3. Send `https://<your-site>/demo/shree-path-lab-kondhwa/mr/` (or `/en/`, `/hi/`).

Demo pages show the lab's name in the header and hero, sample rates everywhere else, a fixed "Sample website, rates are examples" label, and `noindex`. They are not linked from anywhere. Every Call and WhatsApp button goes to `NEXT_PUBLIC_DEMO_PHONE`, never to the lab. Use only a lab's name and area here: no logos, photos, registration numbers, doctor names or reviews.

## How to create a real client site

1. Copy the repo (or make a branch per client).
2. In `lab.config.ts` set `mode: "live"`, then the lab's real name, area, phone, WhatsApp, address, map link, timings, holidays, colours and logo (put the file in `public/`).
3. Fill `registrationNumber`, `pathologist` and `accreditation` only from the lab's own documents. Empty values stay hidden.
4. Replace `data/tests.json` and `data/packages.json` with the lab's own rates and set `ratesUpdated`.
5. Empty `data/demo-labs.json` (`[]`).
6. Set `NEXT_PUBLIC_SITE_URL` to the lab's domain and build. Live mode adds the sitemap, robots rules, canonical and hreflang links and `MedicalBusiness` / `DiagnosticLab` structured data, and removes the sample label and `noindex`.

## How to update rates

Edit the `price` values in `data/tests.json` (and package prices in `data/packages.json`), change `ratesUpdated` in `lab.config.ts`, then rebuild and upload `out/`.

## Run locally

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_DEMO_PHONE
npm run dev                  # http://localhost:3000/en/
npm run build                # static site in out/
npx serve out                # check the built site
```

## Deploy

### GitHub Pages (the demo)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. In the repo settings:

1. **Pages:** Source = GitHub Actions.
2. **Secrets and variables > Actions > Variables:** add `DEMO_PHONE` with your number, country code first (e.g. `919876543210`).

GitHub Pages on a free account only serves public repositories.

### Hostinger VPS with Nginx and SSL

```bash
# on your computer
NEXT_PUBLIC_SITE_URL=https://www.lab-domain.in npm run build
rsync -avz --delete out/ user@your-vps:/var/www/lab-domain/
```

`/etc/nginx/sites-available/lab-domain`:

```nginx
server {
  listen 80;
  server_name lab-domain.in www.lab-domain.in;
  root /var/www/lab-domain;
  index index.html;

  location = / { try_files /index.html =404; }
  location / { try_files $uri $uri/ $uri/index.html =404; }
  error_page 404 /404.html;

  location /_next/static/ { expires 1y; add_header Cache-Control "public, immutable"; }
  location ~* \.(woff2|png|svg|ico)$ { expires 30d; }

  gzip on;
  gzip_types text/css application/javascript application/json image/svg+xml;
}
```

```bash
sudo ln -s /etc/nginx/sites-available/lab-domain /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d lab-domain.in -d www.lab-domain.in   # free Let's Encrypt SSL, renews itself
```

## Translations to have checked

These were written to be simple and natural, but a native speaker should confirm them before a real client goes live:

- Marathi "शौच तपासणी" for stool routine, and "ओटीपोटाची सोनोग्राफी" for pelvis sonography.
- Hindi "पूरा ब्लड काउंट" for CBC (most patients just say "सीबीसी").
- Marathi "घरून नमुना संकलन" for home sample collection (some labs say "होम कलेक्शन").
- Marathi and Hindi sample tube names: "जांभळे / बैंगनी", "राखाडी / ग्रे", "पिवळे / पीला", "निळे / नीला" झाकण / ढक्कन.
- The PCPNDT notice wording in Hindi and Marathi. Labs usually display a fixed official wording; use the lab's own board text.
- Time slot wording such as "11 ते दुपारी 1" and "11 से दोपहर 1".

## Honesty rules built in

- No reviews, patient counts, awards or accreditation badges unless the lab provides them.
- The site doesn't say any law is in force, that a website is compulsory, or that it is government approved.
- No medical advice: the footer says to ask a doctor which tests are needed.
