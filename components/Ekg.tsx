"use client";

import { useEffect, useRef } from "react";

type Props = {
  color?: string;
  bpmRef: React.MutableRefObject<number>;
  onBeat?: () => void;
  className?: string;
  speed?: number; // px per second
};

const g = (x: number, mu: number, sigma: number, a: number) =>
  a * Math.exp(-((x - mu) ** 2) / (2 * sigma ** 2));

// One heartbeat, phase 0..1 → amplitude (-0.3..1)
export function pqrst(p: number) {
  return (
    g(p, 0.12, 0.025, 0.12) + // P
    g(p, 0.205, 0.008, -0.12) + // Q
    g(p, 0.225, 0.011, 1.0) + // R
    g(p, 0.25, 0.01, -0.28) + // S
    g(p, 0.47, 0.05, 0.28) // T
  );
}

export function Ekg({ color = "#46f0a8", bpmRef, onBeat, className, speed }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onBeatRef = useRef(onBeat);
  useEffect(() => {
    onBeatRef.current = onBeat;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let buf = new Float32Array(0);
    let head = 0;
    let phase = 0;
    let acc = 0;
    let last = performance.now();
    let raf = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const next = new Float32Array(width).fill(NaN);
      // Pre-fill so the strip never starts empty
      const pxPerSec = speed ?? (width < 640 ? 90 : 150);
      let ph = 0;
      for (let x = 0; x < width; x++) {
        ph += (bpmRef.current / 60) / pxPerSec;
        ph %= 1;
        next[x] = pqrst(ph);
      }
      buf = next;
      phase = ph;
      head = reduce ? width : 0;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const mid = height * 0.62;
      const amp = height * 0.5;
      const gap = Math.max(18, width * 0.03);

      ctx.lineWidth = 2;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.strokeStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;

      ctx.beginPath();
      let pen = false;
      for (let x = 0; x < width; x++) {
        const inGap = !reduce && x > head && x < head + gap;
        const v = buf[x];
        if (inGap || Number.isNaN(v)) {
          pen = false;
          continue;
        }
        const y = mid - v * amp;
        if (!pen) {
          ctx.moveTo(x, y);
          pen = true;
        } else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Bright head dot
      if (!reduce) {
        const hv = buf[Math.max(0, Math.min(width - 1, head))];
        if (!Number.isNaN(hv)) {
          ctx.shadowBlur = 16;
          ctx.fillStyle = "#eafff6";
          ctx.beginPath();
          ctx.arc(head, mid - hv * amp, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.shadowBlur = 0;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible) {
        const pxPerSec = speed ?? (width < 640 ? 90 : 150);
        acc += dt * pxPerSec;
        const steps = Math.floor(acc);
        acc -= steps;
        const dPhase = bpmRef.current / 60 / pxPerSec;
        for (let i = 0; i < steps; i++) {
          const prev = phase;
          phase = (phase + dPhase) % 1;
          if (phase < prev) onBeatRef.current?.();
          head = (head + 1) % width;
          buf[head] = pqrst(phase);
        }
        draw();
      }
      raf = requestAnimationFrame(tick);
    };

    resize();
    draw();
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);

    if (!reduce) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [color, bpmRef, speed]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
