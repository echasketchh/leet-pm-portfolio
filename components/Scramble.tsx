"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

/** Monitor-style "boot": digits flicker, then settle on the real value. */
export function Scramble({
  text,
  className,
  duration = 650,
  delay = 0,
}: {
  text: string;
  className?: string;
  duration?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const t = (now - start) / duration;
      if (t >= 1) {
        setOut(text);
        return;
      }
      if (t > 0) {
        const settled = Math.floor(text.length * t);
        setOut(
          text
            .split("")
            .map((ch, i) =>
              i < settled || !/[0-9]/.test(ch) ? ch : String(Math.floor(Math.random() * 10))
            )
            .join("")
        );
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, text, duration, delay]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
