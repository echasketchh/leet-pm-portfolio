// Every fact on this site comes from Martin's resumes (2024–2026), his notes,
// or things he told us directly. Do not add invented metrics or details.
// Never name a company that was a client through FortyAU; say what kind of company or product it is.

export const PROFILE = {
  name: "Martin Echavarria",
  title: "Product leader, health tech",
  location: "Denver, CO",
  email: "mechavarria1@gmail.com",
  linkedin: "https://www.linkedin.com/in/mechavarria1/",
  cal: "https://cal.com/mechavarria",
  current: "Senior Manager, Product Management at FortyAU",
};

// "I was going to be a doctor." + one of these, typed and erased in turn.
export const HEADLINES = [
  "Now I build software for them.",
  "Now I build care for millions of patients.",
  "Now I turn clinical workflows into products.",
  "Now I put decision support inside the EHR.",
  "Now I help clinicians beat burnout.",
  "Now I help care teams answer patients faster.",
];

// Hero intro, written as a patient chart. $15M+ is the sum of the revenue, retained-revenue,
// and savings results on Martin's resume; he confirmed the figure.
export const CHART = [
  { label: "Symptoms", text: "Churn. Low adoption. Stalled activation." },
  { label: "Treatment", text: "I find the root cause, design the fix, and help build it." },
  { label: "Outcome", text: "Products clinicians use, customers who stay, and $15M+ in revenue and savings." },
];

export type PathStep = {
  years?: string;
  title: string;
  where: string;
  body: string;
  wins?: string[];
};

export const PATH: PathStep[] = [
  {
    title: "Pre-med",
    where: "University of Pittsburgh",
    body: "My grandfather, Dr. Hugo Campo, was a gynecologist in Cali, Colombia. I started at Pitt on the pre-med track to follow him.",
  },
  {
    years: "2016–2019",
    title: "Process engineering",
    where: "B.S. Chemical Engineering, Pitt · BASF",
    body: "I switched to chemical engineering and learned to find the bottleneck in a system.",
    wins: ["$500K saved from production bottlenecks", "2 product launches, +10% market share"],
  },
  {
    years: "2019–2022",
    title: "Consulting into product",
    where: "Accenture · Propeller · MBA, University of Colorado",
    body: "I moved from process to product, shipping platforms for Hewlett Packard Enterprise, Ball, and GAP.",
    wins: ["0→1 case management tool for 3,000+ employees", "2,900+ hours/yr saved on a $45M budget process"],
  },
  {
    years: "2022–2024",
    title: "Fintech product",
    where: "The Savings Group",
    body: "I owned the roadmap for an auto lending marketplace: conversion, data quality, and unit economics.",
    wins: ["+4% conversion, +$6M revenue", "$1.4M/yr saved through platform performance"],
  },
  {
    years: "2024–now",
    title: "Health tech",
    where: "FortyAU · Arena Labs",
    body: "Back to medicine, at scale. The products I work on serve millions of patients.",
  },
];

export type Metric = {
  label: string;
  before: number;
  after: number;
  min: number;
  max: number;
  format: (v: number) => string;
};

export type CaseStudy = {
  id: string;
  slug: string; // page URL: /work/<slug>. Changing one breaks shared links.
  seo: { title: string; description: string }; // search result and share card
  title: string;
  problem: string;
  org: string; // where Martin worked, not the client
  role: string;
  team?: string;
  result: { value: string; label: string };
  support: { value: string; label: string }[];
  metrics?: Metric[]; // before/after toggle
  share?: { from: number; to: number }; // share-of-revenue bar
  research: string;
  diagnosis: string;
  shipped: string[];
};

const pct = (v: number) => `${Math.round(v)}%`;

export const CASES: CaseStudy[] = [
  {
    id: "retention",
    slug: "retaining-oncology-customer",
    seo: {
      title: "Retaining a $5.5M Customer for an Oncology Platform",
      description:
        "An oncology care management platform's largest customer was weighing a competitor. Fixing secure messaging for its nurses kept $5.5M in annual revenue.",
    },
    title: "Kept an oncology platform's largest customer from leaving",
    problem: "Cancer care teams use this platform to message, triage, and monitor patients between visits. Its largest customer was evaluating a competitor.",
    org: "FortyAU",
    role: "Senior PM",
    result: { value: "$5.5M", label: "ARR retained" },
    support: [
      { value: "40–50%", label: "of annual revenue" },
      { value: "4+", label: "nurse workflow fixes" },
    ],
    share: { from: 40, to: 50 },
    research:
      "Worked alongside frontline nurses and nurse managers. Secure messaging drove the most revenue and caused the most frustration.",
    diagnosis: "Nurses' frustration with secure messaging was putting the account at risk, so the fixes went there.",
    shipped: [
      "Batch attachments for bulk patient messaging",
      "Provider reassignment",
      "Message previews for faster triage",
      "Messaging performance improvements",
    ],
  },
  {
    id: "telehealth",
    slug: "text-first-primary-care-platform",
    seo: {
      title: "Launching a 0→1 Text-First Primary Care Platform",
      description:
        "How a team of about 10 replaced disconnected tools with one secure virtual care platform in 12 months, serving 220K+ patients with ~30% faster responses.",
    },
    title: "Launched a 0→1 text-first primary care platform",
    problem: "An employer-sponsored primary care company was treating patients over text, using third-party tools that didn't connect.",
    org: "FortyAU",
    role: "Senior PM",
    team: "team of ~10",
    result: { value: "220K+", label: "patients served" },
    support: [
      { value: "12 mo", label: "zero to launch" },
      { value: "~30%", label: "faster responses" },
    ],
    metrics: [
      {
        label: "Care-team response time (relative)",
        before: 100,
        after: 70,
        min: 0,
        max: 100,
        format: (v) => (v >= 99.5 ? "baseline" : `−${Math.round(100 - v)}%`),
      },
    ],
    research:
      "Mapped the care workflow with the clinicians who run it: pre-intake, care, close, charting, archive, follow-up.",
    diagnosis: "The team needed one secure place to communicate and coordinate, built around that workflow.",
    shipped: [
      "Product strategy, roadmap, and 0→1 delivery",
      "Secure messaging and care coordination",
      "Requirements translated from physician and nurse workflows",
    ],
  },
  {
    id: "adoption",
    slug: "smart-on-fhir-sso-provider-adoption",
    seo: {
      title: "Doubling Provider Adoption with SMART on FHIR SSO",
      description:
        "Oncology providers had to leave the EHR and log in again to use a clinical decision support tool. A SMART on FHIR launch from the EHR doubled adoption.",
    },
    title: "Doubled provider adoption by removing a second login",
    problem: "Oncology providers weren't using a clinical decision support tool built to show genomic test results and targeted therapy options at the point of care.",
    org: "FortyAU",
    role: "Senior PM",
    result: { value: "2×", label: "provider adoption" },
    support: [
      { value: "SMART on FHIR", label: "launch from the EHR" },
      { value: "2", label: "engineering teams aligned" },
    ],
    metrics: [
      {
        label: "Provider adoption (relative)",
        before: 1,
        after: 2,
        min: 0,
        max: 2,
        format: (v) => `${v.toFixed(1)}×`,
      },
    ],
    research: "Provider feedback pointed to one barrier: leaving the EHR to log in to another tool.",
    diagnosis: "An access problem, not a value problem.",
    shipped: [
      "SMART on FHIR launch from the EHR, with single sign-on",
      "Joint delivery with the EHR vendor's engineering team",
    ],
  },
  {
    id: "activation",
    slug: "clinician-app-activation",
    seo: {
      title: "Raising Clinician App Activation from 40% to 70%",
      description:
        "How clinician interviews and drop-off analysis reshaped onboarding for a clinician coaching app, raising activation from 40% to 70% and NPS from −30 to +40.",
    },
    title: "Raised activation from 40% to 70% before product-market fit",
    problem: "Clinicians signed up for a coaching app that helps them manage stress and burnout, then dropped off during onboarding.",
    org: "Arena Labs",
    role: "Head of Product (Fractional)",
    result: { value: "70%", label: "activation, from 40%" },
    support: [{ value: "+40", label: "NPS, from −30" }],
    metrics: [
      { label: "Activation", before: 40, after: 70, min: 0, max: 100, format: pct },
      {
        label: "NPS",
        before: -30,
        after: 40,
        min: -100,
        max: 100,
        format: (v) => (Math.round(v) > 0 ? `+${Math.round(v)}` : `${Math.round(v)}`.replace("-", "−")),
      },
    ],
    research: "Clinician interviews plus Sentry drop-off analysis showed where and why people left.",
    diagnosis: "Onboarding asked for too much before giving value, and no metric defined success.",
    shipped: [
      "Onboarding that surfaces value first and cuts steps",
      "The first metrics framework: activation and engagement",
      "Outreach driven by the new metrics",
    ],
  },
];

export const DIDNT_BUILD = [
  {
    title: "Messaging templates",
    where: "FortyAU client",
    how: "Ran a third-party pilot and measured the efficiency gain against the cost.",
    result: "$5M+ in engineering and maintenance avoided",
  },
  {
    title: "A direct-to-consumer offer",
    where: "Arena Labs",
    how: "Ran a demand and pricing survey. Willingness to pay fell below profitability.",
    result: "3–6 month build avoided",
  },
];

// Claude Code skills, mapped to the delivery lifecycle. Described generically:
// the repo is private and client-specific.
/** Example runs of the skills. Steps describe what each skill really does; client names, ticket keys,
 *  and repo details are left out on purpose. */
export const SDLC = [
  {
    stage: "Discover",
    command: "/support-investigation <clinic ticket>",
    steps: [
      "Read the report: screen, user role, when it started",
      "Searched Jira for an existing ticket",
      "Traced the code path from the screen to the line",
      "Matched the first bad release to the first report",
    ],
    result: "Findings note, verified facts marked apart from inference",
  },
  {
    stage: "Define",
    command: "/prd-writing <roadmap item>",
    steps: [
      "Read the current Project Hub templates",
      "Proposed tabs: Hub, Current State, Requirements, Launch Plan",
      "Kept open issues and links in one place each",
      "Flagged every unverified fact",
    ],
    result: "One spec page, ready for review",
  },
  {
    stage: "Build",
    command: "/local-run <branch>",
    steps: [
      "Created a worktree, main checkout untouched",
      "Started the app against the dev database",
      "Turned on the feature flag, signed in as a demo user",
      "Captured screenshots at 2x",
    ],
    result: "Real screens for design and QA review",
  },
  {
    stage: "Release",
    command: "/release-notes <release date>",
    steps: [
      "Pulled the Jira fix version",
      "Read git history since the last production tag",
      "Kept only changes clinics will notice",
      "Grouped into enhancements, bug fixes, deprecations",
    ],
    result: "Clinic-facing release highlights",
    stat: "3–5 hrs → 5 min, weekly",
  },
  {
    stage: "Maintain",
    command: "/removal-scoping <feature>",
    steps: [
      "Traced every read and write of the feature",
      "Checked outside consumers: APIs, data warehouse, other services",
      "Wrote the usage queries for traffic and data",
      "Proposed the ticket split, created nothing yet",
    ],
    result: "Removal plan with evidence for each claim",
  },
];

export const EDUCATION = [
  { school: "University of Colorado", detail: "MBA, Business Administration & Entrepreneurship" },
  { school: "University of Pittsburgh", detail: "B.S., Chemical Engineering" },
  { school: "Reforge", detail: "Mastering Product Management" },
  { school: "Scrum Alliance", detail: "Certified Scrum Product Owner" },
];
