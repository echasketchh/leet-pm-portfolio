"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw, Sparkles } from "lucide-react";
import { SectionLabel } from "./SectionLabel";
import { RELEASE_PIPELINE, SKILLS_BUILT } from "@/lib/content";

export function AiLab() {
  const [step, setStep] = useState(-1); // -1 idle, 0..n-1 running, n done
  const [runs, setRuns] = useState(0);
  const n = RELEASE_PIPELINE.length;

  const run = () => {
    setStep(0);
    setRuns((r) => r + 1);
  };

  useEffect(() => {
    if (step < 0 || step >= n) return;
    const t = setTimeout(() => setStep((s) => s + 1), step === n - 1 ? 900 : 650);
    return () => clearTimeout(t);
  }, [step, n]);

  const done = step >= n;

  return (
    <section id="ai" className="on-dark relative overflow-hidden grid-monitor text-mon-text border-b border-mon-line">
      <div className="scanlines absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <SectionLabel index="04" label="AI lab" dark />
        <div className="mt-4 grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.05] tracking-[-0.01em] text-white">
            Agent skills, <em className="text-sig-green glow-green">not AI slop.</em>
          </h2>
          <p className="text-mon-text/75 leading-relaxed">
            I use Claude Code every day — and I make the whole team faster, not just me. I build
            reusable agent skills for the artifacts PMs rewrite every week, then teach the team to
            use and improve them.
          </p>
        </div>

        <motion.div
          onViewportEnter={() => {
            if (runs === 0) run();
          }}
          viewport={{ once: true, margin: "-20%" }}
          className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_1fr]"
        >
          {/* Terminal */}
          <div className="overflow-hidden rounded-2xl border border-mon-line bg-[#030807] shadow-[0_30px_80px_-30px_rgba(70,240,168,0.25)]">
            <div className="flex items-center gap-2 border-b border-mon-line px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-[11px] text-mon-dim">weekly-release-notes · routine</span>
              <button
                onClick={run}
                className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-mon-line px-2 py-1 font-mono text-[10px] tracking-[0.1em] uppercase text-mon-dim hover:text-sig-green hover:border-sig-green/50"
              >
                {done ? <RotateCcw size={11} /> : <Play size={11} />}
                {done ? "Re-run" : "Run"}
              </button>
            </div>
            <div className="p-4 sm:p-5 font-mono text-[12px] sm:text-[13px] leading-7" aria-live="polite">
              <p className="text-mon-dim">
                <span className="text-sig-green">$</span> claude /release-notes
              </p>
              {RELEASE_PIPELINE.map((p, i) => {
                const state = step > i ? "done" : step === i ? "run" : "wait";
                return (
                  <div key={p.step} className="flex items-center gap-2">
                    <span
                      className={
                        state === "done" ? "text-sig-green" : state === "run" ? "text-sig-amber blink" : "text-mon-line"
                      }
                    >
                      ●
                    </span>
                    <span className={state === "wait" ? "text-mon-dim/50" : "text-mon-text"}>{p.step}</span>
                    <span className="hidden sm:inline flex-1 overflow-hidden whitespace-nowrap text-mon-line">
                      {" ......................................................"}
                    </span>
                    <span
                      className={`ml-auto sm:ml-0 shrink-0 text-[11px] ${
                        state === "done" ? "text-mon-dim" : state === "run" ? "text-sig-amber" : "text-transparent"
                      }`}
                    >
                      {state === "done" ? p.detail : state === "run" ? "running" : "-"}
                    </span>
                  </div>
                );
              })}
              <p className={`mt-2 transition ${done ? "text-sig-green glow-green" : "text-transparent"}`}>
                ✓ highlights ready for review
              </p>
            </div>

            {/* Before / after */}
            <div className="border-t border-mon-line px-4 sm:px-5 py-4 space-y-3">
              <Bar label="Before · manual" value="3–5 hrs / week" pct={100} tone="bg-sig-rose" go={runs > 0} />
              <Bar label="After · Claude Code routine" value="5-min review" pct={2.5} tone="bg-sig-green" go={done} />
              <p className="pt-1 font-mono text-[10px] leading-relaxed text-mon-dim">
                A replay of the real workflow&apos;s steps. Release content is client-confidential, so no
                output is shown.
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className="grid gap-3">
            {SKILLS_BUILT.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-xl border border-mon-line bg-mon-panel/70 p-4 sm:p-5"
              >
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-sig-green">
                  <Sparkles size={13} /> skill · {s.name}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-mon-text/80">{s.what}</p>
              </motion.div>
            ))}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-mon-line bg-mon-panel/70 p-4">
                <p className="font-mono text-2xl font-semibold text-sig-cyan glow-cyan">~10</p>
                <p className="mt-1 text-xs text-mon-dim">PMs & designers trained</p>
              </div>
              <div className="rounded-xl border border-mon-line bg-mon-panel/70 p-4">
                <p className="font-mono text-2xl font-semibold text-sig-amber glow-amber">Monthly</p>
                <p className="mt-1 text-xs text-mon-dim">trainings + skill feedback loops</p>
              </div>
            </div>
          </div>
        </motion.div>

        <p className="mt-10 max-w-3xl border-l-2 border-sig-green/50 pl-4 text-sm leading-relaxed text-mon-text/70">
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-sig-green block mb-1">
            Colophon
          </span>
          This site was built with Claude Code, working from my resumes and notes. Every metric on
          it was checked against those sources — nothing is invented or rounded up.
        </p>
      </div>
    </section>
  );
}

function Bar({ label, value, pct, tone, go }: { label: string; value: string; pct: number; tone: string; go: boolean }) {
  return (
    <div>
      <div className="flex justify-between font-mono text-[11px]">
        <span className="text-mon-dim">{label}</span>
        <span className="text-mon-text">{value}</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-mon-line/60">
        <motion.div
          className={`h-full rounded-full ${tone}`}
          initial={{ width: 0 }}
          animate={{ width: go ? `${Math.max(pct, 1.5)}%` : 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
