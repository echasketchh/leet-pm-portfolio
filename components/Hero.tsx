"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useSite } from "./SiteContext";
import { DepthControl } from "./DepthControl";
import { GLANCE, PROFILE } from "@/lib/content";

export function Hero() {
  const { goToCase } = useSite();

  return (
    <section id="top" className="relative pt-14" aria-label="Introduction">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 sm:pt-20 sm:pb-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-16">
          <div className="min-w-0">
            <div className="rise flex items-center gap-3">
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-rule lg:hidden">
                <Image src="/martin-headshot.jpg" alt="" fill sizes="44px" className="object-cover" />
              </span>
              <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-muted">
                {PROFILE.title} <span className="text-faint">·</span> {PROFILE.location}
              </p>
            </div>

            <h1
              className="rise mt-6 font-serif text-[2.75rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[4rem] lg:text-[5rem]"
              style={{ animationDelay: "0.08s" }}
            >
              I build health tech by sitting with the people who use it.
            </h1>

            {/* Signal: one heartbeat, then a flat line — drawn once. */}
            <div className="mt-7 flex h-10 items-center" aria-hidden="true">
              <span className="grow-x h-[1.5px] w-8 shrink-0 bg-accent sm:w-24" />
              <svg width="96" height="40" viewBox="0 0 96 40" className="shrink-0 overflow-visible">
                <path
                  d="M0 20 h8 l7 -5 l7 5 h8 l4 5 l7 -29 l7 35 l5 -11 h13 l10 -6 l11 6 h9"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  pathLength={1}
                  className="draw"
                />
              </svg>
              <span className="grow-x grow-x-late h-[1.5px] min-w-0 flex-1 bg-accent" />
            </div>

            <p
              className="rise mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-2 sm:text-lg"
              style={{ animationDelay: "0.16s" }}
            >
              {PROFILE.years} years in product across HealthTech, FinTech, and SaaS. I translate complex
              clinical workflows into products that physicians, nurses, and care teams adopt — from a
              0→1 telehealth platform to SMART on FHIR integrations — and I use Claude Code daily to
              move faster with engineering, design, and GTM.
            </p>

            <div
              className="rise mt-8 flex flex-wrap items-center gap-x-4 gap-y-3"
              style={{ animationDelay: "0.24s" }}
            >
              <span className="text-sm text-muted">How much time do you have?</span>
              <DepthControl id="hero" />
            </div>
          </div>

          <figure className="rise hidden lg:block" style={{ animationDelay: "0.2s" }}>
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-rule">
              <Image
                src="/martin-headshot.jpg"
                alt="Martin Echavarria"
                fill
                priority
                sizes="240px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[13px] leading-snug text-muted">
              {PROFILE.current}
            </figcaption>
          </figure>
        </div>

        {/* At a glance */}
        <div
          className="rise mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rule bg-rule md:grid-cols-3"
          style={{ animationDelay: "0.32s" }}
        >
          {GLANCE.map((g) => {
            const inner = (
              <>
                <span className="flex items-start justify-between gap-2">
                  <span className="font-serif text-[2.1rem] leading-none tracking-[-0.02em] text-ink tnum sm:text-[2.6rem]">
                    {g.value}
                  </span>
                  {g.caseId && (
                    <ArrowUpRight
                      size={16}
                      className="mt-1 shrink-0 text-faint transition-colors group-hover:text-accent"
                    />
                  )}
                </span>
                <span className="mt-2 block text-[14px] font-medium text-ink">{g.label}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-muted">{g.caption}</span>
              </>
            );
            const cls = "group block bg-bg p-4 text-left sm:p-6";
            return g.caseId ? (
              <button key={g.label} onClick={() => goToCase(g.caseId!)} className={`${cls} transition-colors hover:bg-surface`}>
                {inner}
              </button>
            ) : (
              <div key={g.label} className={cls}>
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
