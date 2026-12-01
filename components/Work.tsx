"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useSite } from "./SiteContext";
import { Reveal } from "./Reveal";
import { BeforeAfter, ShareBar } from "./BeforeAfter";
import { CASES, DIDNT_BUILD, type CaseStudy } from "@/lib/content";

export function Work() {
  return (
    <section id="work" className="border-t border-rule">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <h2 className="font-serif text-[2.4rem] leading-[1.05] tracking-[-0.015em] sm:text-5xl">Selected work</h2>
          <p className="mt-3 text-[16px] text-ink-2">Four health tech problems, the call I made, and what changed.</p>
        </Reveal>

        <div className="mt-12 space-y-5">
          {CASES.map((c) => (
            <Case key={c.id} c={c} />
          ))}
        </div>

        <DidntBuild />
      </div>
    </section>
  );
}

function Case({ c }: { c: CaseStudy }) {
  const { pulse } = useSite();
  const [open, setOpen] = useState(false);

  return (
    <Reveal>
      <article
        id={`case-${c.id}`}
        className="scroll-mt-20 overflow-hidden rounded-2xl border border-rule bg-surface"
      >
        <div className="grid gap-8 p-5 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:gap-10">
          <div className="min-w-0">
            <p className="text-[13px] text-muted">
              {c.org} · {c.role}
            </p>
            <h3 className="mt-2 font-serif text-[1.85rem] leading-[1.1] tracking-[-0.01em] sm:text-[2.2rem]">
              {c.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{c.problem}</p>

            <dl
              className="mt-6 flex flex-wrap gap-x-8 gap-y-4"
              onMouseEnter={pulse}
              onTouchStart={pulse}
            >
              <div>
                <dt className="sr-only">{c.result.label}</dt>
                <dd className="text-[2.6rem] font-semibold leading-none tracking-[-0.02em] text-accent tnum">
                  {c.result.value}
                </dd>
                <dd className="mt-1.5 text-[13px] text-muted">{c.result.label}</dd>
              </div>
              {c.support.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-[1.4rem] font-semibold leading-none text-ink tnum">{s.value}</dd>
                  <dd className="mt-1.5 text-[13px] text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="min-w-0 self-center rounded-xl border border-rule bg-bg p-5 sm:p-6">
            {c.metrics ? <BeforeAfter metrics={c.metrics} onChange={pulse} /> : c.share && <ShareBar {...c.share} />}
          </div>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={`how-${c.id}`}
          className="flex w-full items-center justify-between border-t border-rule px-5 py-4 text-left text-[14px] font-medium text-ink transition-colors hover:bg-bg sm:px-8"
        >
          How I did it
          <ChevronDown size={17} className={`text-muted transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={`how-${c.id}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="grid gap-6 px-5 pb-7 sm:grid-cols-3 sm:px-8">
                <Detail label="Research">{c.research}</Detail>
                <Detail label="Diagnosis">{c.diagnosis}</Detail>
                <div>
                  <p className="text-[13px] font-semibold text-ink">Shipped</p>
                  <ul className="mt-2 space-y-1.5">
                    {c.shipped.map((s) => (
                      <li key={s} className="flex gap-2.5 text-[14px] leading-snug text-ink-2">
                        <span className="mt-[9px] h-px w-2.5 shrink-0 bg-accent" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </Reveal>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[13px] font-semibold text-ink">{label}</p>
      <p className="mt-2 text-[14px] leading-relaxed text-ink-2">{children}</p>
    </div>
  );
}

function DidntBuild() {
  const { pulse } = useSite();
  return (
    <Reveal>
      <div className="mt-16">
        <h3 className="text-[1.25rem] font-semibold tracking-[-0.01em]">What I didn&apos;t build</h3>
        <p className="mt-1 text-[15px] text-ink-2">Two features I tested before building, then stopped.</p>
        <div className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule sm:grid-cols-2">
          {DIDNT_BUILD.map((d) => (
            <div key={d.title} className="bg-surface p-5 sm:p-6" onMouseEnter={pulse}>
              <p className="text-[13px] text-muted">{d.where}</p>
              <p className="mt-1 text-[16px] font-semibold">{d.title}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-2">{d.how}</p>
              <p className="mt-3 text-[15px] font-semibold text-accent">{d.result}</p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
