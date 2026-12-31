"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { MotionConfig } from "framer-motion";

type Ctx = {
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  sourceOpen: boolean;
  setSourceOpen: (open: boolean) => void;
  /** Scroll to a section of this page, or open it on the home page. */
  goToSection: (id: string) => void;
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
  const router = useRouter();

  const pulse = useCallback(() => {
    boostRef.current = Math.min(70, boostRef.current + 28);
  }, []);

  const goToSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      else router.push(`/#${id}`);
    },
    [router]
  );

  const value = useMemo(
    () => ({ paletteOpen, setPaletteOpen, sourceOpen, setSourceOpen, goToSection, pulse, boostRef }),
    [paletteOpen, sourceOpen, goToSection, pulse]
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
