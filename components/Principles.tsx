"use client";

import { ArrowUpRight } from "lucide-react";
import { useSite } from "./SiteContext";
import { Reveal, SectionHead } from "./Reveal";
import { PRINCIPLES } from "@/lib/content";

export function Principles() {
  const { depth, goToCase } = useSite();
  if (depth === "brief") return null;
  return (
    <section id="principles" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHead
          index="05"
          kicker="Operating principles"
          title="How I work, with receipts."
          lede="Every principle here points back to a result on this page."
        />
        <ol className="mt-10 border-t border-rule">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.title}>
              <div className="grid gap-x-8 gap-y-2 border-b border-rule py-6 md:grid-cols-[40px_minmax(0,1.1fr)_minmax(0,1fr)] md:items-baseline">
                <span className="font-mono text-[12px] text-accent tnum">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <p className="font-serif text-[1.6rem] leading-[1.15] text-ink sm:text-[1.85rem]">{p.title}</p>
                  {depth === "full" && <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{p.body}</p>}
                </div>
                {p.caseId ? (
                  <button
                    onClick={() => goToCase(p.caseId!)}
                    className="group inline-flex items-start gap-1.5 text-left text-[14px] text-ink-2 hover:text-accent md:justify-self-end md:text-right"
                  >
                    {p.evidence}
                    <ArrowUpRight size={14} className="mt-0.5 shrink-0 text-faint group-hover:text-accent" />
                  </button>
                ) : (
                  <a
                    href={`#${p.anchor}`}
                    className="group inline-flex items-start gap-1.5 text-[14px] text-ink-2 hover:text-accent md:justify-self-end md:text-right"
                  >
                    {p.evidence}
                    <ArrowUpRight size={14} className="mt-0.5 shrink-0 text-faint group-hover:text-accent" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
