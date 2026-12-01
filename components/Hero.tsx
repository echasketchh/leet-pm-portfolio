"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Command, Heart } from "lucide-react";
import { Ekg } from "./Ekg";
import { Scramble } from "./Scramble";
import { usePortfolio } from "./PortfolioContext";
import { PROFILE, VITALS, type Vital } from "@/lib/content";

const TONE: Record<Vital["tone"], { text: string; glow: string; hex: string }> = {
  green: { text: "text-sig-green", glow: "glow-green", hex: "#46f0a8" },
  cyan: { text: "text-sig-cyan", glow: "glow-cyan", hex: "#5fd8ff" },
  amber: { text: "text-sig-amber", glow: "glow-amber", hex: "#ffc15e" },
  rose: { text: "text-sig-rose", glow: "glow-rose", hex: "#ff8fa3" },
  violet: { text: "text-sig-violet", glow: "glow-violet", hex: "#b8a2ff" },
  white: { text: "text-white", glow: "glow-white", hex: "#ffffff" },
};

const REST_BPM = 64;

function useDenverClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Denver",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function Hero() {
  const { openCase, setPaletteOpen } = usePortfolio();
  const bpmRef = useRef(REST_BPM);
  const bpmText = useRef<HTMLSpanElement>(null);
  const heartRef = useRef<HTMLSpanElement>(null);
  const clock = useDenverClock();

  // Viewer "heart rate": rises with scroll speed, settles when you stop.
  useEffect(() => {
    let lastY = window.scrollY;
    let lastT = performance.now();
    let target = REST_BPM;
    let raf = 0;
    const onScroll = () => {
      const now = performance.now();
      const v = Math.abs(window.scrollY - lastY) / Math.max(1, now - lastT); // px/ms
      lastY = window.scrollY;
      lastT = now;
      target = Math.min(148, Math.max(target, REST_BPM + v * 55));
    };
    const loop = () => {
      target += (REST_BPM - target) * 0.012;
      bpmRef.current += (target - bpmRef.current) * 0.08;
      if (bpmText.current) bpmText.current.textContent = String(Math.round(bpmRef.current));
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const onBeat = () => {
    const el = heartRef.current;
    if (!el) return;
    el.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.35)" }, { transform: "scale(1)" }],
      { duration: 260, easing: "ease-out" }
    );
  };

  return (
    <section
      id="top"
      className="on-dark relative overflow-hidden grid-monitor text-mon-text pt-[60px]"
      aria-label="Introduction"
    >
      <div className="scanlines absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(70,240,168,0.12),transparent_65%)] pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Monitor status row */}
        <div className="flex items-center justify-between gap-3 border-b border-mon-line py-3 font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-mon-dim uppercase">
          <span className="truncate">
            Bed 01 · Product · {PROFILE.location}
          </span>
          <span className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline">MT</span>
            <span className="tabular-nums text-mon-text/80" suppressHydrationWarning>
              {clock ?? "--:--:--"}
            </span>
          </span>
        </div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-8 lg:gap-12 pt-8 sm:pt-12 lg:pt-16 pb-6">
          <div>
            <p
              style={{ animationDelay: "0s" }}
              className="rise flex items-center gap-3 font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase text-sig-green"
            >
              <span className="lg:hidden relative h-9 w-9 overflow-hidden rounded-full ring-1 ring-sig-green/40">
                <Image src="/martin-headshot.jpg" alt="" fill sizes="36px" className="object-cover" />
              </span>
              <span>
                {PROFILE.name}
                <span className="text-mon-dim"> · {PROFILE.title}</span>
              </span>
            </p>

            <h1
              style={{ animationDelay: "0.1s" }}
              className="rise mt-5 font-serif text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[5.2rem] tracking-[-0.01em] text-white"
            >
              I build health tech by{" "}
              <em className="text-sig-green glow-green">sitting with the people</em> who use it.
            </h1>

            <p
              style={{ animationDelay: "0.2s" }}
              className="rise mt-5 max-w-xl text-[15px] sm:text-lg leading-relaxed text-mon-text/75"
            >
              {PROFILE.years} years in product across HealthTech, FinTech, and SaaS. I turn messy
              clinical workflows into products physicians, nurses, and care teams actually adopt —
              and I ship faster with Claude Code and agent skills every day.
            </p>

            <div
              style={{ animationDelay: "0.3s" }}
              className="rise mt-7 flex flex-wrap gap-3"
            >
              <a
                href="#triage"
                className="group inline-flex items-center gap-2 rounded-full bg-sig-green px-5 py-3 text-sm font-semibold text-[#04130d] transition hover:brightness-110"
              >
                Start triage
                <ArrowDown size={16} className="transition group-hover:translate-y-0.5" />
              </a>
              <button
                onClick={() => setPaletteOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-mon-line bg-mon-panel/60 px-5 py-3 text-sm font-medium text-mon-text transition hover:border-sig-green/50"
              >
                <Command size={15} /> Place an order
                <kbd className="ml-1 hidden sm:inline rounded border border-mon-line px-1.5 font-mono text-[10px] text-mon-dim">
                  ⌘K
                </kbd>
              </button>
            </div>
          </div>

          <Badge />
        </div>

        {/* EKG strip */}
        <div className="relative mt-2 rounded-xl border border-mon-line bg-mon-panel/50">
          <div className="flex items-center justify-between px-3 sm:px-4 pt-2 font-mono text-[10px] tracking-[0.14em] uppercase">
            <span className="text-sig-green">II · Lead</span>
            <span className="text-mon-dim">25 mm/s</span>
          </div>
          <div className="flex items-stretch">
            <Ekg bpmRef={bpmRef} onBeat={onBeat} className="h-[88px] sm:h-[120px] w-full min-w-0 flex-1" />
            <div className="flex w-[92px] sm:w-[132px] shrink-0 flex-col justify-center border-l border-mon-line px-3 sm:px-4">
              <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.14em] uppercase text-sig-green flex items-center gap-1.5">
                <span ref={heartRef} className="inline-flex">
                  <Heart size={10} fill="currentColor" />
                </span>
                Your HR
              </span>
              <span
                ref={bpmText}
                className="font-mono text-3xl sm:text-5xl font-semibold tabular-nums text-sig-green glow-green"
              >
                {REST_BPM}
              </span>
              <span className="font-mono text-[9px] text-mon-dim leading-tight">
                est. from scroll speed
              </span>
            </div>
          </div>
        </div>

        {/* Vitals */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-px overflow-hidden rounded-xl border border-mon-line bg-mon-line mb-10 sm:mb-14">
          {VITALS.map((v, i) => {
            const tone = TONE[v.tone];
            const Comp = v.caseId ? "button" : "div";
            return (
              <Comp
                key={v.id}
                {...(v.caseId
                  ? {
                      onClick: () => openCase(v.caseId!),
                      "aria-label": `${v.label}: ${v.from ? `${v.from} to ` : ""}${v.value}${v.unit ?? ""}. Open the case.`,
                    }
                  : {})}
                className="group relative bg-mon-panel p-3 sm:p-4 text-left transition hover:bg-[#0d1e1a]"
              >
                <div className={`font-mono text-[9px] sm:text-[10px] tracking-[0.14em] ${tone.text} flex items-center justify-between`}>
                  <span>{v.label}</span>
                  {v.caseId && (
                    <span className="opacity-0 group-hover:opacity-100 transition text-mon-dim">
                      OPEN ↗
                    </span>
                  )}
                </div>
                <div className={`mt-1.5 font-mono font-semibold ${tone.text} ${tone.glow} flex items-baseline gap-1.5`}>
                  {v.from && (
                    <>
                      <span className="text-base sm:text-lg opacity-50">{v.from}</span>
                      <span className="text-sm opacity-50">→</span>
                    </>
                  )}
                  <Scramble
                    text={`${v.value}${v.unit ?? ""}`}
                    delay={200 + i * 90}
                    className="text-[1.6rem] sm:text-[2rem] leading-none tabular-nums"
                  />
                </div>
                <p className="mt-2 text-[11px] sm:text-xs leading-snug text-mon-dim">{v.caption}</p>
              </Comp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Hospital staff badge — drag it, it swings back. */
function Badge() {
  const x = useMotionValue(0);
  const rotate = useSpring(useTransform(x, [-150, 150], [-14, 14]), { stiffness: 200, damping: 12 });

  return (
    <div className="hidden lg:flex flex-col items-center pt-2" aria-label="Staff badge">
      {/* lanyard */}
      <div className="h-16 w-[3px] bg-gradient-to-b from-transparent via-sig-green/40 to-sig-green/70" />
      <motion.div
        drag
        dragSnapToOrigin
        dragElastic={0.5}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 14 }}
        style={{ x, rotate, transformOrigin: "50% -60px" }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 10, delay: 0.3 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ cursor: "grabbing" }}
        className="relative w-[248px] cursor-grab select-none rounded-2xl bg-[#f6f4ee] p-4 text-ink shadow-[0_30px_80px_-20px_rgba(70,240,168,0.35)]"
      >
        <div className="mx-auto -mt-1 mb-3 h-2 w-12 rounded-full bg-ink/15" />
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase">
          <span className="font-semibold text-teal">Staff · Product</span>
          <span className="text-muted">ID 0001</span>
        </div>
        <div className="relative mt-3 aspect-square w-full overflow-hidden rounded-xl bg-paper-2">
          <Image
            src="/martin-headshot.jpg"
            alt="Martin Echavarria"
            fill
            sizes="248px"
            priority
            draggable={false}
            className="object-cover"
          />
        </div>
        <p className="mt-3 font-serif text-[1.65rem] leading-none">Martin Echavarria</p>
        <p className="mt-1 text-xs text-muted">{PROFILE.current}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="rounded bg-teal px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-white uppercase">
            All units
          </span>
          {/* barcode */}
          <div className="flex h-6 items-end gap-[2px]" aria-hidden="true">
            {[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 1, 1, 2].map((w, i) => (
              <span key={i} className="h-full bg-ink" style={{ width: w }} />
            ))}
          </div>
        </div>
        <p className="mt-2 text-center font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
          drag me
        </p>
      </motion.div>
    </div>
  );
}
