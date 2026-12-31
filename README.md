# Martin Echavarria — Health Tech Product Portfolio

A minimal, story-led portfolio: pre-med to product, and back to medicine.

## Sections

| Section | What it does |
| --- | --- |
| Intro | Typed headline ("I was going to be a doctor. Now I…"), a symptoms / treatment / outcome chart, and a live heart monitor that reacts to scroll speed and to hovering results |
| Path | Pre-med at Pitt → engineering → consulting → fintech → health tech, on a scroll-drawn timeline |
| Selected work | Four case studies with before/after sliders and expandable detail, plus "What I didn't build" |
| AI | Claude Code skills mapped to the delivery lifecycle |
| Contact | Book a call (cal.com), email, LinkedIn |

"View source" (top bar or ⌘K) shows the page as a FHIR R4 Bundle.

Each case study also has its own page at `/work/<slug>`, with its own title, description, and share image.

## Search

`app/robots.ts` and `app/sitemap.ts` generate `/robots.txt` and `/sitemap.xml`. Canonical URLs use Vercel's production domain, so they follow a custom domain after a redeploy (`lib/site.ts`).

## Content rules

All copy lives in `lib/content.ts`. It comes only from Martin's resumes (2024–2026) and his interview-prep notes. **Do not add invented metrics.** Client-confidential details (budgets, internal docs) are intentionally left out, and companies that were clients through FortyAU are described by type, never named.

## Develop

```bash
npm install
npm run dev
```

Stack: Next.js 16, React 19, Tailwind CSS 4, Framer Motion. Deploys to Vercel as static pages.
