// Every fact on this site comes from Martin's own resumes (2024–2026) and
// interview-prep notes. Nothing here is invented — if you edit, keep it that way.

export const PROFILE = {
  name: "Martin Echavarria",
  title: "Product leader, health tech",
  location: "Denver, CO",
  email: "mechavarria1@gmail.com",
  linkedin: "https://www.linkedin.com/in/mechavarria1/",
  current: "Senior Manager, Product Management at FortyAU",
  years: "8+",
};

export type Chart =
  | { kind: "share"; title: string; from: number; to: number; note: string }
  | {
      kind: "bars";
      title: string;
      rows: { label: string; value: number; range?: [number, number]; display: string; accent?: boolean }[];
      note?: string;
    }
  | {
      kind: "slopes";
      series: { label: string; from: number; to: number; min: number; max: number; fromLabel: string; toLabel: string }[];
    };

export type CaseStudy = {
  id: string;
  index: string;
  title: string;
  problem: string; // one-line framing of the problem a hiring team might have
  org: string;
  context: string;
  role: string;
  tags: string[];
  outcomes: { value: string; label: string }[];
  chart: Chart;
  heard: string;
  observed: string;
  concluded: string;
  shipped: string[];
  note?: string;
};

export const CASES: CaseStudy[] = [
  {
    id: "retention",
    index: "01",
    title: "Keeping the largest customer from leaving",
    problem: "The largest customer was considering a competitor.",
    org: "Navigating Care · via FortyAU",
    context: "Oncology patient-engagement platform",
    role: "Senior PM",
    tags: ["Oncology", "Secure messaging", "Enterprise SaaS"],
    outcomes: [
      { value: "$5.5M", label: "ARR retained" },
      { value: "40–50%", label: "of annual revenue" },
      { value: "4+", label: "nurse workflow fixes shipped" },
    ],
    chart: {
      kind: "share",
      title: "Share of annual revenue tied to the account",
      from: 40,
      to: 50,
      note: "Retained against a major competitor",
    },
    heard:
      "The largest customer, 40–50% of annual revenue, was at risk of churning to a major competitor. Their nurses were frustrated with day-to-day patient messaging.",
    observed:
      "I spent time with frontline nurses and nurse managers to see how they worked. The patient portal and secure messaging drove the most revenue and caused the most frustration.",
    concluded:
      "The churn risk came from daily friction in the nurses' inbox, so that is where the fixes had to go.",
    shipped: [
      "Formed a focused tiger squad around the account",
      "Batch attachments for bulk patient messaging",
      "Provider reassignment",
      "Message previews for faster triage",
      "Messaging performance improvements",
    ],
  },
  {
    id: "telehealth",
    index: "02",
    title: "Launching a text-first primary care platform",
    problem: "A care team needed its own platform, built from scratch.",
    org: "One to One Health · via FortyAU",
    context: "Text-first primary care, described as “Slack for healthcare”",
    role: "Senior PM · led a team of ~10",
    tags: ["Telehealth", "Care coordination", "0→1"],
    outcomes: [
      { value: "220K+", label: "patients served" },
      { value: "12 mo", label: "zero to launch" },
      { value: "~30%", label: "faster response times" },
    ],
    chart: {
      kind: "bars",
      title: "Care-team response time, relative",
      rows: [
        { label: "Before", value: 100, display: "baseline" },
        { label: "After", value: 70, display: "~30% faster", accent: true },
      ],
    },
    heard:
      "Physicians, nurses, and care-team members were delivering primary care over text, stitched together across third-party tools.",
    observed:
      "Mapped the care workflow end to end with the clinicians who run it: pre-intake, care, close, charting and tasks, archive, and follow-up.",
    concluded:
      "The care team needed one secure place to communicate and coordinate, with requirements taken from how clinicians already worked.",
    shipped: [
      "Owned product strategy, roadmap, and 0→1 delivery",
      "Led a cross-functional team of ~10",
      "Translated physician and nurse workflows into product requirements",
      "Shipped secure communication and care coordination in 12 months",
    ],
  },
  {
    id: "adoption",
    index: "03",
    title: "Removing the login that kept providers away",
    problem: "Providers weren't using a clinical decision support tool.",
    org: "ProMPT · Navigating Care · via FortyAU",
    context: "Oncology clinical decision support",
    role: "Senior PM",
    tags: ["Clinical decision support", "SMART on FHIR", "EHR integration"],
    outcomes: [
      { value: "2×", label: "provider adoption" },
      { value: "SSO", label: "SMART on FHIR, into OncoEMR" },
      { value: "2", label: "engineering teams aligned" },
    ],
    chart: {
      kind: "bars",
      title: "Provider adoption, relative",
      rows: [
        { label: "Before", value: 1, display: "1×" },
        { label: "After SSO", value: 2, display: "2×", accent: true },
      ],
    },
    heard: "Provider adoption of ProMPT, an oncology clinical decision support tool, was lagging.",
    observed:
      "Provider feedback pointed to one thing: login friction. Leaving the EHR to sign into another tool was the primary adoption barrier.",
    concluded: "Adoption was blocked by access, so the fix was single sign-on from the EHR providers already used.",
    shipped: [
      "Led a SMART on FHIR single sign-on integration",
      "Coordinated Navigating Care engineering and Flatiron OncoEMR teams",
      "Removed the separate login between OncoEMR and ProMPT",
    ],
  },
  {
    id: "activation",
    index: "04",
    title: "Fixing onboarding for a clinician wellbeing app",
    problem: "Clinicians signed up, then dropped off during onboarding.",
    org: "Arena Labs · Arena Strive",
    context: "Wearables and 1:1 coaching to reduce burnout for ED and frontline clinicians",
    role: "Head of Product (Fractional)",
    tags: ["Wearables", "Clinician wellbeing", "B2B", "Mobile"],
    outcomes: [
      { value: "40→70%", label: "activation" },
      { value: "−30→+40", label: "NPS" },
    ],
    chart: {
      kind: "slopes",
      series: [
        { label: "Activation", from: 40, to: 70, min: 0, max: 100, fromLabel: "~40%", toLabel: "~70%" },
        { label: "NPS", from: -30, to: 40, min: -100, max: 100, fromLabel: "−30", toLabel: "+40" },
      ],
    },
    heard:
      "Clinicians were dropping off during onboarding. The product was pre-product-market-fit, on legacy tech, with no shared definition of success.",
    observed:
      "Ran clinician interviews alongside Sentry drop-off analysis to find exactly where and why people left. There was no metrics framework to tell engagement from noise.",
    concluded:
      "Onboarding asked for too much before giving anything back, and the team had no agreed way to measure progress.",
    shipped: [
      "Redesigned onboarding to surface immediate value and cut unnecessary steps",
      "Built the first product metrics framework: activation and engagement (biometric syncs, coach messages, lesson completions)",
      "Drove onboarding improvements and outreach strategies from the new metrics",
    ],
    note: "Came in with a 30-60-90 plan and one-year OKRs: define clinician value, tie engagement to hospital ROI, and fix activation.",
  },
];

export const AI_CHART: Chart = {
  kind: "bars",
  title: "Weekly release-notes prep, minutes",
  rows: [
    { label: "Manual", value: 240, range: [180, 300], display: "3–5 hrs" },
    { label: "Claude Code", value: 5, display: "5-min review", accent: true },
  ],
};

export type Decision = {
  call: "Don't build" | "Build" | "Buy" | "Rebuild";
  title: string;
  where: string;
  how: string;
  result: string;
};

export const DECISIONS: Decision[] = [
  {
    call: "Don't build",
    title: "Messaging templates as a major platform feature",
    where: "FortyAU client",
    how: "Proposed and led a third-party pilot, then used measured efficiency gains and cost analysis to recommend against building.",
    result: "$5M+ in engineering and maintenance avoided",
  },
  {
    call: "Don't build",
    title: "A direct-to-consumer coaching offering",
    where: "Arena Labs",
    how: "Ran a demand and pricing survey with real users first. Demand was low and willingness to pay sat below profitability.",
    result: "3–6 month build avoided",
  },
  {
    call: "Rebuild",
    title: "The core product",
    where: "Arena Labs",
    how: "Built a data-backed case on feature gaps and tech debt, and aligned leadership on a full rebuild.",
    result: "~$1M invested → 3× engineering velocity",
  },
  {
    call: "Build",
    title: "Document generation, in-house",
    where: "The Savings Group",
    how: "Migrated document generation off a third-party provider and onto an internal system.",
    result: "$1M OPEX reduced",
  },
  {
    call: "Buy",
    title: "A customer identity resolution platform",
    where: "GAP · via Propeller",
    how: "Led the vendor evaluation and selection.",
    result: "$20M potential revenue uplift forecast",
  },
];

export type Role = {
  id: string;
  company: string;
  role: string;
  start: number;
  end: number;
  present?: boolean;
  domain: "Health tech" | "FinTech" | "Enterprise" | "Manufacturing";
  clients?: string;
  summary: string;
  wins: string[];
  caseIds?: string[];
};

export const ROLES: Role[] = [
  {
    id: "fortyau",
    company: "FortyAU",
    role: "Senior Manager, Product Management",
    start: 2024,
    end: 2026.95,
    present: true,
    domain: "Health tech",
    clients: "One to One Health · Bloom Healthcare · Navigating Care",
    caseIds: ["telehealth", "retention", "adoption"],
    summary:
      "Product consultancy for health tech clients. Own strategy, roadmap, 0→1 delivery, and iteration alongside engineering, design, clinical stakeholders, and GTM.",
    wins: [
      "0→1 telehealth platform for 220K+ patients in 12 months",
      "Retained a $5.5M ARR account at risk of churn",
      "2× provider adoption of ProMPT via SMART on FHIR SSO",
      "Weekly release notes from 3–5 hrs to a 5-min review with Claude Code",
    ],
  },
  {
    id: "arena",
    company: "Arena Labs",
    role: "Head of Product (Fractional)",
    start: 2025,
    end: 2026.3,
    domain: "Health tech",
    caseIds: ["activation"],
    summary:
      "Early-stage B2B startup using wearable data and 1:1 coaching to reduce burnout among ED and frontline clinicians.",
    wins: [
      "Activation ~40% → ~70%",
      "NPS −30 → +40",
      "~$1M engineering investment secured, 3× velocity",
      "Avoided a 3–6 month D2C build",
    ],
  },
  {
    id: "tsg",
    company: "The Savings Group",
    role: "Product Manager",
    start: 2022,
    end: 2024,
    domain: "FinTech",
    summary:
      "FinTech marketplace for auto financing and loan origination. Partnered with executive leadership on acquisition, transaction profitability, and platform performance.",
    wins: [
      "+4% conversion and +$6M revenue from better vehicle and credit data",
      "$1.4M saved annually through system performance",
      "+2.5% profit per transaction via automated tax calculations",
    ],
  },
  {
    id: "propeller",
    company: "Propeller Consulting",
    role: "Product Management Consultant",
    start: 2021,
    end: 2022,
    domain: "Enterprise",
    clients: "Ball Corporation · GAP",
    summary:
      "Enterprise digital transformation: roadmaps, vendor evaluation, and delivery for financial planning and identity resolution.",
    wins: [
      "2,900+ hours/yr saved automating planning for a $45M budget across 30+ departments",
    ],
  },
  {
    id: "accenture",
    company: "Accenture",
    role: "Product Management Consultant",
    start: 2019,
    end: 2021,
    domain: "Enterprise",
    clients: "Hewlett Packard Enterprise",
    summary:
      "Led cross-functional teams delivering a 0→1 case management platform and a professional services automation tool to 3,000+ employees.",
    wins: [
      "50% faster ticket submission with an MVP digital case management tool",
      "$2.7M/yr saved by deploying a sales forecasting platform",
    ],
  },
  {
    id: "basf",
    company: "BASF",
    role: "Product Optimization Analyst",
    start: 2016,
    end: 2019,
    domain: "Manufacturing",
    summary: "Product optimization and cost reduction across engineering and commercial teams.",
    wins: [
      "$500K saved by finding production bottlenecks",
      "Launched 2 products → +10% market share in year one",
    ],
  },
];

export const EDUCATION = [
  { school: "University of Colorado", detail: "MBA, Business Administration & Entrepreneurship" },
  { school: "University of Pittsburgh", detail: "B.S., Chemical Engineering" },
  { school: "Reforge", detail: "Mastering Product Management" },
  { school: "Scrum Alliance", detail: "Certified Scrum Product Owner" },
];

export const TOOLKIT: { group: string; items: string[] }[] = [
  { group: "AI", items: ["Claude Code", "Agent skills", "Cursor", "MCP integrations"] },
  { group: "Health data", items: ["FHIR", "HL7", "SMART on FHIR", "EHR integrations"] },
  { group: "Analytics", items: ["SQL", "Snowflake", "MySQL Workbench", "Google Analytics", "Sentry", "DataDog"] },
  { group: "Research & design", items: ["Figma", "Miro", "Typeform", "SurveyMonkey"] },
  { group: "Delivery", items: ["Jira", "Linear", "Confluence", "Notion", "GitHub", "GitLab", "Unleash"] },
];

export const SKILLS_BUILT = [
  {
    name: "PRD writer",
    what: "Writes PRDs in one structure (Proposal, Design, Requirements, Launch) that is ready for grooming.",
  },
  {
    name: "Jira ticket writer",
    what: "Stories, bugs, and epics with consistent structure, proper issue links, and SDLC-aware hygiene.",
  },
  {
    name: "Release notes routine",
    what: "Combines git history, Jira fix versions, and Confluence context into release highlights. Runs automatically in Claude Code.",
  },
];

export const RELEASE_PIPELINE = [
  { step: "Git history", detail: "commits in the release" },
  { step: "Jira fix version", detail: "what shipped, by ticket" },
  { step: "Confluence", detail: "process and audience" },
  { step: "Draft", detail: "clinic-facing highlights" },
  { step: "PM review", detail: "5 minutes" },
];

// Origin story — from Martin directly: pre-med, inspired by his grandfather (a gynecologist).
export const STORY = [
  {
    when: "The start",
    title: "Pre-med",
    body: "My grandfather was a gynecologist. I started on the pre-med path because I wanted to do what he did.",
  },
  {
    when: "The detour",
    title: "Systems",
    body: "I earned a chemical engineering degree instead, then spent years fixing systems: production lines at BASF, enterprise software at Accenture, lending at The Savings Group.",
  },
  {
    when: "Full circle",
    title: "Health tech",
    body: "A doctor sees patients one at a time. The telehealth platform I helped launch serves more than 220,000. That's the scale I want to work at.",
  },
];

export const RECENT_WORK = ["Navigating Care", "One to One Health", "Bloom Healthcare", "Arena Labs"];
