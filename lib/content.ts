// Every fact on this site comes from Martin's own resumes (2024–2026) and
// interview-prep notes. Nothing here is invented — if you edit, keep it that way.

export const PROFILE = {
  name: "Martin Echavarria",
  lastFirst: "ECHAVARRIA, MARTIN",
  title: "Health tech product leader",
  location: "Denver, CO",
  email: "mechavarria1@gmail.com",
  linkedin: "https://www.linkedin.com/in/mechavarria1/",
  current: "Senior Manager, Product Management · FortyAU",
  years: "8+",
};

export type Vital = {
  id: string;
  label: string;
  value: string;
  from?: string;
  unit?: string;
  caption: string;
  tone: "green" | "cyan" | "amber" | "rose" | "violet" | "white";
  caseId?: string;
};

export const VITALS: Vital[] = [
  {
    id: "arr",
    label: "ARR RETAINED",
    value: "$5.5M",
    caption: "40–50% of annual revenue, saved from churn",
    tone: "green",
    caseId: "retention",
  },
  {
    id: "patients",
    label: "PATIENTS",
    value: "220K+",
    caption: "on a 0→1 telehealth platform, shipped in 12 mo",
    tone: "cyan",
    caseId: "telehealth",
  },
  {
    id: "activation",
    label: "ACTIVATION",
    from: "40",
    value: "70",
    unit: "%",
    caption: "clinician onboarding redesign",
    tone: "amber",
    caseId: "activation",
  },
  {
    id: "nps",
    label: "NPS",
    from: "−30",
    value: "+40",
    caption: "after the first product metrics framework",
    tone: "rose",
    caseId: "activation",
  },
  {
    id: "adoption",
    label: "PROVIDER ADOPTION",
    value: "2×",
    caption: "SMART on FHIR SSO into the EHR",
    tone: "violet",
    caseId: "adoption",
  },
  {
    id: "impact",
    label: "COMBINED IMPACT",
    value: "$10M+",
    caption: "revenue impact + cost savings",
    tone: "white",
  },
];

export type CaseFile = {
  id: string;
  code: string;
  chip: string; // short triage label
  complaint: string; // "what brings you in" phrasing
  title: string;
  client: string;
  context: string;
  role: string;
  ability: string;
  domain: string[];
  outcomes: { value: string; label: string }[];
  soap: {
    s: string;
    o: string;
    a: string;
    p: string[];
  };
  note?: string;
};

export const CASES: CaseFile[] = [
  {
    id: "retention",
    code: "CASE-001",
    chip: "Our biggest customer might churn",
    complaint: "Our largest account is evaluating a competitor.",
    title: "Keeping a $5.5M account by sitting with the nurses",
    client: "Navigating Care · via FortyAU",
    context: "Oncology patient-engagement platform",
    role: "Senior PM",
    ability: "Turning churn risk into a workflow fix",
    domain: ["Oncology", "Secure messaging", "Enterprise SaaS"],
    outcomes: [
      { value: "$5.5M", label: "ARR retained" },
      { value: "40–50%", label: "of annual revenue" },
      { value: "4+", label: "nurse workflow fixes shipped" },
    ],
    soap: {
      s: "The largest customer — 40–50% of annual revenue — was at risk of churning to a major competitor. Their nurses were frustrated with day-to-day patient messaging.",
      o: "Embedded with frontline nurses and nurse managers to watch the real workflow. The patient portal and secure messaging were both the biggest revenue driver and the biggest pain point.",
      a: "This wasn't a relationship problem; it was a workflow problem. Fix the friction nurses hit every day in their inbox and you protect the account.",
      p: [
        "Formed a focused tiger squad around the account",
        "Batch attachments for bulk patient messaging",
        "Provider reassignment",
        "Message previews for faster triage",
        "Messaging performance improvements",
      ],
    },
  },
  {
    id: "telehealth",
    code: "CASE-002",
    chip: "We need to ship a 0→1 product",
    complaint: "We need a new care platform, built from zero.",
    title: "A 0→1 primary-care telehealth platform for 220K+ patients",
    client: "One to One Health · via FortyAU",
    context: "Text-first primary care — “Slack for healthcare”",
    role: "Senior PM · led a team of ~10",
    ability: "Shipping 0→1 into real clinical workflows",
    domain: ["Telehealth", "Care coordination", "0→1"],
    outcomes: [
      { value: "220K+", label: "patients served" },
      { value: "12 mo", label: "zero to launch" },
      { value: "~30%", label: "faster response times" },
    ],
    soap: {
      s: "Physicians, nurses, and care-team members were delivering primary care over text, stitched together across third-party tools.",
      o: "Mapped the real care workflow end to end — pre-intake, care, close, chart & task, archive, follow-up — with the clinicians who run it every shift.",
      a: "The care team needed one secure place to communicate and coordinate. Requirements had to come from the clinical workflow, not the other way around.",
      p: [
        "Owned product strategy, roadmap, and 0→1 delivery",
        "Led a cross-functional team of ~10",
        "Translated physician and nurse workflows into product requirements",
        "Shipped secure communication + care coordination in 12 months",
      ],
    },
  },
  {
    id: "adoption",
    code: "CASE-003",
    chip: "Clinicians won't adopt our tool",
    complaint: "Providers aren't using our clinical tool.",
    title: "Doubling provider adoption by deleting a login",
    client: "ProMPT · Navigating Care · via FortyAU",
    context: "Oncology clinical decision support",
    role: "Senior PM",
    ability: "Integrating where clinicians already work",
    domain: ["Clinical decision support", "SMART on FHIR", "EHR integration"],
    outcomes: [
      { value: "2×", label: "provider adoption" },
      { value: "2", label: "external eng orgs aligned" },
      { value: "1", label: "fewer login" },
    ],
    soap: {
      s: "Provider adoption of ProMPT, an oncology clinical decision support tool, was lagging.",
      o: "Provider feedback pointed to one thing: login friction. Leaving the EHR to sign into another tool was the primary adoption barrier.",
      a: "The adoption problem was an access problem. Meet providers where they already work.",
      p: [
        "Led a SMART on FHIR single sign-on integration",
        "Coordinated Navigating Care engineering and Flatiron OncoEMR teams",
        "Removed the separate login between OncoEMR and ProMPT",
      ],
    },
  },
  {
    id: "activation",
    code: "CASE-004",
    chip: "Activation & engagement are flat",
    complaint: "Users sign up, then disappear.",
    title: "Taking a pre-PMF burnout app from 40% to 70% activation",
    client: "Arena Labs · Arena Strive",
    context: "Wearables + 1:1 coaching to reduce burnout for ED & frontline clinicians",
    role: "Head of Product (Fractional)",
    ability: "Finding the path to product-market fit with data",
    domain: ["Wearables", "Clinician wellbeing", "B2B", "Mobile"],
    outcomes: [
      { value: "40→70%", label: "activation" },
      { value: "−30→+40", label: "NPS" },
      { value: "3×", label: "engineering velocity" },
      { value: "~$1M", label: "eng investment secured" },
    ],
    soap: {
      s: "Clinicians were dropping off during onboarding. The product was pre-product-market-fit, on legacy tech, with no shared definition of success.",
      o: "Ran clinician interviews alongside Sentry drop-off analysis to find exactly where and why people left. There was no metrics framework to tell engagement from noise.",
      a: "Onboarding asked too much before giving anything back — and the team couldn't improve what it couldn't measure.",
      p: [
        "Redesigned onboarding to surface immediate value and cut unnecessary steps",
        "Built the first product metrics framework: activation + engagement (biometric syncs, coach messages, lesson completions)",
        "Drove outreach strategies off the new metrics",
        "Built a data-backed case for a full rebuild — secured ~$1M in engineering investment",
      ],
    },
    note: "Came in with a 30-60-90 plan and one-year OKRs: define clinician value, tie engagement to hospital ROI, and fix activation.",
  },
  {
    id: "ai",
    code: "CASE-005",
    chip: "We need our team to actually use AI",
    complaint: "Our team uses AI, but the output is inconsistent.",
    title: "Agent skills, not AI slop",
    client: "FortyAU product & design team",
    context: "~10-person product and design org",
    role: "AI adoption champion",
    ability: "Making a product team AI-native",
    domain: ["Claude Code", "Agent skills", "Team enablement"],
    outcomes: [
      { value: "3–5 hrs", label: "→ 5-min review, weekly" },
      { value: "~10", label: "PMs & designers trained" },
      { value: "Monthly", label: "AI trainings" },
    ],
    soap: {
      s: "The product and design team was using AI, but inconsistently — and producing a lot of AI slop.",
      o: "Recurring artifacts — PRDs, Jira tickets, weekly release notes — took hours to produce and varied in quality from person to person.",
      a: "The problem wasn't the model; it was the lack of shared, repeatable workflows the whole team could trust.",
      p: [
        "Built and distributed reusable agent skills for PRDs, Jira tickets, and release notes",
        "Ran monthly AI trainings with feedback loops to improve the skills",
        "Shipped a fully automated Claude Code routine for weekly release notes",
      ],
    },
  },
];

export type Decision = {
  verdict: "DON'T BUILD" | "BUILD" | "BUY" | "REBUILD";
  title: string;
  where: string;
  prompt: string;
  how: string;
  result: string;
};

export const DECISIONS: Decision[] = [
  {
    verdict: "DON'T BUILD",
    title: "Messaging templates",
    where: "FortyAU client",
    prompt: "Messaging templates are on the table as a major new platform feature. What's the call?",
    how: "Proposed and led a third-party pilot, then used measured efficiency gains and cost analysis to recommend against building it.",
    result: "$5M+ in engineering + maintenance avoided",
  },
  {
    verdict: "DON'T BUILD",
    title: "A direct-to-consumer offering",
    where: "Arena Labs",
    prompt: "Leadership is weighing a direct-to-consumer coaching offering next to the B2B product. What's the call?",
    how: "Ran a demand and pricing survey with real users before writing a line of code. Demand was low and willingness to pay sat below profitability.",
    result: "3–6 month build avoided",
  },
  {
    verdict: "REBUILD",
    title: "A pre-PMF app on legacy tech",
    where: "Arena Labs",
    prompt: "The product hasn't found product-market fit, and feature gaps and tech debt are piling up. What's the call?",
    how: "Built a data-backed case on feature gaps and tech debt, and aligned leadership on a full rebuild.",
    result: "~$1M invested → 3× engineering velocity",
  },
  {
    verdict: "BUILD",
    title: "Document generation",
    where: "The Savings Group",
    prompt: "Document generation for the marketplace runs on a third-party provider. What's the call?",
    how: "Migrated document generation off a third-party provider and onto an internal system.",
    result: "$1M OPEX reduced",
  },
  {
    verdict: "BUY",
    title: "Customer identity resolution",
    where: "GAP · via Propeller",
    prompt: "GAP needs a customer identity resolution capability. What's the call?",
    how: "Led the vendor evaluation and selection for customer identity resolution.",
    result: "$20M potential revenue uplift forecast",
  },
];

export type Role = {
  id: string;
  company: string;
  role: string;
  start: number;
  end: number; // use 2026.9 for present
  present?: boolean;
  domain: "Health" | "FinTech" | "Enterprise" | "Manufacturing";
  clients?: string;
  summary: string;
  wins: string[];
};

export const ROLES: Role[] = [
  {
    id: "fortyau",
    company: "FortyAU",
    role: "Senior Manager, Product Management",
    start: 2024,
    end: 2026.95,
    present: true,
    domain: "Health",
    clients: "One to One Health · Bloom Healthcare · Navigating Care",
    summary:
      "Product consultancy for health tech clients. Own strategy, roadmap, 0→1 delivery, and iteration alongside engineering, design, clinical stakeholders, and GTM.",
    wins: [
      "0→1 telehealth platform for 220K+ patients in 12 months",
      "Retained a $5.5M ARR account at risk of churn",
      "2× provider adoption of ProMPT via SMART on FHIR SSO",
      "3–5 hr → 5 min weekly release notes with Claude Code",
    ],
  },
  {
    id: "arena",
    company: "Arena Labs",
    role: "Head of Product (Fractional)",
    start: 2025,
    end: 2026.3,
    domain: "Health",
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
      "+4% conversion and +$6M revenue from better vehicle & credit data",
      "$1.4M saved annually through system performance",
      "$1M OPEX cut by moving document generation in-house",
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
      "Enterprise digital transformation — roadmaps, vendor evaluation, and scalable solutions across financial planning and identity resolution.",
    wins: [
      "2,900+ hours/yr saved automating planning for a $45M budget across 30+ departments",
      "Led identity resolution platform selection, forecasting $20M revenue uplift",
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
    summary:
      "Product optimization and cost reduction across engineering and commercial teams. Where the systems-thinking habit started.",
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

// "Medications" = the tools Martin actually lists on his resume.
export const MEDS: { name: string; dose: string; group: string }[] = [
  { name: "Claude Code", dose: "daily · agent skills & routines", group: "AI" },
  { name: "Cursor · MCP integrations", dose: "AI-powered building", group: "AI" },
  { name: "FHIR · HL7 · SMART on FHIR", dose: "EHR integrations", group: "Health" },
  { name: "SQL · Snowflake · MySQL", dose: "product analytics", group: "Data" },
  { name: "Sentry · DataDog", dose: "drop-off + performance", group: "Data" },
  { name: "Google Analytics", dose: "funnels + behavior", group: "Data" },
  { name: "Typeform · SurveyMonkey", dose: "demand + pricing tests", group: "Research" },
  { name: "Figma · Miro", dose: "design + discovery", group: "Design" },
  { name: "Jira · Linear · Confluence · Notion", dose: "delivery", group: "Delivery" },
  { name: "GitHub · GitLab · Unleash", dose: "releases + feature flags", group: "Delivery" },
];

// "Allergies" = what Martin's record shows he works against, each tied to evidence.
export const ALLERGIES: { name: string; reaction: string; evidence: string; caseId?: string }[] = [
  {
    name: "Building before validating",
    reaction: "Runs a pilot or a pricing survey first",
    evidence: "$5M+ and a 3–6 month build avoided",
  },
  {
    name: "Requirements written far from the work",
    reaction: "Goes and sits with the nurses",
    evidence: "$5.5M account retained",
    caseId: "retention",
  },
  {
    name: "Metrics nobody defined",
    reaction: "Builds the framework first",
    evidence: "Arena's first metrics framework → NPS −30 → +40",
    caseId: "activation",
  },
  {
    name: "AI slop",
    reaction: "Writes reusable agent skills",
    evidence: "3–5 hrs → 5 min, every week",
    caseId: "ai",
  },
];

export const SKILLS_BUILT = [
  {
    name: "PRD writer",
    what: "Living PRDs in one consistent structure — Proposal, Design, Requirements, Launch — ready for grooming.",
  },
  {
    name: "Jira ticket writer",
    what: "Stories, bugs, and epics with consistent structure, proper issue links, and SDLC-aware hygiene.",
  },
  {
    name: "Release notes routine",
    what: "Combines git history, Jira fix versions, and Confluence context into release highlights — fully automated in Claude Code.",
  },
];

export const RELEASE_PIPELINE = [
  { step: "Read git history", detail: "commits across the release" },
  { step: "Pull Jira fix version", detail: "what shipped, by ticket" },
  { step: "Add Confluence context", detail: "release process + audience" },
  { step: "Draft highlights", detail: "squad-style, clinic-facing" },
  { step: "PM review", detail: "5 minutes, then publish" },
];
