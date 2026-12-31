"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { Code2, Search } from "lucide-react";
import { useSite } from "./SiteContext";
import { PROFILE } from "@/lib/content";

export const NAV = [
  { id: "path", label: "Path" },
  { id: "work", label: "Work" },
  { id: "ai", label: "AI" },
  { id: "contact", label: "Contact" },
];

export function TopBar() {
  const { setPaletteOpen, setSourceOpen } = useSite();
  // Section links are plain fragments on the home page (keeps any ?utm query without a reload).
  const home = usePathname() === "/";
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
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-3 px-4 sm:px-6">
        <a
          href={home ? "#top" : "/"}
          className="min-w-0 shrink whitespace-nowrap py-2 text-[15px] font-semibold tracking-[-0.01em]"
        >
          <span className="min-[420px]:hidden">Martin E.</span>
          <span className="hidden min-[420px]:inline">{PROFILE.name}</span>
          <span className="sr-only">, {home ? "back to top" : "home"}</span>
        </a>

        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Sections">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`${home ? "" : "/"}#${n.id}`}
              className="rounded-md px-2.5 py-1.5 text-[13px] text-ink-2 transition-colors hover:text-ink"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => setSourceOpen(true)}
            className="hidden h-8 items-center gap-1.5 rounded-full px-3 text-[13px] text-ink-2 transition-colors hover:bg-ink/[0.06] hover:text-ink sm:flex"
            aria-label="View source of this page as FHIR"
          >
            <Code2 size={15} /> View source
          </button>
          <button
            onClick={() => setSourceOpen(true)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-ink/[0.06] hover:text-ink sm:hidden"
            aria-label="View source of this page as FHIR"
          >
            <Code2 size={16} />
          </button>
          <button
            onClick={() => setPaletteOpen(true)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-ink/[0.06] hover:text-ink"
            aria-label="Search the site"
          >
            <Search size={16} />
          </button>
          <a
            href={PROFILE.cal}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 shrink-0 rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-medium text-white transition hover:bg-accent-ink"
          >
            Book a call
          </a>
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
