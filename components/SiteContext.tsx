"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";

type Ctx = {
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  sourceOpen: boolean;
  setSourceOpen: (open: boolean) => void;
  goToCase: (id: string) => void;
  /** Spike the hero heart monitor (results "have a pulse"). */
  pulse: () => void;
  /** Read by the heart monitor each frame. */
  boostRef: React.MutableRefObject<number>;
};

const SiteCtx = createContext<Ctx | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [sourceOpen, setSourceOpen] = useState(false);
  const boostRef = useRef(0);

  const pulse = useCallback(() => {
    boostRef.current = Math.min(70, boostRef.current + 28);
  }, []);

  const goToCase = useCallback((id: string) => {
    document.getElementById(`case-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const value = useMemo(
    () => ({ paletteOpen, setPaletteOpen, sourceOpen, setSourceOpen, goToCase, pulse, boostRef }),
    [paletteOpen, sourceOpen, goToCase, pulse]
  );

  return (
    <SiteCtx.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SiteCtx.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteCtx);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}
