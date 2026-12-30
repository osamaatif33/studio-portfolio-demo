# Studio portfolio demo — Karim Ezz (preview)

A working preview of a portfolio site built for a graphic designer, modelled on the structure of a
reference portfolio: hero with portrait and numbers, client strip, numbered capabilities, a nine-item
case-study grid, about, testimonial, contact, and a full case page for every project.

Everything visible (name aside) is **placeholder content**: copy, contact details, client names, project
stories and all artwork are stand-ins for review.

## Stack

- Next.js (App Router) with `output: "export"` — the whole site is static HTML/CSS/JS.
- Plain CSS design system in `app/globals.css` (no UI framework), Poppins self-hosted via `next/font/local`.
- Content lives in `lib/site.js` (brand, hero, services, about, contact) and `lib/projects.js`
  (nine case studies with category, year, overview, deliverables and gallery).
- Client components: mobile nav, scroll reveal, category filter, appreciate button.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000/studio-portfolio-demo
npm run build      # static export into ./out
```

## Deploy

The site is published from the `gh-pages` branch of this repository on GitHub Pages.
`basePath` in `next.config.mjs` must match the repository name (`/studio-portfolio-demo`).

## Content and the dashboard

Everything visible on the site is data, not code:

- `content/site.json` — name, wordmark, contact details, portrait and logo paths, hero numbers, service anchors, social links.
- `content/copy.json` — every interface string in English and Arabic (`en` / `ar`).
- `content/projects.json` — the branding and company-profile case studies, the poster campaigns, the real-estate posters and the vertical reels, with their galleries.
- `content/sections.json` — the five work sections and the logo boards.

`lib/site.js`, `lib/projects.js`, `lib/posters.js`, `lib/realestate.js`, `lib/sections.js` and
`lib/translations.js` only read those files, so the components are unchanged.

The dashboard lives at `/admin/` (`app/admin/page.js`). It reads the same JSON, edits it in the
browser, uploads and resizes images, and publishes by committing the changed files to `main`
through the GitHub API. Sign-in is a classic GitHub token with `repo` scope, stored in the
browser's local storage on that device only.

`.github/workflows/publish.yml` builds the export on every push to `main` and copies it to the
`gh-pages` branch, which is what GitHub Pages serves. The build stamps `GITHUB_SHA` into a
`build-sha` meta tag so the dashboard can confirm that a publish reached the live site.

## What to replace before this is final

- Name, role line, studio location, email, phone/WhatsApp, social profile links.
- Logo / wordmark (currently a text lockup).
- Hero portrait (the current one is the client-supplied photo, cropped only).
- Six service descriptions, about copy, testimonial.
- Nine real projects: title, category, year, short description, project data, 3–4 photos each.
- Client logo strip (currently text placeholders).
- Real view/appreciation counts, or remove those counters entirely.
