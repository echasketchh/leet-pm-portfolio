# Martin Echavarria — Health Tech Product Portfolio

An editorial, data-forward portfolio. Its signature feature is a **reading-depth control** (30 sec / 3 min / Full) that reshapes the whole page, so a recruiter and a hiring manager each get the version they need. `?read=30s` links straight to the short version.

## Sections

| Section | What it does |
| --- | --- |
| Intro | Positioning, a heartbeat line drawn once, and six outcome tiles that link to the matching case study |
| Selected work | Five case studies: what I heard, observed, concluded, and shipped, each with an outcome chart |
| Decision log | Build, buy, rebuild, and don't-build decisions, with what each was worth |
| AI | The Claude Code release-notes routine and the shared agent skills |
| Experience | Career strip chart, education, and toolkit |
| Principles | Operating principles, each linked to evidence on the page |
| Contact | Copy email, LinkedIn, a 30-second share link, and a FHIR R4 Practitioner view |

Press ⌘K (or tap the search icon) to jump anywhere.

## Content rules

All copy lives in `lib/content.ts`. It comes only from Martin's resumes (2024–2026) and his interview-prep notes. **Do not add invented metrics.** Client-confidential details (budgets, internal docs) are intentionally left out.

## Develop

```bash
npm install
npm run dev
```

Stack: Next.js 16, React 19, Tailwind CSS 4, Framer Motion. Deploys to Vercel as a static page.
