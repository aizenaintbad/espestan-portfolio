# Denmar C. Espestan — Fisheries Portfolio

A fast, dependency-free portfolio for **Denmar C. Espestan**, a licensed fisheries professional and BS Fisheries graduate from Himamaylan City, Negros Occidental. The design uses an editorial "field journal" layout — a warm-paper/sea palette, a fixed left-side rail on desktop, a deep-water hero with a circular seal stamp, and hairline ledger sections that avoid the patterns found in the existing `portfolio/` site.

**Live sites:**
- Vercel: <https://denmar-portfolio.vercel.app/>
- GitHub Pages: <https://aizenaintbad.github.io/espestan-portfolio/>

The site lives in its own folder (`denmar-portfolio/`) and does not touch the existing `portfolio/` project at the repository root.

## Structure

```
denmar-portfolio/
├─ index.html              # Single-page portfolio (new field‑journal layout)
├─ resume.html             # Print‑optimised résumé (Print → Save as PDF)
├─ assets/
│  ├─ css/styles.css       # Site design system (light + dark themes)
│  ├─ css/resume.css       # Résumé preview and A4 print styles
│  ├─ js/main.js           # Theme, mobile nav, scroll reveal, copy‑email
│  └─ img/favicon.svg      # Fish monogram favicon
└─ README.md
```

## What's included

- **Hero**: Full‑bleed deep‑water gradient with circular "Fisheries Professional · Licensed" seal stamp, tide‑table facts row, and a subtle fish‑line artwork. Two‑line title: *Denmar* (normal) and *C. Espestan* (italic, coral accent).
- **About**: Profile summary plus four strengths as a numbered grid with mono labels.
- **Experience**: Internship at Municipal Agriculture Office, Hinoba‑an (July–August 2026) laid out as a field log with date/meta on the left and content on the right.
- **Credentials**: Fisheries Professional Licensure Examination (Passed) styled as a certificate with a double‑border and a rotated "PASSED" stamp; education as a ledger table (CHMSU, Stella Maris Academy).
- **Skills**: Four categories (Communication & service, Organization & reliability, Technical & digital, Thinking & teamwork) as numbered rows with square‑cornered tag chips.
- **References**: Two entries (Dr. Aniceto Olmedo and Meo J. Mallorca) as a contact sheet with avatar, role, org, and clickable phone/email links.
- **Contact**: Dark‑teal panel with giant serif email link (copy‑to‑clipboard), phone, location, and a footer with "Résumé" and "Back to top".

## Features

- **Fixed side rail** (desktop, ≥1200 px) with brand, vertical section navigation, status, contact links and theme toggle. Hidden on mobile; rail collapses into a sticky top bar.
- **Mobile top bar** (≤1199 px) with brand, theme toggle, and a full‑screen overlay menu. Menu opens over page content, locks body scroll, and closes on Escape, nav‑link click, or resize above 1199 px.
- **Responsive sections**: grids adapt from 12‑column desktop to 1‑column mobile. Section headers use ghost‑number (italic Fraunces) and a horizontal kicker.
- **Light/dark theme toggle** saved in `localStorage`. Dark mode uses a deep ocean palette; rail and top‑bar adapt their colors accordingly.
- **Accessibility**: skip link, visible focus states (coral outline), ARIA labels, `aria-live` copy feedback, `prefers-reduced-motion` support (reveal animations disabled, smooth‑scroll turned off).
- **Progressive enhancement**: all content is readable without JavaScript; reveal animations are CSS/JS‑enhanced only.
- **Print‑ready résumé**: A4 `@page` rules, warm‑paper background, coral‑accent section labels, and the résumé’s own CSS (`resume.css`).
- **SEO**: descriptive meta tags and JSON‑LD `Person` schema.

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```powershell
cd denmar-portfolio
python -m http.server 8123
```

Then visit <http://localhost:8123>.

## Publish (free options)

**GitHub Pages**

1. Create a repository, for example `denmar-portfolio`.
2. Upload the contents of this folder to the repository root.
3. Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.
4. The site appears at `https://<username>.github.io/denmar-portfolio/`.

**Netlify / Vercel**

Drag the `denmar-portfolio` folder into the Netlify dashboard, or run `npx vercel --prod` inside the folder. No build command is required.

## Before publishing

- Check the phone and email links on an actual phone.
- Open `resume.html` and confirm the print preview fits the page count you want (Chrome → Print → *Save as PDF*, A4, default margins).
- Optional: add a professional photo to `assets/img/` if you want one in the hero.
- If you deploy under a custom domain, add the canonical URL and Open Graph `og:url` tags in `index.html`.

## Design notes

The new layout is intentionally distinct from the existing `portfolio/` site. Key differences:

- **Navigation**: fixed left‑side rail (desktop) + top‑bar + overlay menu — not a sticky header.
- **Hero**: deep‑water gradient with a rotating‑style seal stamp and tide‑table row, not a split hero‑card.
- **Section headers**: ghost numbers (italic Fraunces) and hairline rules, not numbered pill eyebrows.
- **Section layout**: editorial ledger grids (about strengths as a 4‑row list, experience as field log, credentials as certificate + education table) rather than rounded cards/timelines.
- **Color palette**: warm sand‑tinted paper (`#f6f2e9` light, `#081e23` dark) paired with deep sea teal (`#0b5f63`) and coral accent (`#a4502c`). This is clearly different from the existing cool‑white/indigo scheme.
- **Mobile**: sticky top‑bar + full‑screen overlay menu, not a persistent header with split hero card.