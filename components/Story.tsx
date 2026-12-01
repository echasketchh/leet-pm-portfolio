"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Reveal } from "./Reveal";
import { STORY } from "@/lib/content";

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-accent-ink text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 h-[460px] w-[460px] rounded-full bg-[#0f8a70] opacity-40 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[14px] text-white/60">Why health tech</p>
          <h2 className="mt-4 font-serif text-[2.5rem] leading-[1.04] tracking-[-0.015em] sm:text-[3.4rem]">
            It started with my grandfather.
          </h2>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-white/75">
            I took the long way from pre-med to product. Engineering, consulting, and fintech taught me
            how to fix systems. Health tech is where I want to use that.
          </p>
        </Reveal>

        <ol className="relative">
          {STORY.map((s, i) => (
            <StoryItem key={s.title} item={s} i={i} last={i === STORY.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function StoryItem({ item, i, last }: { item: (typeof STORY)[number]; i: number; last: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <li ref={ref} className={`relative pl-10 ${last ? "" : "pb-14"}`}>
      {!last && (
        <>
          <span aria-hidden="true" className="absolute bottom-[-6px] left-[7px] top-[21px] w-px bg-white/15" />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-[-6px] left-[7px] top-[21px] w-px origin-top bg-[#8fe0c6]"
            style={{ scaleY: fill }}
          />
        </>
      )}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-[6px] h-[15px] w-[15px] rounded-full border-2 border-[#8fe0c6] ${
          last ? "bg-[#8fe0c6]" : "bg-accent-ink"
        }`}
      />
      <Reveal delay={i * 0.05}>
        <p className="text-[13px] text-[#8fe0c6]">{item.when}</p>
        <h3 className="mt-1 font-serif text-[2rem] leading-tight sm:text-[2.4rem]">{item.title}</h3>
        <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-white/80 sm:text-[17px]">{item.body}</p>
      </Reveal>
    </li>
  );
}
