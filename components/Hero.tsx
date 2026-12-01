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
              <p className="text-[14px] leading-snug text-muted">
                {PROFILE.title} <span className="text-faint">·</span>{" "}
                <span className="whitespace-nowrap">{PROFILE.location}</span>
              </p>
            </div>

            <h1
              className="rise mt-6 font-serif text-[2.75rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[4rem] lg:text-[5rem]"
              style={{ animationDelay: "0.08s" }}
            >
              I build health tech by sitting with the people who use it.
            </h1>

            <p
              className="rise mt-7 max-w-2xl text-[17px] leading-relaxed text-ink-2 sm:text-lg"
              style={{ animationDelay: "0.16s" }}
            >
              Product leader with {PROFILE.years} years across health tech, fintech, and SaaS.
              Most of my recent work is with physicians, nurses, and care teams: a 0→1 telehealth
              platform, oncology patient messaging, and a SMART on FHIR integration with an EHR. I use
              Claude Code every day.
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
                  <span className="font-serif text-[1.85rem] leading-none tracking-[-0.02em] text-ink tnum min-[400px]:text-[2.1rem] sm:text-[2.6rem]">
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
