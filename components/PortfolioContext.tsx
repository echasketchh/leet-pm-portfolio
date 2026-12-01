"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { CASES } from "@/lib/content";

type Ctx = {
  activeCase: string;
  openCase: (id: string, opts?: { scroll?: boolean }) => void;
  setActiveCase: (id: string) => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
};

const PortfolioCtx = createContext<Ctx | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [activeCase, setActiveCase] = useState(CASES[0].id);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openCase = useCallback((id: string, opts?: { scroll?: boolean }) => {
    setActiveCase(id);
    if (opts?.scroll !== false) {
      requestAnimationFrame(() => {
        document.getElementById("cases")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, []);

  const value = useMemo(
    () => ({ activeCase, openCase, setActiveCase, paletteOpen, setPaletteOpen }),
    [activeCase, openCase, paletteOpen]
  );

  return <PortfolioCtx.Provider value={value}>{children}</PortfolioCtx.Provider>;
}

export function usePortfolio() {
  const ctx = useContext(PortfolioCtx);
  if (!ctx) throw new Error("usePortfolio must be used inside PortfolioProvider");
  return ctx;
}
