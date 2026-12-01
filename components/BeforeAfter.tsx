"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import type { Metric } from "@/lib/content";

/** Before | After toggle. Flips to "after" the first time it scrolls into view.
 *  Values swap rather than count, so nothing implies a straight-line change between the two. */
export function BeforeAfter({ metrics, onChange }: { metrics: Metric[]; onChange?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [after, setAfter] = useState(false);
  const touched = useRef(false);

  useEffect(() => {
    if (!inView || touched.current) return;
    const t = setTimeout(() => !touched.current && setAfter(true), 500);
    return () => clearTimeout(t);
  }, [inView]);

  const pick = (v: boolean) => {
    touched.current = true;
    if (v !== after) onChange?.();
    setAfter(v);
  };

  return (
    <div ref={ref}>
      <div className="inline-flex rounded-full border border-rule bg-bg p-0.5" role="radiogroup" aria-label="Show results">
        {(["Before", "After"] as const).map((label) => {
          const on = (label === "After") === after;
          return (
            <button
              key={label}
              role="radio"
              aria-checked={on}
              onClick={() => pick(label === "After")}
              className={`rounded-full px-3.5 py-1 text-[13px] font-medium transition-colors ${
                on ? "bg-ink text-bg" : "text-muted hover:text-ink"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 space-y-5">
        {metrics.map((m) => {
          const v = after ? m.after : m.before;
          const pos = (x: number) => ((x - m.min) / (m.max - m.min)) * 100;
          const zero = m.min < 0 ? pos(0) : 0;
          const left = Math.min(zero, pos(v));
          const width = Math.abs(pos(v) - zero);
          return (
            <div key={m.label}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[13px] text-muted">{m.label}</span>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={String(after)}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className={`text-[1.6rem] font-semibold leading-none tnum ${after ? "text-ink" : "text-muted"}`}
                  >
                    {m.format(v)}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="relative mt-2.5 h-2.5 overflow-hidden rounded-full bg-ink/[0.07]">
                {m.min < 0 && <span className="absolute inset-y-0 w-px bg-ink/30" style={{ left: `${zero}%` }} />}
                <motion.span
                  className={`absolute inset-y-0 rounded-full ${after ? "bg-accent" : "bg-ink/25"}`}
                  initial={false}
                  animate={{ left: `${left}%`, width: `${width}%` }}
                  transition={{ type: "spring", stiffness: 320, damping: 34 }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ShareBar({ from, to }: { from: number; to: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[13px] text-muted">Share of annual revenue</span>
        <span className="text-[1.6rem] font-semibold leading-none text-ink tnum">
          {from}–{to}%
        </span>
      </div>
      <div className="relative mt-2.5 h-2.5 overflow-hidden rounded-full bg-ink/[0.07]">
        <span className="absolute inset-y-0 left-0 rounded-full bg-accent" style={{ width: `${from}%` }} />
        <span className="absolute inset-y-0 bg-accent/40" style={{ left: `${from}%`, width: `${to - from}%` }} />
      </div>
      <p className="mt-3 text-[13px] text-ink-2">Retained against a major competitor.</p>
    </div>
  );
}
