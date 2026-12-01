# Martin Echavarria — Health Tech Product Portfolio

A portfolio styled as a clinical chart: a live bedside-monitor hero, case studies written as SOAP notes, a "make the call" decision game, and a FHIR R4 Practitioner view.

## Sections

| Section | What it does |
| --- | --- |
| Monitor (hero) | Live EKG on a canvas. The "Your HR" readout rises with scroll speed. Vitals tiles open the matching case study. Includes a draggable staff badge. |
| Triage | "What brings you in today?" Pick a problem to jump to the case study for it. |
| Case files | Five case studies in SOAP format (Subjective / Objective / Assessment / Plan) with outcome metrics. |
| Judgment calls | Five real build / buy / don't-build / rebuild decisions. The reader guesses first, then the answer is revealed. |
| AI lab | A replay of the Claude Code release-notes routine and the agent skills built for the team. |
| History | Strip-chart career timeline, education, the "medications" (toolkit), and the "allergies" (each backed by evidence). |
| Discharge | Contact details plus a Human / FHIR R4 toggle. |

Press ⌘K (or tap **Orders**) to open a command palette for navigating the whole site.

## Content rules

All copy lives in `lib/content.ts`. It comes only from Martin's resumes (2024–2026) and his interview-prep notes. **Do not add invented metrics.** Client-confidential details (budgets, internal docs) are intentionally left out.

## Develop

```bash
npm install
npm run dev
```

Stack: Next.js 16, React 19, Tailwind CSS 4, Framer Motion. Deploys to Vercel as a static page.
