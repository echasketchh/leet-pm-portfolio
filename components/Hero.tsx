"use client";

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { DepthControl } from "./DepthControl";
import { PROFILE, RECENT_WORK } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-14" aria-label="Introduction">
      {/* soft color fields so the page doesn't open on a flat sheet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent-soft blur-3xl sm:h-[680px] sm:w-[680px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 top-72 h-[420px] w-[420px] rounded-full bg-[#f3e3d6] opacity-70 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          <div className="min-w-0">
            <p className="rise flex items-center gap-3 text-[14px] text-muted">
              <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-accent-soft lg:hidden">
                <Image src="/martin-headshot.jpg" alt="" fill sizes="40px" className="object-cover mix-blend-multiply" />
              </span>
              <span>
                {PROFILE.name} <span className="text-faint">·</span>{" "}
                <span className="whitespace-nowrap">Product leader, health tech</span>
              </span>
            </p>

            <h1
              className="rise mt-6 font-serif text-[2.7rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[4.2rem] lg:text-[5.2rem]"
              style={{ animationDelay: "0.08s" }}
            >
              I was going to be a doctor.{" "}
              <span className="text-accent">Now I build software for them.</span>
            </h1>

            <p
              className="rise mt-7 max-w-xl text-[17px] leading-relaxed text-ink-2 sm:text-lg"
              style={{ animationDelay: "0.16s" }}
            >
              {PROFILE.years} years in product, most recently in health tech. I work with physicians,
              nurses, and care teams to ship products they adopt, and I use Claude Code every day to do
              it faster.
            </p>

            <div
              className="rise mt-8 flex flex-wrap items-center gap-x-5 gap-y-4"
              style={{ animationDelay: "0.24s" }}
            >
              <a
                href="#story"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-white transition hover:bg-accent-ink"
              >
                Why health tech
                <ArrowDown size={15} className="transition group-hover:translate-y-0.5" />
              </a>
              <span className="flex flex-wrap items-center gap-3">
                <span className="text-[13px] text-muted">Reading time</span>
                <DepthControl id="hero" />
              </span>
            </div>
          </div>

          <figure className="rise hidden lg:block" style={{ animationDelay: "0.2s" }}>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-accent-soft shadow-[0_40px_80px_-40px_rgba(10,107,87,0.45)]">
              <Image
                src="/martin-headshot.jpg"
                alt="Martin Echavarria"
                fill
                priority
                sizes="300px"
                className="object-cover mix-blend-multiply"
              />
            </div>
            <figcaption className="mt-3 text-[13px] text-muted">{PROFILE.location}</figcaption>
          </figure>
        </div>

        <div
          className="rise mt-14 flex flex-col gap-3 border-t border-rule pt-6 sm:flex-row sm:items-baseline sm:gap-8"
          style={{ animationDelay: "0.32s" }}
        >
          <span className="shrink-0 text-[13px] text-muted">Recent work with</span>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {RECENT_WORK.map((w) => (
              <li key={w} className="font-serif text-[1.35rem] leading-none text-ink-2 sm:text-[1.5rem]">
                {w}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
