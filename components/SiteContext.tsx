"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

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

  const setDepth = useCallback((d: Depth) => {
    setDepthState(d);
    try {
      window.localStorage.setItem(KEY, d);
    } catch {}
  }, []);

  const goToCase = useCallback(
    (id: string) => {
      setDepthState((d) => (d === "brief" ? "standard" : d));
      // wait for the case to render at the new depth
      setTimeout(() => {
        document.getElementById(`case-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    },
    []
  );

  const value = useMemo(
    () => ({ depth, setDepth, paletteOpen, setPaletteOpen, goToCase }),
    [depth, setDepth, paletteOpen, goToCase]
  );
  return <SiteCtx.Provider value={value}>{children}</SiteCtx.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteCtx);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}

/** Render children only at the given reading depths. */
export function At({ depths, children }: { depths: Depth[]; children: React.ReactNode }) {
  const { depth } = useSite();
  return depths.includes(depth) ? <>{children}</> : null;
}
