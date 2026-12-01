// Every fact on this site comes from Martin's resumes (2024–2026), his notes,
// or things he told us directly. Do not add invented metrics or details.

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
  title: string;
  problem: string;
  org: string;
  role: string;
  result: { value: string; label: string };
  support: { value: string; label: string }[];
  metrics?: Metric[]; // before/after slider
  share?: { from: number; to: number }; // share-of-revenue bar
  research: string;
  diagnosis: string;
  shipped: string[];
};

const pct = (v: number) => `${Math.round(v)}%`;

export const CASES: CaseStudy[] = [
  {
    id: "retention",
    title: "Kept the largest customer from leaving",
    problem: "An oncology platform's largest customer was evaluating a competitor.",
    org: "Navigating Care · via FortyAU",
    role: "Senior PM",
    result: { value: "$5.5M", label: "ARR retained" },
    support: [
      { value: "40–50%", label: "of annual revenue" },
      { value: "4+", label: "nurse workflow fixes" },
    ],
    share: { from: 40, to: 50 },
    research:
      "Worked alongside frontline nurses and nurse managers. Secure messaging drove the most revenue and caused the most frustration.",
    diagnosis: "The churn risk lived in the nurses' inbox, so the fixes went there.",
    shipped: [
      "Batch attachments for bulk patient messaging",
      "Provider reassignment",
      "Message previews for faster triage",
      "Messaging performance improvements",
    ],
  },
  {
    id: "telehealth",
    title: "Launched a 0→1 text-first primary care platform",
    problem: "A care team was delivering primary care over text across disconnected third-party tools.",
    org: "One to One Health · via FortyAU",
    role: "Senior PM, team of ~10",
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
    title: "Doubled provider adoption with single sign-on",
    problem: "Providers weren't using an oncology clinical decision support tool.",
    org: "ProMPT · Navigating Care · via FortyAU",
    role: "Senior PM",
    result: { value: "2×", label: "provider adoption" },
    support: [
      { value: "SMART on FHIR", label: "SSO into OncoEMR" },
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
      "SMART on FHIR single sign-on from OncoEMR",
      "Delivery across Navigating Care and Flatiron engineering",
    ],
  },
  {
    id: "activation",
    title: "Raised activation from 40% to 70% before product-market fit",
    problem: "Clinicians signed up for a burnout app, then dropped off during onboarding.",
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
export const SDLC = [
  {
    stage: "Discover",
    skill: "Support investigation",
    what: "Turns a clinic-reported issue into verified findings: the code path, recent releases, and existing tickets.",
  },
  {
    stage: "Define",
    skill: "PRD writer",
    what: "Writes the spec in one structure: current state, requirements, launch plan.",
  },
  {
    stage: "Build",
    skill: "Local run",
    what: "Runs a branch locally and captures real screenshots for design and QA review.",
  },
  {
    stage: "Release",
    skill: "Release notes",
    what: "Turns git history, Jira fix versions, and process docs into clinic-facing highlights.",
    stat: "3–5 hrs → 5 min, weekly",
  },
  {
    stage: "Maintain",
    skill: "Deprecation scoping",
    what: "Finds every dependency and usage before a feature is removed, then proposes the tickets.",
  },
];

export const EDUCATION = [
  { school: "University of Colorado", detail: "MBA, Business Administration & Entrepreneurship" },
  { school: "University of Pittsburgh", detail: "B.S., Chemical Engineering" },
  { school: "Reforge", detail: "Mastering Product Management" },
  { school: "Scrum Alliance", detail: "Certified Scrum Product Owner" },
];
