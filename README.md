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

## What to replace before this is final

- Name, role line, studio location, email, phone/WhatsApp, social profile links.
- Logo / wordmark (currently a text lockup).
- Hero portrait (the current one is the client-supplied photo, cropped only).
- Six service descriptions, about copy, testimonial.
- Nine real projects: title, category, year, short description, project data, 3–4 photos each.
- Client logo strip (currently text placeholders).
- Real view/appreciation counts, or remove those counters entirely.
