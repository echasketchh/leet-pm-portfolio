"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { usePortfolio } from "./PortfolioContext";
import { SectionLabel } from "./SectionLabel";
import { CASES, type CaseFile } from "@/lib/content";

const SOAP_META = [
  { key: "s", letter: "S", name: "Subjective", ask: "What I heard" },
  { key: "o", letter: "O", name: "Objective", ask: "What I observed" },
  { key: "a", letter: "A", name: "Assessment", ask: "What I concluded" },
  { key: "p", letter: "P", name: "Plan", ask: "What shipped" },
] as const;

export function Cases() {
  const { activeCase, setActiveCase } = usePortfolio();
  const idx = Math.max(0, CASES.findIndex((c) => c.id === activeCase));
  const c = CASES[idx];
  const tabsRef = useRef<HTMLDivElement>(null);

  const step = (d: number) => setActiveCase(CASES[(idx + d + CASES.length) % CASES.length].id);

  // keep the active mobile tab visible
  useEffect(() => {
    const el = tabsRef.current?.querySelector<HTMLElement>(`[data-case="${activeCase}"]`);
    if (!el || !tabsRef.current) return;
    const parent = tabsRef.current;
    if (parent.scrollWidth <= parent.clientWidth) return;
    const left =
      parent.scrollLeft + el.getBoundingClientRect().left - parent.getBoundingClientRect().left - 16;
    parent.scrollTo({ left, behavior: "smooth" });
  }, [activeCase]);

  return (
    <section id="cases" className="bg-paper-2/60 border-b border-rule">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <SectionLabel index="02" label="Case files" />
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.05] tracking-[-0.01em] max-w-2xl">
            Written up like a clinician would: <em className="text-teal">SOAP notes.</em>
          </h2>
          <p className="max-w-sm text-sm text-ink-2 leading-relaxed">
            Subjective, Objective, Assessment, Plan — the same structure care teams use to think
            through a patient. It&apos;s also how I think through a product problem.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[250px_1fr]">
          {/* Case list */}
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Case files"
            className="no-scrollbar -mx-4 flex snap-x gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault();
                step(1);
              } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault();
                step(-1);
              }
            }}
          >
            {CASES.map((cc) => {
              const on = cc.id === c.id;
              return (
                <button
                  key={cc.id}
                  data-case={cc.id}
                  role="tab"
                  aria-selected={on}
                  aria-controls="case-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActiveCase(cc.id)}
                  className={`relative shrink-0 snap-start rounded-xl border px-3.5 py-3 text-left transition w-[220px] lg:w-auto ${
                    on
                      ? "border-ink bg-ink text-white"
                      : "border-rule bg-card text-ink hover:border-ink/40"
                  }`}
                >
                  <span className={`block font-mono text-[10px] tracking-[0.14em] ${on ? "text-sig-green" : "text-muted"}`}>
                    {cc.code}
                  </span>
                  <span className="mt-1 block text-sm font-medium leading-snug">{cc.client.split(" · ")[0]}</span>
                  <span className={`mt-0.5 block text-xs ${on ? "text-white/60" : "text-muted"}`}>
                    {cc.outcomes[0].value} {cc.outcomes[0].label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Case panel */}
          <div id="case-panel" role="tabpanel" aria-live="polite" className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.article
                key={c.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="overflow-hidden rounded-2xl border border-rule bg-card shadow-[0_24px_60px_-30px_rgba(21,23,26,0.25)]"
              >
                <CaseBody c={c} />
                <div className="flex items-center justify-between border-t border-rule bg-paper/60 px-4 sm:px-6 py-3">
                  <button
                    onClick={() => step(-1)}
                    className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-muted hover:text-ink"
                  >
                    <ArrowLeft size={14} /> Prev
                  </button>
                  <span className="font-mono text-[11px] text-muted tabular-nums">
                    {idx + 1} / {CASES.length}
                  </span>
                  <button
                    onClick={() => step(1)}
                    className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-muted hover:text-ink"
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseBody({ c }: { c: CaseFile }) {
  return (
    <>
      {/* Chart header */}
      <header className="border-b border-rule px-4 sm:px-6 pt-5 pb-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-muted">
          <span className="text-teal font-semibold">{c.code}</span>
          <span>{c.client}</span>
          <span className="hidden sm:inline">Role: {c.role}</span>
        </div>
        <h3 className="mt-3 font-serif text-[1.9rem] sm:text-[2.4rem] leading-[1.05]">{c.title}</h3>
        <p className="mt-2 text-sm text-ink-2">{c.context}</p>
        <p className="mt-1 text-sm text-muted sm:hidden">Role: {c.role}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-teal-soft px-2.5 py-1 text-xs font-medium text-teal">
            <span className="opacity-70">Competency ·</span> {c.ability}
          </span>
          {c.domain.map((d) => (
            <span key={d} className="rounded-full border border-rule px-2.5 py-1 text-xs text-ink-2">
              {d}
            </span>
          ))}
        </div>
      </header>

      {/* Outcomes */}
      <div
        className={`grid ${c.outcomes.length === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"} border-b border-rule bg-ink text-white`}
      >
        {c.outcomes.map((o, i) => {
          const four = c.outcomes.length === 4;
          const borders = four
            ? `${i % 2 === 1 ? "border-l" : ""} ${i > 0 ? "sm:border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""}`
            : i > 0
              ? "border-l"
              : "";
          return (
            <motion.div
              key={o.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07 }}
              className={`border-white/10 px-3 sm:px-6 py-4 ${borders}`}
            >
              <p className="font-mono text-xl sm:text-3xl font-semibold text-sig-green glow-green tabular-nums">
                {o.value}
              </p>
              <p className="mt-1 text-[11px] sm:text-xs leading-snug text-white/60">{o.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* SOAP */}
      <div className="grid sm:grid-cols-2">
        {SOAP_META.map((m, i) => (
          <motion.section
            key={m.key}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 + i * 0.08 }}
            className={`px-4 sm:px-6 py-5 border-rule ${i > 0 ? "border-t" : ""} ${i === 1 ? "sm:border-t-0 sm:border-l" : ""} ${i === 3 ? "sm:border-l" : ""}`}
            aria-label={m.name}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink font-serif text-xl text-sig-green">
                {m.letter}
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted">{m.name}</p>
                <p className="text-sm font-semibold">{m.ask}</p>
              </div>
            </div>
            {m.key === "p" ? (
              <ul className="mt-3 space-y-2">
                {c.soap.p.map((item, j) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + j * 0.08 }}
                    className="flex gap-2.5 text-[15px] leading-snug text-ink-2"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-teal text-white">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{c.soap[m.key]}</p>
            )}
          </motion.section>
        ))}
      </div>

      {(c.note || c.id === "ai") && (
        <div className="border-t border-dashed border-rule bg-paper/50 px-4 sm:px-6 py-4 text-sm text-ink-2">
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-teal mr-2">Addendum</span>
          {c.id === "ai" ? (
            <>
              Watch the release-notes routine run in{" "}
              <a href="#ai" className="underline decoration-teal underline-offset-4 hover:text-teal">
                the AI lab ↓
              </a>
            </>
          ) : (
            c.note
          )}
        </div>
      )}
    </>
  );
}
