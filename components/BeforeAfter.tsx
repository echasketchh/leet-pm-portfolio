"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import type { Metric } from "@/lib/content";

/** Drag from "before" to "after". Animates to "after" the first time it scrolls into view. */
export function BeforeAfter({ metrics, onChange }: { metrics: Metric[]; onChange?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [t, setT] = useState(0);
  const touched = useRef(false);

  useEffect(() => {
    if (!inView || touched.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c = animate(0, 100, {
      duration: reduce ? 0 : 1.4,
      delay: reduce ? 0 : 0.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => !touched.current && setT(v),
    });
    return () => c.stop();
  }, [inView]);

  return (
    <div ref={ref}>
      <div className="space-y-5">
        {metrics.map((m) => {
          const v = m.before + (m.after - m.before) * (t / 100);
          const pos = (x: number) => ((x - m.min) / (m.max - m.min)) * 100;
          const zero = m.min < 0 ? pos(0) : 0;
          const left = Math.min(zero, pos(v));
          const width = Math.abs(pos(v) - zero);
          return (
            <div key={m.label}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[13px] text-muted">{m.label}</span>
                <span className="text-[1.6rem] font-semibold leading-none text-ink tnum">{m.format(v)}</span>
              </div>
              <div className="relative mt-2.5 h-2.5 overflow-hidden rounded-full bg-ink/[0.07]">
                {m.min < 0 && <span className="absolute inset-y-0 w-px bg-ink/30" style={{ left: `${zero}%` }} />}
                <span
                  className="absolute inset-y-0 rounded-full bg-accent"
                  style={{ left: `${left}%`, width: `${width}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-3">
        <span className="text-[12px] text-muted">Before</span>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(t)}
          onChange={(e) => {
            touched.current = true;
            setT(Number(e.target.value));
            onChange?.();
          }}
          aria-label="Drag between before and after"
          className="h-6 min-w-0 flex-1 cursor-ew-resize accent-[var(--accent)]"
        />
        <span className="text-[12px] text-muted">After</span>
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
