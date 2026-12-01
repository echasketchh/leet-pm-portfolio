"use client";

import { motion } from "framer-motion";

/** Fade up on first view. Vertical only — horizontal offsets cause mobile overflow. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const M = as === "li" ? motion.li : motion.div;
  return (
    <M
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </M>
  );
}

export function SectionHead({
  index,
  kicker,
  title,
  lede,
  dark = false,
}: {
  index: string;
  kicker: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <Reveal className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-end md:gap-12">
      <div>
        <p
          className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] ${
            dark ? "text-night-muted" : "text-muted"
          }`}
        >
          <span className={dark ? "text-[#7fd3b8]" : "text-accent"}>{index}</span>
          <span className={`h-px w-6 ${dark ? "bg-night-rule" : "bg-rule-2"}`} />
          {kicker}
        </p>
        <h2
          className={`mt-4 font-serif text-[2.4rem] leading-[1.04] tracking-[-0.015em] sm:text-5xl ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
      </div>
      {lede && (
        <p className={`text-[15px] leading-relaxed sm:text-base ${dark ? "text-night-text/75" : "text-ink-2"}`}>
          {lede}
        </p>
      )}
    </Reveal>
  );
}
