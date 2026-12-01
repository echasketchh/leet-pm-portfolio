"use client";

import { motion } from "framer-motion";
import { DEPTHS, useSite } from "./SiteContext";

export function DepthControl({
  id,
  size = "md",
  tone = "light",
}: {
  id: string;
  size?: "sm" | "md";
  tone?: "light" | "dark";
}) {
  const { depth, setDepth } = useSite();
  const sm = size === "sm";
  return (
    <div
      role="radiogroup"
      aria-label="Reading depth"
      onKeyDown={(e) => {
        const i = DEPTHS.findIndex((d) => d.id === depth);
        const next =
          e.key === "ArrowRight" || e.key === "ArrowDown"
            ? Math.min(DEPTHS.length - 1, i + 1)
            : e.key === "ArrowLeft" || e.key === "ArrowUp"
              ? Math.max(0, i - 1)
              : -1;
        if (next < 0) return;
        e.preventDefault();
        setDepth(DEPTHS[next].id);
        const btns = e.currentTarget.querySelectorAll<HTMLButtonElement>("[role=radio]");
        requestAnimationFrame(() => btns[next]?.focus());
      }}
      className={`relative inline-flex rounded-full p-[3px] ${
        tone === "dark" ? "bg-white/10" : "bg-ink/[0.06]"
      }`}
    >
      {DEPTHS.map((d) => {
        const on = depth === d.id;
        return (
          <button
            key={d.id}
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            title={d.hint}
            onClick={() => setDepth(d.id)}
            className={`relative z-10 rounded-full font-medium transition-colors tnum ${
              sm ? "px-2.5 py-1 text-[12px]" : "px-4 py-1.5 text-[13px]"
            } ${on ? "text-white" : tone === "dark" ? "text-white/60 hover:text-white" : "text-ink-2 hover:text-ink"}`}
          >
            {on && (
              <motion.span
                layoutId={`depth-pill-${id}`}
                className="absolute inset-0 -z-10 rounded-full bg-ink"
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
            {d.label}
          </button>
        );
      })}
    </div>
  );
}
