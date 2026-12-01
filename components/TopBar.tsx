"use client";

import { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Search } from "lucide-react";
import { useSite } from "./SiteContext";
import { DepthControl } from "./DepthControl";
import { PROFILE } from "@/lib/content";

export const NAV = [
  { id: "story", label: "Story" },
  { id: "work", label: "Work" },
  { id: "decisions", label: "Decisions" },
  { id: "ai", label: "AI" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function TopBar() {
  const { setPaletteOpen } = useSite();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setPaletteOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-rule bg-bg/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <a
          href="#top"
          className="min-w-0 shrink whitespace-nowrap text-[15px] font-semibold tracking-[-0.01em]"
          aria-label={`${PROFILE.name}, back to top`}
        >
          <span className="min-[420px]:hidden">Martin E.</span>
          <span className="hidden min-[420px]:inline">{PROFILE.name}</span>
        </a>

        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Sections">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="rounded-md px-2.5 py-1.5 text-[13px] text-ink-2 transition-colors hover:text-ink"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden text-[12px] text-muted md:inline">
            Read in
          </span>
          <div className="hidden sm:block">
            <DepthControl id="bar" size="sm" />
          </div>
          <div className="sm:hidden">
            <DepthControl id="bar-m" size="sm" />
          </div>
          <button
            onClick={() => setPaletteOpen(true)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-ink/[0.06] hover:text-ink"
            aria-label="Search the site"
          >
            <Search size={16} />
          </button>
        </div>
      </div>
      <motion.div
        className="absolute bottom-[-1px] left-0 h-px w-full origin-left bg-accent"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
    </header>
  );
}
