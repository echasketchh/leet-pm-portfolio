"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Check, Copy, Linkedin, Mail, Mountain } from "lucide-react";
import { SectionLabel } from "./SectionLabel";
import { EDUCATION, PROFILE } from "@/lib/content";

const FHIR = {
  resourceType: "Practitioner",
  id: "martin-echavarria",
  active: true,
  name: [{ use: "official", family: "Echavarria", given: ["Martin"] }],
  telecom: [
    { system: "email", value: PROFILE.email, use: "work" },
    { system: "url", value: PROFILE.linkedin },
  ],
  address: [{ city: "Denver", state: "CO", country: "US" }],
  qualification: EDUCATION.map((e) => ({
    code: { text: e.detail },
    issuer: { display: e.school },
  })),
};

function JsonView({ value }: { value: unknown }) {
  const json = JSON.stringify(value, null, 2);
  // tiny highlighter: keys, strings, booleans
  const parts = json.split(/("(?:[^"\\]|\\.)*"\s*:?|\btrue\b|\bfalse\b)/g);
  return (
    <pre className="max-h-[420px] overflow-auto p-4 sm:p-5 font-mono text-[11px] sm:text-[12px] leading-[1.7] text-mon-text/80">
      <code>
        {parts.map((p, i) => {
          if (/^".*":$/.test(p.replace(/\s+$/, ""))) return <span key={i} className="text-sig-cyan">{p}</span>;
          if (/^"/.test(p)) return <span key={i} className="text-sig-green">{p}</span>;
          if (p === "true" || p === "false") return <span key={i} className="text-sig-amber">{p}</span>;
          return <span key={i}>{p}</span>;
        })}
      </code>
    </pre>
  );
}

export function Discharge() {
  const [view, setView] = useState<"human" | "fhir">("human");
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(PROFILE.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <section id="contact" className="on-dark relative overflow-hidden grid-monitor text-mon-text">
      <div className="scanlines absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 pt-16 sm:pt-24">
        <SectionLabel index="06" label="Discharge summary" dark />
        <div className="mt-4 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <h2 className="font-serif text-4xl sm:text-6xl leading-[1.02] tracking-[-0.01em] text-white">
              Let&apos;s talk about what your <em className="text-sig-green glow-green">clinicians</em> need.
            </h2>
            <p className="mt-5 max-w-lg text-mon-text/75 leading-relaxed">
              Currently {PROFILE.current}. Always glad to talk health tech product — senior roles,
              hard clinical-workflow problems, EHR integrations, or how to make a product team
              AI-native.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={copy}
                className="group inline-flex items-center justify-between gap-3 rounded-xl border border-sig-green/40 bg-sig-green/10 px-4 py-3.5 text-left transition hover:bg-sig-green/15"
                aria-label={`Copy email address ${PROFILE.email}`}
              >
                <span>
                  <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-sig-green">
                    {copied ? "Copied to clipboard" : "Copy email"}
                  </span>
                  <span className="block text-[15px] text-white">{PROFILE.email}</span>
                </span>
                {copied ? <Check size={16} className="text-sig-green" /> : <Copy size={16} className="text-sig-green" />}
              </button>
              <div className="flex gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-mon-line bg-mon-panel px-4 py-3.5 text-sm hover:border-sig-green/50"
                >
                  <Mail size={16} /> Email
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-mon-line bg-mon-panel px-4 py-3.5 text-sm hover:border-sig-green/50"
                >
                  <Linkedin size={16} /> LinkedIn
                </a>
              </div>
            </div>

            <div className="mt-10 flex items-start gap-3 rounded-xl border border-mon-line bg-mon-panel/60 p-4">
              <Mountain size={18} className="mt-0.5 shrink-0 text-sig-amber" />
              <p className="text-sm leading-relaxed text-mon-text/75">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-sig-amber block mb-1">
                  Off shift
                </span>
                Biking, hiking, backpacking, and building communities focused on the outdoors —
                based in {PROFILE.location}.
              </p>
            </div>
          </div>

          {/* Human / FHIR */}
          <div id="fhir" className="overflow-hidden rounded-2xl border border-mon-line bg-[#030807] self-start">
            <div className="flex items-center justify-between border-b border-mon-line px-3 py-2">
              <span className="pl-1 font-mono text-[10px] tracking-[0.14em] uppercase text-mon-dim">
                Practitioner record
              </span>
              <div className="relative flex rounded-lg bg-mon-panel p-1" role="tablist" aria-label="Record format">
                {(["human", "fhir"] as const).map((v) => (
                  <button
                    key={v}
                    role="tab"
                    aria-selected={view === v}
                    onClick={() => setView(v)}
                    className={`relative z-10 px-3 py-1 font-mono text-[11px] tracking-[0.1em] uppercase transition ${
                      view === v ? "text-[#04130d]" : "text-mon-dim hover:text-mon-text"
                    }`}
                  >
                    {view === v && (
                      <motion.span
                        layoutId="fhir-pill"
                        className="absolute inset-0 -z-10 rounded-md bg-sig-green"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    {v === "human" ? "Human" : "FHIR R4"}
                  </button>
                ))}
              </div>
            </div>
            {view === "fhir" ? (
              <JsonView value={FHIR} />
            ) : (
              <dl className="grid grid-cols-[110px_1fr] gap-y-3 p-5 text-sm">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-mon-dim pt-0.5">Name</dt>
                <dd className="text-white">{PROFILE.name}</dd>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-mon-dim pt-0.5">Specialty</dt>
                <dd>Health tech product — clinical workflows, EHR integrations, 0→1</dd>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-mon-dim pt-0.5">Experience</dt>
                <dd>{PROFILE.years} years · HealthTech, FinTech, SaaS</dd>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-mon-dim pt-0.5">Location</dt>
                <dd>{PROFILE.location}</dd>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-mon-dim pt-0.5">Training</dt>
                <dd className="space-y-1">
                  {EDUCATION.map((e) => (
                    <span key={e.school} className="block">
                      {e.detail} <span className="text-mon-dim">· {e.school}</span>
                    </span>
                  ))}
                </dd>
              </dl>
            )}
            <p className="border-t border-mon-line px-5 py-3 font-mono text-[10px] leading-relaxed text-mon-dim">
              Yes, I speak FHIR. Toggle to see me as a valid R4 Practitioner resource.
            </p>
          </div>
        </div>
      </div>

      <Flatline />

      <footer className="relative border-t border-mon-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 sm:px-6 py-6 font-mono text-[11px] tracking-[0.08em] text-mon-dim sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {PROFILE.name} · Built with Claude Code</span>
          <a href="#top" className="inline-flex items-center gap-1.5 hover:text-sig-green">
            Back to top <ArrowUp size={12} />
          </a>
        </div>
      </footer>
    </section>
  );
}

/** The heartbeat becomes the Front Range. */
function Flatline() {
  // EKG beats on the left, Colorado ridgeline on the right.
  const d =
    "M0 120 L60 120 L70 112 L78 120 L90 120 L96 128 L104 50 L112 138 L120 120 L150 120 L160 108 L176 120 " +
    "L230 120 L240 112 L248 120 L260 120 L266 128 L274 50 L282 138 L290 120 L320 120 L330 108 L346 120 " +
    "L420 120 L470 92 L500 104 L560 56 L590 78 L620 40 L655 70 L690 52 L740 96 L790 74 L830 100 L880 64 " +
    "L920 30 L950 58 L990 44 L1040 88 L1090 70 L1140 104 L1200 120";
  return (
    <div className="relative mt-16 sm:mt-24" aria-hidden="true">
      <svg viewBox="0 0 1200 150" preserveAspectRatio="none" className="block h-[90px] sm:h-[140px] w-full">
        <defs>
          <linearGradient id="ridge" x1="0" x2="1">
            <stop offset="0%" stopColor="#46f0a8" />
            <stop offset="45%" stopColor="#46f0a8" />
            <stop offset="75%" stopColor="#ffc15e" />
            <stop offset="100%" stopColor="#ff8fa3" />
          </linearGradient>
          <linearGradient id="ridge-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#46f0a8" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#46f0a8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${d} L1200 150 L0 150 Z`} fill="url(#ridge-fill)" />
        <motion.path
          d={d}
          fill="none"
          stroke="url(#ridge)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 2.4, ease: "easeInOut" }}
          style={{ filter: "drop-shadow(0 0 6px rgba(70,240,168,0.5))" }}
        />
      </svg>
    </div>
  );
}
