"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionLabel } from "./SectionLabel";
import { usePortfolio } from "./PortfolioContext";
import { ALLERGIES, EDUCATION, MEDS, ROLES, type Role } from "@/lib/content";

const START = 2016;
const END = 2027;
const SPAN = END - START;
const YEARS = Array.from({ length: SPAN }, (_, i) => START + i);

const DOMAIN: Record<Role["domain"], { bar: string; dot: string; label: string }> = {
  Health: { bar: "bg-teal", dot: "bg-teal", label: "Health tech" },
  FinTech: { bar: "bg-stamp-blue", dot: "bg-stamp-blue", label: "FinTech" },
  Enterprise: { bar: "bg-[#8a6d3b]", dot: "bg-[#8a6d3b]", label: "Enterprise" },
  Manufacturing: { bar: "bg-[#7b7f86]", dot: "bg-[#7b7f86]", label: "Manufacturing" },
};

export function History() {
  const [sel, setSel] = useState(ROLES[0].id);
  const role = ROLES.find((r) => r.id === sel)!;
  const { openCase } = usePortfolio();

  return (
    <section id="history" className="bg-paper border-b border-rule">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <SectionLabel index="05" label="History of present illness" />
        <div className="mt-4 grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.05] tracking-[-0.01em]">
            Chemical engineer → consultant → FinTech PM →{" "}
            <em className="text-teal">health tech.</em>
          </h2>
          <p className="text-ink-2 leading-relaxed">
            I started out finding production bottlenecks in chemical plants. Today I find them in
            care workflows — a login screen, an onboarding step, a nurse&apos;s inbox. Tap a row to
            read the chart.
          </p>
        </div>

        {/* Strip chart */}
        <div className="mt-10 rounded-2xl border border-rule bg-card p-3 sm:p-5">
          <div className="flex flex-wrap gap-x-4 gap-y-1 pb-3 text-xs text-muted">
            {Object.values(DOMAIN).map((d) => (
              <span key={d.label} className="inline-flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${d.dot}`} /> {d.label}
              </span>
            ))}
          </div>
          <div className="relative">
            {/* year grid */}
            <div className="pointer-events-none absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${SPAN}, 1fr)` }}>
              {YEARS.map((y) => (
                <div key={y} className="border-l border-dashed border-rule/80" />
              ))}
            </div>
            <div className="relative space-y-1.5 py-1" role="listbox" aria-label="Roles over time">
              {ROLES.map((r) => {
                const left = ((r.start - START) / SPAN) * 100;
                const width = ((r.end - r.start) / SPAN) * 100;
                const on = r.id === sel;
                return (
                  <button
                    key={r.id}
                    role="option"
                    aria-selected={on}
                    onClick={() => setSel(r.id)}
                    onMouseEnter={() => setSel(r.id)}
                    className="relative block h-9 sm:h-10 w-full text-left"
                    aria-label={`${r.company}, ${r.role}, ${r.start} to ${r.present ? "present" : Math.floor(r.end)}`}
                  >
                    <motion.span
                      layout
                      className={`absolute top-0 flex h-full items-center overflow-hidden rounded-md px-2 sm:px-3 text-white transition ${DOMAIN[r.domain].bar} ${
                        on ? "ring-2 ring-ink ring-offset-2 ring-offset-card" : "opacity-75 hover:opacity-100"
                      }`}
                      style={{ left: `${left}%`, width: `${width}%` }}
                    >
                      <span className="hidden sm:inline truncate text-xs font-semibold">{r.company}</span>
                      {r.present && (
                        <span className="ml-auto hidden sm:inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-white pulse-dot" />
                      )}
                    </motion.span>
                    <span
                      className={`sm:hidden absolute top-0 flex h-full items-center whitespace-nowrap text-[11px] font-semibold ${on ? "text-ink" : "text-ink-2"}`}
                      style={
                        left + width > 55
                          ? { right: `calc(${100 - left}% + 6px)` }
                          : { left: `calc(${left + width}% + 6px)` }
                      }
                    >
                      {r.company}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mt-2 grid font-mono text-[9px] sm:text-[10px] text-muted" style={{ gridTemplateColumns: `repeat(${SPAN}, 1fr)` }}>
            {YEARS.map((y) => (
              <span key={y} className="pl-1">
                <span className="sm:hidden">’{String(y).slice(2)}</span>
                <span className="hidden sm:inline">{y}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={role.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-4 grid gap-6 rounded-2xl border border-rule bg-card p-5 sm:p-6 md:grid-cols-[1fr_1.1fr]"
          >
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-muted">
                {role.start} – {role.present ? "Present" : Math.floor(role.end)} · {DOMAIN[role.domain].label}
              </p>
              <h3 className="mt-2 font-serif text-3xl leading-tight">{role.company}</h3>
              <p className="mt-1 font-medium">{role.role}</p>
              {role.clients && <p className="mt-1 text-sm text-muted">Clients: {role.clients}</p>}
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{role.summary}</p>
            </div>
            <ul className="space-y-2.5 self-center">
              {role.wins.map((w) => (
                <li key={w} className="flex gap-3 text-[15px] leading-snug">
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${DOMAIN[role.domain].dot}`} />
                  {w}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        {/* Education */}
        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-rule bg-rule">
          {EDUCATION.map((e) => (
            <div key={e.school} className="bg-card p-4">
              <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">{e.school}</p>
              <p className="mt-1 text-sm font-medium leading-snug">{e.detail}</p>
            </div>
          ))}
        </div>

        {/* Meds + Allergies */}
        <div id="chart" className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-rule bg-card">
            <div className="flex items-center justify-between border-b border-rule px-5 py-3">
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-teal font-semibold">
                Current medications · toolkit
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Indication</p>
            </div>
            <ul className="divide-y divide-rule">
              {MEDS.map((m) => (
                <li key={m.name} className="flex items-baseline justify-between gap-4 px-5 py-2.5">
                  <span className="text-[15px] font-medium">{m.name}</span>
                  <span className="shrink-0 text-right font-mono text-[11px] text-muted">{m.dose}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border-2 border-stamp-red/70 bg-card">
            <div className="flex items-center justify-between border-b border-stamp-red/30 bg-stamp-red/5 px-5 py-3">
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-stamp-red font-semibold">
                ⚠ Allergies
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">with evidence</p>
            </div>
            <ul className="divide-y divide-rule">
              {ALLERGIES.map((a) => (
                <li key={a.name} className="px-5 py-4">
                  <p className="font-semibold">{a.name}</p>
                  <p className="mt-1 text-sm text-ink-2">
                    <span className="text-muted">Reaction:</span> {a.reaction}
                  </p>
                  <p className="mt-1 text-sm">
                    <span className="text-muted">Evidence:</span>{" "}
                    {a.caseId ? (
                      <button
                        onClick={() => openCase(a.caseId!)}
                        className="font-medium text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
                      >
                        {a.evidence}
                      </button>
                    ) : (
                      <a
                        href="#calls"
                        className="font-medium text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
                      >
                        {a.evidence}
                      </a>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
