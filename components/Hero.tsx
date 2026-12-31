"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowUpRight, Heart } from "lucide-react";
import { Ekg } from "./Ekg";
import { Typewriter } from "./Typewriter";
import { useSite } from "./SiteContext";
import { CHART, HEADLINES, PROFILE } from "@/lib/content";

const REST = 64;

export function Hero() {
  return (
    <section id="top" className="pt-14" aria-label="Introduction">
      <div className="mx-auto max-w-5xl px-4 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-24">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-16">
          <div className="min-w-0">
            <p className="rise flex items-center gap-3 text-[16px] text-ink-2 sm:text-[18px]">
              <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-accent-soft lg:hidden">
                <Image src="/martin-headshot.jpg" alt="" fill sizes="36px" className="object-cover mix-blend-multiply" />
              </span>
              <span>
                <strong className="font-semibold text-ink">{PROFILE.name}</strong> · Health tech product leader
              </span>
            </p>

            <h1
              className="rise mt-6 font-serif text-[2.6rem] leading-[1.04] tracking-[-0.02em] text-ink sm:text-[4rem] lg:text-[4.6rem]"
              style={{ animationDelay: "0.08s" }}
            >
              I was going to be a doctor.{" "}
              <span className="sr-only">{HEADLINES[0]}</span>
              <Typewriter lines={HEADLINES} className="text-accent" />
            </h1>

            <dl
              className="rise mt-7 max-w-xl divide-y divide-rule-2 border-y border-rule-2"
              style={{ animationDelay: "0.16s" }}
            >
              {CHART.map((row, i) => (
                <div key={row.label} className="grid gap-x-4 gap-y-0.5 py-3 sm:grid-cols-[104px_minmax(0,1fr)]">
                  <dt className="text-[14px] font-medium leading-relaxed text-accent sm:leading-[1.75]">{row.label}</dt>
                  <dd
                    className={`text-[17px] leading-relaxed ${
                      i === CHART.length - 1 ? "font-semibold text-ink" : "text-ink-2"
                    }`}
                  >
                    {row.text}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.24s" }}>
              <a
                href={PROFILE.cal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-white transition hover:bg-accent-ink"
              >
                Book a call <ArrowUpRight size={15} />
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-rule-2 px-5 py-3 text-[14px] font-medium text-ink transition hover:border-ink"
              >
                See the work
              </a>
            </div>
          </div>

          <figure className="rise hidden lg:block" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              <div aria-hidden="true" className="absolute -bottom-3 -right-3 h-full w-full rounded-[18px] bg-accent" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-accent-soft">
                <Image
                  src="/martin-headshot.jpg"
                  alt="Martin Echavarria"
                  fill
                  priority
                  sizes="220px"
                  className="object-cover mix-blend-multiply"
                />
              </div>
            </div>
            <figcaption className="mt-6 text-[13px] text-muted">{PROFILE.location}</figcaption>
          </figure>
        </div>

        <HeartMonitor />
      </div>
    </section>
  );
}

function HeartMonitor() {
  const { boostRef } = useSite();
  const bpmRef = useRef(REST);
  const textRef = useRef<HTMLSpanElement>(null);
  const heartRef = useRef<HTMLSpanElement>(null);

  // Heart rate rises with scroll speed and when you hover a result; it settles at rest.
  useEffect(() => {
    let lastY = window.scrollY;
    let lastT = performance.now();
    let target = REST;
    let raf = 0;
    const onScroll = () => {
      const now = performance.now();
      const v = Math.abs(window.scrollY - lastY) / Math.max(1, now - lastT);
      lastY = window.scrollY;
      lastT = now;
      target = Math.min(150, Math.max(target, REST + v * 55));
    };
    const loop = () => {
      if (boostRef.current > 0) {
        target = Math.min(150, Math.max(target, REST + boostRef.current));
        boostRef.current *= 0.96;
        if (boostRef.current < 0.5) boostRef.current = 0;
      }
      target += (REST - target) * 0.012;
      bpmRef.current += (target - bpmRef.current) * 0.08;
      if (textRef.current) textRef.current.textContent = String(Math.round(bpmRef.current));
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [boostRef]);

  const onBeat = () => {
    heartRef.current?.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.3)" }, { transform: "scale(1)" }],
      { duration: 240, easing: "ease-out" }
    );
  };

  return (
    <div
      className="rise mt-14 flex items-stretch overflow-hidden rounded-2xl border border-rule bg-surface"
      style={{ animationDelay: "0.32s" }}
      role="group"
      aria-label="Your heart rate, estimated from how fast you scroll"
    >
      <Ekg
        bpmRef={bpmRef}
        onBeat={onBeat}
        color="#0a6b57"
        className="h-[84px] min-w-0 flex-1 sm:h-[104px]"
      />
      <div className="flex w-[130px] shrink-0 flex-col justify-center border-l border-rule px-3.5 py-3 sm:w-[150px] sm:px-4">
        <span className="flex items-center gap-1.5 whitespace-nowrap text-[12px] text-muted">
          <span ref={heartRef} className="inline-flex text-accent">
            <Heart size={11} fill="currentColor" />
          </span>
          Your heart rate
        </span>
        <span className="mt-0.5 flex items-baseline gap-1">
          <span ref={textRef} className="text-[2rem] font-semibold leading-none text-ink tnum sm:text-[2.4rem]">
            {REST}
          </span>
          <span className="text-[12px] text-muted">bpm</span>
        </span>
        <span className="mt-1 text-[11px] leading-tight text-faint">from scroll speed</span>
      </div>
    </div>
  );
}
