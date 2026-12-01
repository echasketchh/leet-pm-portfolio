"use client";

import { motion } from "framer-motion";
import type { Chart } from "@/lib/content";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEW = { once: true, margin: "0px 0px -10% 0px" } as const;

export function ChartView({ chart, dark = false }: { chart: Chart; dark?: boolean }) {
  if (chart.kind === "share") return <Share chart={chart} />;
  if (chart.kind === "bars") return <Bars chart={chart} dark={dark} />;
  return <Slopes chart={chart} />;
}

function Title({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`font-mono text-[10px] uppercase tracking-[0.14em] ${dark ? "text-night-muted" : "text-muted"}`}>
      {children}
    </p>
  );
}

function Share({ chart }: { chart: Extract<Chart, { kind: "share" }> }) {
  return (
    <div>
      <Title>{chart.title}</Title>
      <div className="relative mt-4 h-9 overflow-hidden rounded-md bg-ink/[0.06]">
        <motion.div
          className="absolute inset-y-0 left-0 bg-accent"
          initial={{ width: 0 }}
          whileInView={{ width: `${chart.from}%` }}
          viewport={VIEW}
          transition={{ duration: 1, ease: EASE }}
        />
        <motion.div
          className="absolute inset-y-0 bg-accent/45"
          style={{
            left: `${chart.from}%`,
            backgroundImage:
              "repeating-linear-gradient(135deg, rgba(255,255,255,.35) 0 4px, transparent 4px 8px)",
          }}
          initial={{ width: 0 }}
          whileInView={{ width: `${chart.to - chart.from}%` }}
          viewport={VIEW}
          transition={{ duration: 0.6, delay: 0.9, ease: EASE }}
        />
        <span
          className="absolute inset-y-0 flex items-center text-[13px] font-semibold text-accent tnum"
          style={{ left: `calc(${chart.to}% + 10px)` }}
        >
          {chart.from}–{chart.to}%
        </span>
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-faint tnum">
        <span>0%</span>
        <span>100% of annual revenue</span>
      </div>
      <p className="mt-3 text-[13px] text-ink-2">{chart.note}</p>
    </div>
  );
}

function Bars({ chart, dark }: { chart: Extract<Chart, { kind: "bars" }>; dark?: boolean }) {
  const max = Math.max(...chart.rows.map((r) => r.range?.[1] ?? r.value));
  return (
    <div>
      <Title dark={dark}>{chart.title}</Title>
      <div className="mt-4 space-y-3">
        {chart.rows.map((r, i) => {
          const solid = ((r.range?.[0] ?? r.value) / max) * 100;
          const band = r.range ? ((r.range[1] - r.range[0]) / max) * 100 : 0;
          return (
            <div key={r.label} className="grid grid-cols-[84px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[96px_minmax(0,1fr)]">
              <span className={`text-[13px] ${dark ? "text-night-text/80" : "text-ink-2"}`}>{r.label}</span>
              <div className="flex min-w-0 items-center gap-2.5">
                <div className={`relative h-7 min-w-0 flex-1 overflow-hidden rounded-md ${dark ? "bg-white/[0.06]" : "bg-ink/[0.05]"}`}>
                  <motion.div
                    className={`absolute inset-y-0 left-0 rounded-md ${
                      r.accent ? "bg-accent" : dark ? "bg-white/30" : "bg-ink/25"
                    }`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.max(solid, 1.2)}%` }}
                    viewport={VIEW}
                    transition={{ duration: 0.9, delay: i * 0.15, ease: EASE }}
                  />
                  {band > 0 && (
                    <motion.div
                      className={`absolute inset-y-0 ${dark ? "bg-white/15" : "bg-ink/10"}`}
                      style={{
                        left: `${solid}%`,
                        backgroundImage:
                          "repeating-linear-gradient(135deg, rgba(127,127,127,.25) 0 3px, transparent 3px 7px)",
                      }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${band}%` }}
                      viewport={VIEW}
                      transition={{ duration: 0.5, delay: 0.8, ease: EASE }}
                    />
                  )}
                </div>
                <span
                  className={`w-[88px] shrink-0 text-right text-[13px] font-semibold tnum ${
                    r.accent ? (dark ? "text-[#7fd3b8]" : "text-accent") : dark ? "text-night-text" : "text-ink"
                  }`}
                >
                  {r.display}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      {chart.note && <p className="mt-3 text-[13px] text-ink-2">{chart.note}</p>}
    </div>
  );
}

function Slopes({ chart }: { chart: Extract<Chart, { kind: "slopes" }> }) {
  const W = 200;
  const H = 130;
  const PAD = { l: 4, r: 4, t: 14, b: 22 };
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-8">
      {chart.series.map((s) => {
        const y = (v: number) => PAD.t + (1 - (v - s.min) / (s.max - s.min)) * (H - PAD.t - PAD.b);
        const x0 = 46;
        const x1 = 150;
        return (
          <figure key={s.label} className="min-w-0">
            <Title>{s.label}</Title>
            <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 block h-auto w-full" role="img" aria-label={`${s.label} from ${s.fromLabel} to ${s.toLabel}`}>
              {s.min < 0 && (
                <>
                  <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke="var(--rule-2)" strokeDasharray="3 3" />
                </>
              )}
              <line x1={x0} x2={x0} y1={PAD.t} y2={H - PAD.b} stroke="var(--rule)" />
              <line x1={x1} x2={x1} y1={PAD.t} y2={H - PAD.b} stroke="var(--rule)" />
              <motion.line
                x1={x0}
                y1={y(s.from)}
                x2={x1}
                y2={y(s.to)}
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={VIEW}
                transition={{ duration: 1, ease: EASE }}
              />
              <circle cx={x0} cy={y(s.from)} r="4.5" fill="var(--surface)" stroke="var(--ink-2)" strokeWidth="2" />
              <motion.circle
                cx={x1}
                cy={y(s.to)}
                r="5"
                fill="var(--accent)"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={VIEW}
                transition={{ delay: 0.9, type: "spring", stiffness: 400, damping: 18 }}
              />
              <text x={x0 - 9} y={y(s.from) + 5} textAnchor="end" fontSize="14" fontWeight="600" fill="var(--ink-2)">
                {s.fromLabel}
              </text>
              <text x={x1 + 9} y={y(s.to) + 5} fontSize="14" fontWeight="700" fill="var(--accent)">
                {s.toLabel}
              </text>
              <text x={x0} y={H - 6} textAnchor="middle" fontSize="10" fill="var(--faint)" fontFamily="var(--font-geist-mono)">
                BEFORE
              </text>
              <text x={x1} y={H - 6} textAnchor="middle" fontSize="10" fill="var(--faint)" fontFamily="var(--font-geist-mono)">
                AFTER
              </text>
            </svg>
          </figure>
        );
      })}
    </div>
  );
}
