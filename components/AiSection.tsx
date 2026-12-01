"use client";

import { motion } from "framer-motion";
import { useSite } from "./SiteContext";
import { Reveal, SectionHead } from "./Reveal";
import { ChartView } from "./Charts";
import { CASES, RELEASE_PIPELINE, SKILLS_BUILT } from "@/lib/content";

const aiChart = CASES.find((c) => c.id === "ai")!.chart;

export function AiSection() {
  const { depth } = useSite();
  return (
    <section id="ai" className="bg-night text-night-text">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHead
          dark
          index="03"
          kicker="How I work with AI"
          title="Agent skills, not AI slop."
          lede="I use Claude Code every day, and I build shared agent skills so the whole product team moves faster — not just me."
        />

        {depth !== "brief" && (
          <>
            <Reveal>
              <div className="mt-12 rounded-2xl border border-night-rule bg-night-2 p-5 sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-night-muted">
                  Weekly release-notes routine · Claude Code
                </p>
                <Pipeline />
                <div className="mt-8 border-t border-night-rule pt-6">
                  <ChartView chart={aiChart} dark />
                </div>
              </div>
            </Reveal>

            <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-night-rule bg-night-rule md:grid-cols-3">
              {SKILLS_BUILT.map((s) => (
                <div key={s.name} className="bg-night p-5 sm:p-6">
                  <p className="text-[15px] font-semibold text-white">{s.name}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-night-text/70">{s.what}</p>
                </div>
              ))}
            </div>

            {depth === "full" && (
              <p className="mt-6 text-[14px] leading-relaxed text-night-text/70">
                Rolled out to a ~10-person product and design team with monthly trainings and feedback
                loops, so the skills keep improving with use.
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}

function Pipeline() {
  const n = RELEASE_PIPELINE.length;
  return (
    <div className="relative mt-6">
      {/* desktop: horizontal */}
      <div className="relative hidden md:block">
        <div className="absolute left-[10%] right-[10%] top-[7px] h-px bg-night-rule" />
        <motion.div
          className="absolute top-[7px] left-[10%] h-px origin-left bg-[#7fd3b8]"
          style={{ width: "80%" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 2.4, ease: "easeInOut" }}
        />
        <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {RELEASE_PIPELINE.map((p, i) => (
            <li key={p.step} className="flex flex-col items-center text-center">
              <motion.span
                className="h-[15px] w-[15px] rounded-full border-2 border-[#7fd3b8] bg-night-2"
                initial={{ backgroundColor: "#151c19" }}
                whileInView={{ backgroundColor: "#7fd3b8" }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ delay: 0.2 + (i / (n - 1)) * 2.2, duration: 0.2 }}
              />
              <span className="mt-3 text-[14px] font-medium text-white">{p.step}</span>
              <span className="mt-0.5 text-[12px] text-night-muted">{p.detail}</span>
            </li>
          ))}
        </ol>
      </div>
      {/* mobile: vertical */}
      <ol className="relative space-y-4 md:hidden">
        <span className="absolute bottom-2 left-[7px] top-2 w-px bg-night-rule" />
        {RELEASE_PIPELINE.map((p) => (
          <li key={p.step} className="relative flex items-baseline gap-4 pl-0">
            <span className="relative z-10 mt-1 h-[15px] w-[15px] shrink-0 translate-y-[3px] rounded-full border-2 border-[#7fd3b8] bg-night-2" />
            <span className="min-w-0">
              <span className="text-[15px] font-medium text-white">{p.step}</span>
              <span className="ml-2 text-[13px] text-night-muted">{p.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
