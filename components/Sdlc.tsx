"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check, RotateCcw } from "lucide-react";
import { Reveal } from "./Reveal";
import { SDLC } from "@/lib/content";

type Stage = (typeof SDLC)[number];

export function Sdlc() {
  const [active, setActive] = useState(3); // open on Release: the headline result
  const [chars, setChars] = useState(0);
  const [shown, setShown] = useState(0); // steps finished; > steps.length means the result line is out
  const termRef = useRef<HTMLDivElement>(null);
  const inView = useInView(termRef, { once: true, margin: "0px 0px -20% 0px" });
  const s = SDLC[active];

  const restart = (i: number) => {
    setActive(i);
    setChars(0);
    setShown(0);
  };

  // Replay: type the command, then finish one step at a time, then print the result.
  useEffect(() => {
    if (!inView) return;
    let t: ReturnType<typeof setTimeout>;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      t = setTimeout(() => {
        setChars(s.command.length);
        setShown(s.steps.length + 1);
      }, 0);
    } else if (chars < s.command.length) {
      t = setTimeout(() => setChars(chars + 1), chars === 0 ? 250 : 26);
    } else if (shown <= s.steps.length) {
      t = setTimeout(() => setShown(shown + 1), shown === 0 ? 450 : 520);
    }
    return () => clearTimeout(t);
  }, [inView, chars, shown, s]);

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
                    onClick={() => restart(i)}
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

            {/* terminal */}
            <div
              ref={termRef}
              id="sdlc-panel"
              role="tabpanel"
              aria-label={`${s.stage}: example run`}
              className="mt-8 overflow-hidden rounded-2xl border border-night-rule bg-night text-night-text shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center gap-2 border-b border-night-rule px-4 py-2.5">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </span>
                <span className="ml-2 font-mono text-[12px] text-night-muted">claude</span>
                <button
                  onClick={() => restart(active)}
                  className="ml-auto flex items-center gap-1.5 rounded-md px-2 py-1 text-[12px] text-night-muted transition hover:bg-white/5 hover:text-white"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  Replay
                </button>
              </div>

              <div className="grid px-4 py-5 font-mono text-[12.5px] leading-[1.7] sm:px-6 sm:text-[13.5px]">
                {/* reserves the finished height so the panel doesn't grow while it plays */}
                <div aria-hidden="true" className="invisible col-start-1 row-start-1">
                  <Run s={s} chars={s.command.length} shown={s.steps.length + 1} />
                </div>
                <div className="col-start-1 row-start-1">
                  <Run s={s} chars={chars} shown={shown} />
                </div>
              </div>
            </div>
            <p className="mt-3 text-[12px] text-muted">Example run. Client names and ticket details removed.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Run({ s, chars, shown }: { s: Stage; chars: number; shown: number }) {
  const typed = chars >= s.command.length;
  return (
    <>
      <p className="break-words">
        <span className="text-[#7fd3b8]">›</span> <span className="text-white">{s.command.slice(0, chars)}</span>
        {!typed && <span className="caret ml-px inline-block h-[1em] w-[7px] translate-y-[0.15em] bg-[#7fd3b8]" />}
      </p>
      {typed && (
        <ul className="mt-3 space-y-1">
          {s.steps.map((step, i) =>
            i < shown ? (
              <li key={step} className="flex gap-2.5">
                <Check size={14} className="mt-[0.3em] shrink-0 text-[#7fd3b8]" aria-hidden="true" />
                <span>{step}</span>
              </li>
            ) : i === shown ? (
              <li key={step} className="flex gap-2.5 text-night-muted">
                <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-night-muted" style={{ marginInline: 4 }} />
                <span>{step}</span>
              </li>
            ) : null,
          )}
        </ul>
      )}
      {shown > s.steps.length && (
        <div className="mt-4 border-t border-night-rule pt-3">
          <p className="text-white">→ {s.result}</p>
          {s.stat && <p className="mt-1 text-[1.15em] font-semibold text-[#7fd3b8]">{s.stat}</p>}
        </div>
      )}
    </>
  );
}
