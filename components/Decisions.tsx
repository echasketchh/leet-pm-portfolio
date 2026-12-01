"use client";

import { useSite } from "./SiteContext";
import { Reveal, SectionHead } from "./Reveal";
import { DECISIONS, type Decision } from "@/lib/content";

const CALL_STYLE: Record<Decision["call"], string> = {
  "Don't build": "border-ink text-ink",
  Build: "border-accent/40 bg-accent-soft text-accent-ink",
  Buy: "border-accent/40 bg-accent-soft text-accent-ink",
  Rebuild: "border-accent/40 bg-accent-soft text-accent-ink",
};


export function Decisions() {
  const { depth } = useSite();
  return (
    <section id="decisions" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHead
          title="Build, buy, or skip"
          lede="Five product decisions, how I reached each one, and what it was worth."
        />


        {(
          <ol className="mt-10 border-t border-rule">
            {DECISIONS.map((d, i) => (
              <Reveal as="li" key={d.title}>
                <div className="grid gap-x-8 gap-y-2 border-b border-rule py-6 md:grid-cols-[40px_120px_minmax(0,1fr)_240px] md:items-baseline">
                  <span className="hidden font-mono text-[12px] text-faint tnum md:block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span
                      className={`inline-block rounded-full border px-2.5 py-0.5 text-[12px] font-semibold ${CALL_STYLE[d.call]}`}
                    >
                      {d.call}
                    </span>
                  </span>
                  <div className="min-w-0">
                    <p className="text-[16px] font-medium leading-snug text-ink">{d.title}</p>
                    <p className="mt-0.5 text-[13px] text-muted">{d.where}</p>
                    {depth === "full" && <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{d.how}</p>}
                  </div>
                  <p className="text-[15px] font-semibold leading-snug text-ink md:text-right">{d.result}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
