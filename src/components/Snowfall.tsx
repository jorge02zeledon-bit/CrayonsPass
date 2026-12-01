"use client";

import { useEffect, useRef } from "react";

type Flake = { x: number; y: number; r: number; vy: number; vx: number; drift: number; phase: number; alpha: number };

/** Subtle, continuous canvas snowfall. Respects prefers-reduced-motion. */
export default function Snowfall({ density = 0.00012 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1;
    let flakes: Flake[] = [];
    let raf = 0;
    let last = performance.now();

    const make = (fromTop = false): Flake => {
      const r = 0.8 + Math.random() * 2.6;
      return {
        x: Math.random() * w,
        y: fromTop ? -10 : Math.random() * h,
        r,
        vy: 12 + r * 10 + Math.random() * 10,
        vx: (Math.random() - 0.5) * 6,
        drift: 10 + Math.random() * 20,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.55,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.min(220, Math.max(40, Math.floor(w * h * density)));
      flakes = Array.from({ length: target }, () => make());
    };

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#ffffff";
      for (const f of flakes) {
        if (!reduce) {
          f.phase += dt * 0.8;
          f.y += f.vy * dt;
          f.x += (f.vx + Math.sin(f.phase) * f.drift * 0.4) * dt;
          if (f.y > h + 10) { Object.assign(f, make(true)); }
          if (f.x > w + 10) f.x = -10;
          if (f.x < -10) f.x = w + 10;
        }
        ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);
    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else { last = performance.now(); raf = requestAnimationFrame(draw); }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [density]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] print:hidden"
    />
  );
}
