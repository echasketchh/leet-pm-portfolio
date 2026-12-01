"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Command } from "lucide-react";
import { usePortfolio } from "./PortfolioContext";
import { PROFILE } from "@/lib/content";

export const NAV = [
  { id: "triage", label: "Triage" },
  { id: "cases", label: "Cases" },
  { id: "calls", label: "Judgment" },
  { id: "ai", label: "AI" },
  { id: "history", label: "History" },
  { id: "contact", label: "Contact" },
];

export function TopBar() {
  const { setPaletteOpen } = usePortfolio();
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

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
    <header className="on-dark fixed inset-x-0 top-0 z-40 border-b border-mon-line bg-mon-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-[52px] max-w-6xl items-center gap-3 px-4 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-2.5" aria-label="Back to top">
          <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full ring-1 ring-sig-green/40">
            <Image src="/martin-headshot.jpg" alt="" fill sizes="28px" className="object-cover" />
          </span>
          <span className="truncate font-mono text-[11px] font-semibold tracking-[0.12em] text-mon-text">
            {PROFILE.lastFirst}
          </span>
        </a>

        <span className="hidden md:inline-flex items-center gap-2 rounded-full border border-mon-line px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase text-mon-dim">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-sig-green" />
          Accepting consults
        </span>

        <nav className="ml-auto hidden lg:flex items-center gap-1" aria-label="Sections">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`rounded-md px-2.5 py-1.5 font-mono text-[11px] tracking-[0.1em] uppercase transition ${
                active === n.id ? "bg-sig-green/10 text-sig-green" : "text-mon-dim hover:text-mon-text"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <button
          onClick={() => setPaletteOpen(true)}
          className="ml-auto lg:ml-2 inline-flex shrink-0 items-center gap-2 rounded-md border border-mon-line bg-mon-panel px-2.5 py-1.5 font-mono text-[11px] tracking-[0.1em] uppercase text-mon-text transition hover:border-sig-green/50"
          aria-label="Open orders menu"
        >
          <Command size={13} />
          <span>Orders</span>
        </button>
      </div>
    </header>
  );
}
