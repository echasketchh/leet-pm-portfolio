"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { SDLC } from "@/lib/content";

export function Sdlc() {
  const [active, setActive] = useState(3); // open on Release: the headline result
  const s = SDLC[active];

  return (
    <section id="ai" className="border-t border-rule bg-surface">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <h2 className="font-serif text-[2.4rem] leading-[1.05] tracking-[-0.015em] sm:text-5xl">
            My product process, as code.
          </h2>
          <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-ink-2">
            I built Claude Code skills for each stage of delivery, then trained a ~10-person product and design
            team to use them.
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-12">
            {/* stage rail */}
            <div className="relative h-[62px]" role="tablist" aria-label="Delivery stages">
              <div aria-hidden="true" className="absolute left-[15px] right-[15px] top-[15px] h-px bg-rule-2">
                <motion.div
                  className="h-px bg-accent"
                  animate={{ width: `${(active / (SDLC.length - 1)) * 100}%` }}
                  transition={{ type: "spring", stiffness: 260, damping: 32 }}
                />
              </div>
              {SDLC.map((x, i) => {
                const on = i === active;
                const done = i <= active;
                const first = i === 0;
                const last = i === SDLC.length - 1;
                return (
                  <button
                    key={x.stage}
                    role="tab"
                    aria-selected={on}
                    aria-controls="sdlc-panel"
                    onClick={() => setActive(i)}
                    className={`group absolute top-0 flex flex-col gap-2 ${first ? "items-start" : last ? "items-end" : "items-center"}`}
                    style={{
                      left: `calc(15.5px + (100% - 31px) * ${i / (SDLC.length - 1)})`,
                      transform: `translateX(${first ? "-15.5px" : last ? "calc(-100% + 15.5px)" : "-50%"})`,
                    }}
                  >
                    <span
                      className={`flex h-[31px] w-[31px] items-center justify-center rounded-full border text-[12px] font-semibold tnum transition-colors ${
                        on
                          ? "border-accent bg-accent text-white"
                          : done
                            ? "border-accent bg-surface text-accent"
                            : "border-rule-2 bg-surface text-muted group-hover:border-ink"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className={`whitespace-nowrap text-[12px] font-medium sm:text-[14px] ${on ? "text-ink" : "text-muted group-hover:text-ink"}`}>
                      {x.stage}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* detail */}
            <div id="sdlc-panel" role="tabpanel" className="mt-8 min-h-[168px] rounded-2xl border border-rule bg-bg p-6 sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={s.skill}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end"
                >
                  <div>
                    <p className="text-[13px] text-muted">{s.stage}</p>
                    <p className="mt-1 text-[1.5rem] font-semibold tracking-[-0.01em]">{s.skill}</p>
                    <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-2">{s.what}</p>
                  </div>
                  {s.stat && (
                    <p className="text-[1.6rem] font-semibold leading-tight text-accent tnum sm:text-right">{s.stat}</p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
