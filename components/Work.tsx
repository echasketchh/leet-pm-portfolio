"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useSite } from "./SiteContext";
import { Reveal, SectionHead } from "./Reveal";
import { ChartView } from "./Charts";
import { CASES, type CaseStudy } from "@/lib/content";

export function Work() {
  const { depth } = useSite();
  return (
    <section id="work" className="border-t border-rule bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHead
          title="Case studies"
          lede={
            depth === "brief"
              ? "Headlines only. Switch to 3 min for the detail behind each result."
              : "Four projects: the problem, what I found, what I decided, and what shipped."
          }
        />

          {depth === "brief" ? (
            <motion.ol
              key="brief"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-10 border-t border-rule"
            >
              {CASES.map((c) => (
                <BriefRow key={c.id} c={c} />
              ))}
            </motion.ol>
          ) : (
            <motion.div key="cases" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-12">
              {CASES.map((c) => (
                <CaseArticle key={c.id} c={c} full={depth === "full"} />
              ))}
            </motion.div>
          )}
      </div>
    </section>
  );
}

function BriefRow({ c }: { c: CaseStudy }) {
  const { goToCase } = useSite();
  return (
    <li id={`case-${c.id}`} className="border-b border-rule">
      <button
        onClick={() => goToCase(c.id)}
        className="group grid w-full grid-cols-[28px_minmax(0,1fr)] gap-x-3 gap-y-1 py-5 text-left sm:grid-cols-[40px_minmax(0,1fr)_200px_20px] sm:items-baseline sm:gap-x-6"
      >
        <span className="font-mono text-[12px] text-faint tnum">{c.index}</span>
        <span className="min-w-0">
          <span className="block text-[16px] font-medium leading-snug text-ink sm:text-[17px]">{c.title}</span>
          <span className="mt-0.5 block text-[13px] text-muted">{c.org}</span>
        </span>
        <span className="col-start-2 font-serif text-[1.6rem] leading-none text-accent tnum sm:col-start-auto sm:text-right">
          {c.outcomes[0].value}
          <span className="ml-2 font-sans text-[12px] text-muted sm:block sm:ml-0 sm:mt-1">{c.outcomes[0].label}</span>
        </span>
        <ArrowRight size={16} className="hidden text-faint transition group-hover:translate-x-0.5 group-hover:text-accent sm:block" />
      </button>
    </li>
  );
}

function CaseArticle({ c, full }: { c: CaseStudy; full: boolean }) {
  return (
    <article
      id={`case-${c.id}`}
      className="grid gap-6 border-t border-rule py-12 first:border-t-0 first:pt-0 sm:py-16 lg:grid-cols-[220px_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-0"
    >
      <Reveal className="min-w-0 lg:col-start-2 lg:row-start-1">
        <p className="text-[14px] text-muted">
          <span className="font-medium text-ink-2">Problem:</span> {c.problem}
        </p>
        <h3 className="mt-2 font-serif text-[2rem] leading-[1.06] tracking-[-0.015em] text-ink sm:text-[2.6rem]">
          {c.title}
        </h3>
      </Reveal>

      {/* Meta rail */}
      <Reveal className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <div className="lg:sticky lg:top-24">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-[13px] lg:grid-cols-1">
            <div>
              <dt className="text-[12px] text-muted">Where</dt>
              <dd className="mt-0.5 text-ink">{c.org}</dd>
            </div>
            <div>
              <dt className="text-[12px] text-muted">Role</dt>
              <dd className="mt-0.5 text-ink">{c.role}</dd>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <dt className="text-[12px] text-muted">Product</dt>
              <dd className="mt-0.5 text-ink-2">{c.context}</dd>
            </div>
          </dl>
          <p className="mt-3 text-[13px] leading-relaxed text-muted">{c.tags.join(" · ")}</p>
        </div>
      </Reveal>

      <div className="min-w-0 lg:col-start-2 lg:row-start-2">
        <Reveal delay={0.05}>
          <div className="mt-1 grid lg:mt-7 gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className={`grid bg-rule ${c.outcomes.length > 3 ? "grid-cols-2" : "grid-cols-3 sm:grid-cols-1"} content-start gap-px`}>
              {c.outcomes.map((o) => (
                <div key={o.label} className="min-w-0 bg-bg px-3.5 py-4 sm:px-5">
                  <p className="font-serif text-[1.55rem] leading-none tracking-[-0.01em] text-ink tnum sm:text-[1.9rem]">{o.value}</p>
                  <p className="mt-1.5 text-[12px] leading-snug text-muted sm:text-[13px]">{o.label}</p>
                </div>
              ))}
            </div>
            <div className="bg-surface p-5 sm:p-6">
              <ChartView chart={c.chart} />
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2">
          {full && (
            <>
              <Note label="Background">{c.heard}</Note>
              <Note label="Research">{c.observed}</Note>
            </>
          )}
          <Note label="Diagnosis">{c.concluded}</Note>
          <Reveal>
            <p className="text-[14px] font-semibold text-ink">What shipped</p>
            <ul className="mt-2.5 space-y-2">
              {(full ? c.shipped : c.shipped.slice(0, 3)).map((s) => (
                <li key={s} className="flex gap-3 text-[15px] leading-snug text-ink-2">
                  <span className="mt-[9px] h-px w-3 shrink-0 bg-accent" />
                  {s}
                </li>
              ))}
              {!full && c.shipped.length > 3 && (
                <li className="pl-6 text-[13px] text-muted">{c.shipped.length - 3} more in the Full view</li>
              )}
            </ul>
          </Reveal>
          {full && c.note && (
            <div className="md:col-span-2">
              <Note label="Context">{c.note}</Note>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function Note({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <p className="text-[14px] font-semibold text-ink">{label}</p>
      <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">{children}</p>
    </Reveal>
  );
}
