"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useSite } from "./SiteContext";
import { Reveal } from "./Reveal";
import { CaseMetrics } from "./CaseMetrics";
import { CaseRole, CaseStats, ShippedList } from "./CaseParts";
import { CASES, DIDNT_BUILD, type CaseStudy } from "@/lib/content";
import { caseUrl } from "@/lib/site";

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
              <CaseRole c={c} />
            </p>
            <h3 className="mt-2 font-serif text-[1.85rem] leading-[1.1] tracking-[-0.01em] sm:text-[2.2rem]">
              <Link href={caseUrl(c.slug)} className="hover:text-accent">
                {c.title}
              </Link>
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{c.problem}</p>

            <dl
              className="mt-6 flex flex-wrap gap-x-8 gap-y-4"
              onMouseEnter={pulse}
              onTouchStart={pulse}
            >
              <CaseStats c={c} />
            </dl>
          </div>

          <div className="min-w-0 self-center rounded-xl border border-rule bg-bg p-5 sm:p-6">
            <CaseMetrics slug={c.slug} onChange={pulse} />
          </div>
        </div>

        <div className="flex border-t border-rule text-[14px] font-medium text-ink">
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={`how-${c.id}`}
            className="flex flex-1 items-center justify-between px-5 py-4 text-left transition-colors hover:bg-bg sm:px-8"
          >
            How I did it
            <ChevronDown size={17} className={`text-muted transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
          <Link
            href={caseUrl(c.slug)}
            aria-label={`Full page: ${c.title}`}
            className="flex items-center gap-2 border-l border-rule px-5 py-4 transition-colors hover:bg-bg sm:px-8"
          >
            Full page <ArrowRight size={15} className="text-muted" />
          </Link>
        </div>
        {/* Always in the HTML, collapsed with CSS, so search engines can read it. */}
        <div
          id={`how-${c.id}`}
          inert={!open}
          className={`grid transition-[grid-template-rows,opacity] duration-[250ms] ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="grid gap-6 px-5 pb-7 pt-1 sm:grid-cols-3 sm:px-8">
              <Detail label="Research">{c.research}</Detail>
              <Detail label="Diagnosis">{c.diagnosis}</Detail>
              <div>
                <p className="text-[13px] font-semibold text-ink">Shipped</p>
                <ShippedList items={c.shipped} className="text-[14px]" />
              </div>
            </div>
          </div>
        </div>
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
