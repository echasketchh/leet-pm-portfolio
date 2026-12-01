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

const SUMMARY = [
  { value: "$5M+", label: "engineering avoided by piloting first" },
  { value: "3–6 mo", label: "build avoided with a pricing survey" },
  { value: "$20M", label: "revenue uplift forecast from a buy decision" },
];

export function Decisions() {
  const { depth } = useSite();
  return (
    <section id="decisions" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHead
          index="02"
          kicker="Decision log"
          title="Some of my most valuable calls were not to build."
          lede="Build, buy, rebuild, or walk away. The call is often worth more than the code."
        />

        <Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-3">
            {SUMMARY.map((s) => (
              <div key={s.label} className="bg-bg px-5 py-5">
                <p className="font-serif text-[2.2rem] leading-none text-ink tnum">{s.value}</p>
                <p className="mt-2 text-[13px] text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {depth !== "brief" && (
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
