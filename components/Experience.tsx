"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSite } from "./SiteContext";
import { Reveal, SectionHead } from "./Reveal";
import { ArrowUpRight } from "lucide-react";
import { CASES, EDUCATION, ROLES, TOOLKIT, type Role } from "@/lib/content";

const START = 2016;
const END = 2027;
const SPAN = END - START;
const YEARS = Array.from({ length: SPAN }, (_, i) => START + i);

const DOMAIN: Record<Role["domain"], string> = {
  "Health tech": "bg-accent",
  FinTech: "bg-[#5b6f8f]",
  Enterprise: "bg-[#8c7d62]",
  Manufacturing: "bg-[#9aa19d]",
};

export function Experience() {
  const { depth } = useSite();
  const [sel, setSel] = useState(ROLES[0].id);
  const role = ROLES.find((r) => r.id === sel)!;

  return (
    <section id="experience" className="border-t border-rule bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHead
          title="Experience"
          lede="Chemical engineering at BASF, consulting at Accenture and Propeller, fintech at The Savings Group, and health tech since 2024."
        />

        {/* Strip chart */}
        <Reveal>
          <div className="mt-10 rounded-xl border border-rule bg-bg p-3 sm:p-5">
            <div className="flex flex-wrap gap-x-4 gap-y-1 pb-3 text-[12px] text-muted">
              {Object.entries(DOMAIN).map(([k, c]) => (
                <span key={k} className="inline-flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${c}`} /> {k}
                </span>
              ))}
            </div>
            <div className="relative">
              <div className="pointer-events-none absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${SPAN}, 1fr)` }}>
                {YEARS.map((y) => (
                  <div key={y} className="border-l border-dashed border-rule" />
                ))}
              </div>
              <div className="relative space-y-1.5 py-1" role="tablist" aria-label="Roles over time">
                {ROLES.map((r) => {
                  const left = ((r.start - START) / SPAN) * 100;
                  const width = ((r.end - r.start) / SPAN) * 100;
                  const on = r.id === sel;
                  return (
                    <button
                      key={r.id}
                      role="tab"
                      aria-selected={on}
                      onClick={() => setSel(r.id)}
                      onMouseEnter={() => setSel(r.id)}
                      className="relative block h-9 w-full text-left"
                      aria-label={`${r.company}, ${r.role}, ${r.start} to ${r.present ? "present" : Math.floor(r.end)}`}
                    >
                      <span
                        className={`absolute top-0 h-full rounded-[5px] transition-opacity ${DOMAIN[r.domain]} ${
                          on ? "opacity-100 ring-2 ring-ink ring-offset-2 ring-offset-bg" : "opacity-70 hover:opacity-100"
                        }`}
                        style={{ left: `${left}%`, width: `${width}%` }}
                      >
                      </span>
                      <span
                        className={`absolute top-0 flex h-full items-center whitespace-nowrap text-[11px] font-semibold sm:text-[12px] ${
                          on ? "text-ink" : "text-ink-2"
                        }`}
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
            <div className="mt-2 grid font-mono text-[9px] text-faint sm:text-[10px]" style={{ gridTemplateColumns: `repeat(${SPAN}, 1fr)` }}>
              {YEARS.map((y) => (
                <span key={y} className="pl-1">
                  <span className="sm:hidden">’{String(y).slice(2)}</span>
                  <span className="hidden sm:inline">{y}</span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {depth === "full" ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {ROLES.map((r) => (
              <RoleCard key={r.id} r={r} />
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-4"
            >
              <RoleCard r={role} compact={depth === "brief"} />
            </motion.div>
          </AnimatePresence>
        )}

        <Reveal>
          <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-rule bg-rule lg:grid-cols-4">
            {EDUCATION.map((e) => (
              <div key={e.school} className="bg-bg p-4">
                <dt className="text-[12px] text-muted">{e.school}</dt>
                <dd className="mt-1 text-[14px] font-medium leading-snug">{e.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {depth === "full" && (
          <Reveal>
            <div className="mt-10">
              <p className="text-[15px] font-semibold text-ink">Toolkit</p>
              <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
                {TOOLKIT.map((t) => (
                  <div key={t.group}>
                    <dt className="text-[13px] font-semibold text-ink">{t.group}</dt>
                    <dd className="mt-1.5 text-[14px] leading-relaxed text-ink-2">{t.items.join(" · ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function RoleCard({ r, compact = false }: { r: Role; compact?: boolean }) {
  const { goToCase } = useSite();
  return (
    <div className="grid gap-5 rounded-xl border border-rule bg-bg p-5 sm:p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div>
        <p className="text-[13px] text-muted tnum">
          {r.start} – {r.present ? "Present" : Math.floor(r.end)} · {r.domain}
        </p>
        <h3 className="mt-2 font-serif text-[1.9rem] leading-tight">{r.company}</h3>
        <p className="mt-0.5 text-[15px] font-medium">{r.role}</p>
        {r.clients && <p className="mt-1 text-[13px] text-muted">Clients: {r.clients}</p>}
        {!compact && <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{r.summary}</p>}
      </div>
      {r.caseIds ? (
        <div className="self-center">
          <p className="text-[13px] text-muted">Case studies from this role</p>
          <ul className="mt-2 space-y-1.5">
            {r.caseIds.map((id) => {
              const c = CASES.find((x) => x.id === id)!;
              return (
                <li key={id}>
                  <button
                    onClick={() => goToCase(id)}
                    className="group inline-flex items-start gap-1.5 text-left text-[15px] leading-snug text-ink hover:text-accent"
                  >
                    {c.title}
                    <ArrowUpRight size={15} className="mt-0.5 shrink-0 text-faint group-hover:text-accent" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <ul className="space-y-2.5 self-center">
          {(compact ? r.wins.slice(0, 2) : r.wins).map((w) => (
            <li key={w} className="flex gap-3 text-[15px] leading-snug">
              <span className="mt-[9px] h-px w-3 shrink-0 bg-accent" />
              {w}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
