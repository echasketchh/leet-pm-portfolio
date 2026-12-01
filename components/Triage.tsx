"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { usePortfolio } from "./PortfolioContext";
import { CASES } from "@/lib/content";
import { SectionLabel } from "./SectionLabel";

export function Triage() {
  const { openCase } = usePortfolio();

  return (
    <section id="triage" className="grid-paper border-b border-rule">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <SectionLabel index="01" label="Triage" />
        <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.05] tracking-[-0.01em]">
              What brings you in today?
            </h2>
            <p className="mt-4 max-w-md text-ink-2 leading-relaxed">
              Pick the problem your team is living with. I&apos;ll pull the chart for the time I
              treated it — what I heard, what I measured, what I decided, and what shipped.
            </p>
            <p className="mt-6 font-mono text-[11px] tracking-[0.12em] uppercase text-muted">
              Every number on this site is from a real engagement.
            </p>
          </div>

          <ol className="grid gap-2.5">
            {CASES.map((c, i) => (
              <motion.li
                key={c.id}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <button
                  onClick={() => openCase(c.id)}
                  className="group flex w-full items-center gap-4 rounded-xl border border-rule bg-card px-4 py-3.5 sm:py-4 text-left shadow-[0_1px_0_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5 hover:border-teal hover:shadow-[0_10px_30px_-12px_rgba(11,122,99,0.35)]"
                >
                  <span className="font-mono text-[11px] text-muted tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="block text-[15px] sm:text-base font-medium text-ink">
                      “{c.chip}”
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">
                      {c.code} · {c.outcomes[0].value} {c.outcomes[0].label}
                    </span>
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-rule text-muted transition group-hover:border-teal group-hover:bg-teal group-hover:text-white">
                    <ArrowUpRight size={15} />
                  </span>
                </button>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
