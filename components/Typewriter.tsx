"use client";

import { useEffect, useState } from "react";

/** Types a line, holds it, erases it, moves to the next. Reserves space for the longest line. */
export function Typewriter({ lines, className }: { lines: string[]; className?: string }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(lines[0].length);
  const [phase, setPhase] = useState<"hold" | "erase" | "type">("hold");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const line = lines[i];
    let t: ReturnType<typeof setTimeout>;
    if (phase === "hold") t = setTimeout(() => setPhase("erase"), i === 0 ? 2600 : 2200);
    else if (phase === "erase") {
      // erase back to the shared "Now I " prefix
      const keep = 6;
      if (n > keep) t = setTimeout(() => setN(n - 1), 22);
      else {
        const next = (i + 1) % lines.length;
        t = setTimeout(() => {
          setI(next);
          setPhase("type");
        }, 250);
      }
    } else {
      if (n < line.length) t = setTimeout(() => setN(n + 1), 42);
      else t = setTimeout(() => setPhase("hold"), 0);
    }
    return () => clearTimeout(t);
  }, [i, n, phase, lines]);

  const longest = lines.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <span className={`grid ${className ?? ""}`} aria-hidden="true">
      <span className="invisible col-start-1 row-start-1">{longest}</span>
      <span className="col-start-1 row-start-1">
        {lines[i].slice(0, n)}
        <span className="caret ml-[2px] inline-block h-[0.85em] w-[3px] translate-y-[0.1em] bg-current align-baseline" />
      </span>
    </span>
  );
}
