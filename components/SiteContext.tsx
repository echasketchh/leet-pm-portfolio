"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";

export type Depth = "brief" | "standard" | "full";

export const DEPTHS: { id: Depth; label: string; param: string; hint: string }[] = [
  { id: "brief", label: "30 sec", param: "30s", hint: "Headlines and outcomes only" },
  { id: "standard", label: "3 min", param: "3m", hint: "Case studies and key decisions" },
  { id: "full", label: "Full", param: "full", hint: "Everything, including the reasoning" },
];

type Ctx = {
  depth: Depth;
  setDepth: (d: Depth) => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  goToCase: (id: string) => void;
};

const SiteCtx = createContext<Ctx | null>(null);
const KEY = "me-portfolio-depth";

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [depth, setDepthState] = useState<Depth>("standard");
  const [paletteOpen, setPaletteOpen] = useState(false);

  // ?read=30s|3m|full wins (shareable link), then the viewer's last choice.
  useEffect(() => {
    let initial: Depth | null = null;
    const param = new URLSearchParams(window.location.search).get("read");
    const fromParam = DEPTHS.find((d) => d.param === param)?.id;
    if (fromParam) initial = fromParam;
    else {
      try {
        const saved = window.localStorage.getItem(KEY) as Depth | null;
        if (saved && DEPTHS.some((d) => d.id === saved)) initial = saved;
      } catch {}
    }
    if (initial && initial !== "standard") {
      const id = initial;
      requestAnimationFrame(() => setDepthState(id));
    }
  }, []);

  // Changing depth adds or removes content above the reader. Keep whatever they
  // were looking at pinned in place instead of letting the page jump.
  const setDepth = useCallback((d: Depth) => {
    // Pin the deepest element under the header; fall back to its section if that
    // element doesn't exist at the new depth.
    const deep = findAnchor();
    const anchors = [deep, deep?.closest("section") ?? null].filter(Boolean) as HTMLElement[];
    const before = anchors.map((a) => a.getBoundingClientRect().top);
    setDepthState(d);
    try {
      window.localStorage.setItem(KEY, d);
    } catch {}
    if (anchors.length) {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const i = anchors.findIndex((a) => a.isConnected);
          if (i < 0) return;
          // If only the section survived and we were inside it, land at its top.
          const target = i > 0 && before[i] < 64 ? 64 : before[i];
          const delta = anchors[i].getBoundingClientRect().top - target;
          if (Math.abs(delta) > 1) window.scrollBy({ top: delta, behavior: "instant" as ScrollBehavior });
        })
      );
    }
  }, []);

  const goToCase = useCallback((id: string) => {
    setDepthState((d) => (d === "brief" ? "standard" : d));
    // Wait until the case exists at the new depth, then scroll to it.
    const started = performance.now();
    const tryScroll = () => {
      const el = document.getElementById(`case-${id}`);
      if (el && el.tagName === "ARTICLE") {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (performance.now() - started < 1500) {
        requestAnimationFrame(tryScroll);
      }
    };
    requestAnimationFrame(tryScroll);
  }, []);

  const value = useMemo(
    () => ({ depth, setDepth, paletteOpen, setPaletteOpen, goToCase }),
    [depth, setDepth, paletteOpen, goToCase]
  );
  return (
    <SiteCtx.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SiteCtx.Provider>
  );
}

function findAnchor(): HTMLElement | null {
  const header = 64;
  const candidates = document.querySelectorAll<HTMLElement>("main section, main article, main li[id]");
  let best: HTMLElement | null = null;
  for (const el of candidates) {
    const r = el.getBoundingClientRect();
    if (r.bottom > header && r.top <= header + 8) best = el; // deepest element crossing the top edge
  }
  return best;
}

export function useSite() {
  const ctx = useContext(SiteCtx);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}
