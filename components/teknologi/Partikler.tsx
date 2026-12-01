"use client";

// Bakgrunnen øverst på teknologisiden: en årring-skive bygget av tusenvis av små partikler
// som roterer sakte i rommet, og som løser seg opp i karbonstøv når du scroller nedover.

import { useEffect, useRef } from "react";
import { ringPoints } from "../rings";

type P = { x: number; y: number; z: number; dx: number; dy: number; dz: number; rod: boolean; a: number };

function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function lagPartikler(): P[] {
  const r = rand(17);
  const ut: P[] = [];
  const spredning = () => {
    const u = r() * 2 - 1;
    const th = r() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    return [s * Math.cos(th), u, s * Math.sin(th)];
  };
  // årringene (fra logoen), lagt flatt i rommet
  for (const ring of ringPoints(0, 0, 1, 9, 260)) {
    ring.points.forEach(([x, y], k) => {
      if (k % 2) return;
      const [dx, dy, dz] = spredning();
      ut.push({ x, y: (r() - 0.5) * 0.02, z: y, dx, dy, dz, rod: r() < 0.08, a: 0.55 + r() * 0.45 });
    });
  }
  // ytterkanten
  for (let k = 0; k < 420; k++) {
    const th = (k / 420) * Math.PI * 2;
    const rr = 0.96 + (r() - 0.5) * 0.03;
    const [dx, dy, dz] = spredning();
    ut.push({ x: Math.cos(th) * rr, y: (r() - 0.5) * 0.03, z: Math.sin(th) * rr, dx, dy, dz, rod: true, a: 0.9 });
  }
  // fint støv innimellom
  for (let k = 0; k < 900; k++) {
    const th = r() * Math.PI * 2;
    const rr = Math.sqrt(r()) * 0.95;
    const [dx, dy, dz] = spredning();
    ut.push({ x: Math.cos(th) * rr, y: (r() - 0.5) * 0.04, z: Math.sin(th) * rr, dx, dy, dz, rod: false, a: 0.18 + r() * 0.25 });
  }
  return ut;
}

export default function Partikler({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const g = cv.getContext("2d");
    if (!g) return;
    const partikler = lagPartikler();
    const rolig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let synlig = true;
    let W = 0;
    let H = 0;
    let dpr = 1;

    const storrelse = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
    };
    storrelse();
    const ro = new ResizeObserver(storrelse);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      synlig = e.isIntersecting;
      if (synlig && !raf) raf = requestAnimationFrame(tegn);
    });
    io.observe(cv);

    const start = performance.now();
    function tegn(now: number) {
      raf = 0;
      if (!g) return;
      const t = rolig ? 8 : (now - start) / 1000;
      // hvor langt du har scrollet forbi toppen (0 til 1)
      const s = Math.min(1, Math.max(0, window.scrollY / (H * 0.9)));
      const spre = s * s * 2.4;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);

      const mobil = W < 768;
      const cx = mobil ? W * 0.5 : W * 0.64;
      const cy = mobil ? H * 0.34 : H * 0.46;
      const R = Math.min(W, H) * (mobil ? 0.42 : 0.4);
      const ry = t * 0.12;
      const tilt = 1.05 + Math.sin(t * 0.25) * 0.06;
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(tilt);
      const sinX = Math.sin(tilt);
      const pust = 1 + Math.sin(t * 0.8) * 0.01;

      for (const p of partikler) {
        const x0 = (p.x + p.dx * spre) * pust;
        const y0 = (p.y + p.dy * spre) * pust;
        const z0 = (p.z + p.dz * spre) * pust;
        // roter rundt y, så vipp rundt x
        const x1 = x0 * cosY - z0 * sinY;
        const z1 = x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;
        const persp = 3.2 / (3.2 + z2);
        const sx = cx + x1 * R * persp;
        const sy = cy + y2 * R * persp;
        const a = p.a * (0.45 + 0.55 * persp) * (1 - s * 0.7);
        if (a <= 0.01) continue;
        const st = (p.rod ? 1.8 : 1.3) * persp;
        g.fillStyle = p.rod ? `rgba(224,32,26,${a})` : `rgba(244,238,238,${a})`;
        g.fillRect(sx - st / 2, sy - st / 2, st, st);
      }
      if (synlig && !rolig) raf = requestAnimationFrame(tegn);
    }
    raf = requestAnimationFrame(tegn);
    const onScroll = () => {
      if (rolig && !raf) raf = requestAnimationFrame(tegn);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={ref} className={`h-full w-full ${className}`} aria-hidden />;
}
