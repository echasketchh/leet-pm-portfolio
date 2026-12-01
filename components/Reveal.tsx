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
  title,
  lede,
  dark = false,
}: {
  title: React.ReactNode;
  lede?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <Reveal className="max-w-3xl">
      <h2
        className={`font-serif text-[2.25rem] leading-[1.05] tracking-[-0.015em] sm:text-5xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p className={`mt-4 max-w-2xl text-[16px] leading-relaxed ${dark ? "text-night-text/75" : "text-ink-2"}`}>
          {lede}
        </p>
      )}
    </Reveal>
  );
}
