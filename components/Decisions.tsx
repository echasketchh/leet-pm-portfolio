"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { SectionLabel } from "./SectionLabel";
import { DECISIONS, type Decision } from "@/lib/content";

const OPTIONS: Decision["verdict"][] = ["BUILD", "BUY", "DON'T BUILD", "REBUILD"];

const STAMP: Record<Decision["verdict"], string> = {
  "DON'T BUILD": "text-stamp-red border-stamp-red",
  BUILD: "text-teal border-teal",
  BUY: "text-stamp-blue border-stamp-blue",
  REBUILD: "text-[#9a5b00] border-[#9a5b00]",
};

export function Decisions() {
  const [picks, setPicks] = useState<Record<number, Decision["verdict"]>>({});
  const answered = Object.keys(picks).length;
  const matched = Object.entries(picks).filter(([i, v]) => DECISIONS[Number(i)].verdict === v).length;

  return (
    <section id="calls" className="grid-paper border-b border-rule">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <SectionLabel index="03" label="Judgment calls" />
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.05] tracking-[-0.01em]">
              Some of my best work <em className="text-stamp-red">never got built.</em>
            </h2>
            <p className="mt-4 text-ink-2 leading-relaxed">
              Make the call yourself on five real decisions — then see what I recommended, how I
              tested it, and what it was worth.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-rule bg-card px-4 py-3" aria-live="polite">
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted">Your calls</p>
              <p className="font-mono text-xl font-semibold tabular-nums">
                {matched}/{answered || 0}
                <span className="ml-1 text-sm font-normal text-muted">matched</span>
              </p>
            </div>
            {answered > 0 && (
              <button
                onClick={() => setPicks({})}
                className="ml-2 rounded-full border border-rule p-2 text-muted hover:text-ink"
                aria-label="Reset your calls"
              >
                <RotateCcw size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DECISIONS.map((d, i) => (
            <DecisionCard
              key={d.title}
              d={d}
              n={i + 1}
              pick={picks[i]}
              onPick={(v) => setPicks((p) => ({ ...p, [i]: v }))}
            />
          ))}
          <div className="flex flex-col justify-center rounded-2xl border border-dashed border-rule p-6 text-ink-2">
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted">Pattern</p>
            <p className="mt-2 font-serif text-2xl leading-tight text-ink">
              Test the riskiest assumption before you spend the engineering.
            </p>
            <p className="mt-3 text-sm leading-relaxed">
              A pilot, a survey, or a vendor bake-off costs weeks. The wrong build costs quarters.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function DecisionCard({
  d,
  n,
  pick,
  onPick,
}: {
  d: Decision;
  n: number;
  pick?: Decision["verdict"];
  onPick: (v: Decision["verdict"]) => void;
}) {
  const revealed = !!pick;
  const right = pick === d.verdict;

  return (
    <article className="relative flex flex-col overflow-hidden rounded-2xl border border-rule bg-card p-5 sm:p-6">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
        <span>Order #{String(n).padStart(2, "0")}</span>
        <span>{d.where}</span>
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-snug">{d.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{d.prompt}</p>

      <AnimatePresence mode="wait" initial={false}>
        {!revealed ? (
          <motion.div
            key="ask"
            exit={{ opacity: 0, y: -6 }}
            className="mt-5 grid grid-cols-2 gap-2"
            role="group"
            aria-label={`Your call on ${d.title}`}
          >
            {OPTIONS.map((o) => (
              <button
                key={o}
                onClick={() => onPick(o)}
                className="rounded-lg border border-rule bg-paper px-3 py-2.5 font-mono text-[11px] font-semibold tracking-[0.1em] text-ink-2 transition hover:border-ink hover:bg-ink hover:text-white"
              >
                {o}
              </button>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="answer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-5 flex flex-1 flex-col"
          >
            <div className="flex items-center gap-3">
              <motion.span
                initial={{ scale: 2.2, rotate: -18, opacity: 0 }}
                animate={{ scale: 1, rotate: -6, opacity: 1 }}
                transition={{ type: "spring", stiffness: 380, damping: 16 }}
                className={`inline-block rounded-md border-[3px] px-3 py-1 font-mono text-sm font-black tracking-[0.14em] ${STAMP[d.verdict]}`}
              >
                {d.verdict}
              </motion.span>
              <span className={`text-xs font-medium ${right ? "text-teal" : "text-muted"}`}>
                {right ? "✓ Same call I made" : `You said ${pick}`}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-2">{d.how}</p>
            <p className="mt-auto pt-4 font-mono text-[13px] font-semibold text-ink">→ {d.result}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
