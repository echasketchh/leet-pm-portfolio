"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Reveal } from "./Reveal";
import { PATH, type PathStep } from "@/lib/content";

export function Path() {
  return (
    <section id="path" className="bg-accent-ink text-white">
      <div className="mx-auto grid max-w-5xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[14px] text-white/60">The path</p>
          <h2 className="mt-3 font-serif text-[2.4rem] leading-[1.05] tracking-[-0.015em] sm:text-[3.2rem]">
            Pre-med to product, and back to medicine.
          </h2>
        </Reveal>

        <ol>
          {PATH.map((s, i) => (
            <Step key={s.title} step={s} last={i === PATH.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Step({ step, last }: { step: PathStep; last: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <li ref={ref} className={`relative pl-9 ${last ? "" : "pb-12"}`}>
      {!last && (
        <>
          <span aria-hidden="true" className="absolute bottom-[-6px] left-[6px] top-[20px] w-px bg-white/15" />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-[-6px] left-[6px] top-[20px] w-px origin-top bg-[#8fe0c6]"
            style={{ scaleY: fill }}
          />
        </>
      )}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-[6px] h-[13px] w-[13px] rounded-full border-2 border-[#8fe0c6] ${
          last ? "bg-[#8fe0c6]" : "bg-accent-ink"
        }`}
      />
      <Reveal>
        <p className="text-[13px] text-[#8fe0c6] tnum">{step.years ?? "The start"}</p>
        <h3 className="mt-1 text-[1.5rem] font-semibold leading-tight tracking-[-0.01em]">{step.title}</h3>
        <p className="mt-1 text-[14px] text-white/55">{step.where}</p>
        <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-white/85">{step.body}</p>
        {step.wins && (
          <ul className="mt-3 space-y-1">
            {step.wins.map((w) => (
              <li key={w} className="flex gap-2.5 text-[14px] text-white/65">
                <span className="mt-[9px] h-px w-2.5 shrink-0 bg-[#8fe0c6]" />
                {w}
              </li>
            ))}
          </ul>
        )}
      </Reveal>
    </li>
  );
}
