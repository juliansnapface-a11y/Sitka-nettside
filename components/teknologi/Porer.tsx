"use client";

// Porestruktur: du «zoomer» inn i et biokullkorn mens du scroller,
// fra kornet (mm) til kanalene etter treets celler (µm) og helt ned til de minste porene (nm).

import { useMemo, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { Etikett } from "../ny/Animasjon";
import type { TeknologiTekst } from "./tekst";

const RED = "#E0201A";

function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Nivå 0: et helt biokullkorn
function Korn() {
  const { omriss, groper } = useMemo(() => {
    const r = rand(21);
    const n = 15;
    const omriss = Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      const rr = 170 + r() * 50;
      return `${(300 + Math.cos(a) * rr).toFixed(1)},${(300 + Math.sin(a) * rr * 0.86).toFixed(1)}`;
    }).join(" ");
    const groper = Array.from({ length: 70 }, () => {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * 150;
      return { x: 300 + Math.cos(a) * d, y: 300 + Math.sin(a) * d * 0.85, r: 1.5 + r() * 4 };
    });
    return { omriss, groper };
  }, []);
  return (
    <svg viewBox="0 0 600 600" className="h-full w-full">
      <defs>
        <radialGradient id="kornLys" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#3a3232" />
          <stop offset="100%" stopColor="#0c0909" />
        </radialGradient>
      </defs>
      <polygon points={omriss} fill="url(#kornLys)" stroke="#F4EEEE" strokeOpacity="0.25" strokeWidth="1.5" strokeLinejoin="round" />
      {groper.map((g, i) => (
        <circle key={i} cx={g.x} cy={g.y} r={g.r} fill="#000" stroke="#F4EEEE" strokeOpacity="0.12" />
      ))}
      <circle cx={300} cy={300} r={14} fill="none" stroke={RED} strokeWidth="1.5" />
    </svg>
  );
}

// Nivå 1: tverrsnitt av kanaler etter trakeidene (makroporer)
function Kanaler() {
  const celler = useMemo(() => {
    const r = rand(5);
    const ut: { x: number; y: number; w: number; h: number }[] = [];
    const rad = 46;
    for (let row = 0; row < 15; row++) {
      // årring: cellene blir mindre i senved (hver 5. rad)
      const h = row % 5 === 4 ? 20 : 34 + r() * 6;
      const y = row * rad - 20;
      for (let col = 0; col < 16; col++) {
        const x = col * 40 + (row % 2 ? 20 : 0) - 20;
        ut.push({ x, y, w: 32 + r() * 4, h });
      }
    }
    return ut;
  }, []);
  return (
    <svg viewBox="0 0 600 600" className="h-full w-full">
      <defs>
        <clipPath id="kanalKlipp">
          <circle cx="300" cy="300" r="270" />
        </clipPath>
      </defs>
      <g clipPath="url(#kanalKlipp)">
        <rect width="600" height="600" fill="#2a2323" />
        {celler.map((c, i) => (
          <rect key={i} x={c.x} y={c.y} width={c.w} height={c.h} rx={9} fill="#050303" stroke="#F4EEEE" strokeOpacity="0.18" />
        ))}
      </g>
      <circle cx="300" cy="300" r="270" fill="none" stroke="#F4EEEE" strokeOpacity="0.25" />
      <circle cx={300} cy={300} r={10} fill="none" stroke={RED} strokeWidth="1.5" />
    </svg>
  );
}

// Nivå 2: nettverk av meso- og mikroporer, med noen ammonium-molekyler (røde) som sitter fast
function Nettverk() {
  const { porer, kanaler } = useMemo(() => {
    const r = rand(13);
    const porer = Array.from({ length: 64 }, () => {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * 250;
      return { x: 300 + Math.cos(a) * d, y: 300 + Math.sin(a) * d, r: 5 + Math.pow(r(), 2) * 24 };
    });
    const kanaler: [number, number][] = [];
    porer.forEach((a, i) =>
      porer.forEach((b, j) => {
        if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < 90) kanaler.push([i, j]);
      }),
    );
    return { porer, kanaler };
  }, []);
  return (
    <svg viewBox="0 0 600 600" className="h-full w-full">
      <defs>
        <clipPath id="nettKlipp">
          <circle cx="300" cy="300" r="270" />
        </clipPath>
      </defs>
      <g clipPath="url(#nettKlipp)">
        <rect width="600" height="600" fill="#1d1717" />
        {kanaler.map(([i, j], k) => (
          <line key={k} x1={porer[i].x} y1={porer[i].y} x2={porer[j].x} y2={porer[j].y} stroke="#050303" strokeWidth={6} strokeLinecap="round" />
        ))}
        {porer.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={p.r} fill="#050303" stroke="#F4EEEE" strokeOpacity="0.22" />
            {i % 4 === 0 && (
              <motion.circle
                cx={p.x + p.r * 0.45}
                cy={p.y}
                r={3.2}
                fill={RED}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: (i % 7) * 0.3 }}
              />
            )}
          </g>
        ))}
      </g>
      <circle cx="300" cy="300" r="270" fill="none" stroke="#F4EEEE" strokeOpacity="0.25" />
    </svg>
  );
}

function Niva({ z, i, children }: { z: MotionValue<number>; i: number; children: React.ReactNode }) {
  const scale = useTransform(z, (v) => Math.pow(7, v - i));
  const opacity = useTransform(z, (v) => {
    const d = v - i;
    if (d < -0.55 || d > 0.9) return 0;
    if (d < -0.05) return (d + 0.55) / 0.5;
    if (d > 0.45) return 1 - (d - 0.45) / 0.45;
    return 1;
  });
  return (
    <motion.div style={{ scale, opacity }} className="absolute inset-0 will-change-transform">
      {children}
    </motion.div>
  );
}

export default function Porer({ t }: { t: TeknologiTekst["porer"] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const z = useTransform(scrollYProgress, [0.08, 0.92], [0, 2], { clamp: true });
  const [aktiv, setAktiv] = useState(0);
  useMotionValueEvent(z, "change", (v) => {
    const a = Math.round(v);
    setAktiv((f) => (f === a ? f : a));
  });

  return (
    <section ref={ref} id="porer" className="relative h-[340vh] border-t border-off/10 bg-ink" aria-label={t.etikett}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="mx-auto grid h-full max-w-[1440px] grid-rows-[auto_1fr] gap-4 px-5 pb-8 pt-20 md:grid-cols-12 md:grid-rows-1 md:gap-10 md:px-10 md:pb-10 md:pt-24">
          <div className="flex flex-col md:col-span-5 md:justify-center">
            <Etikett nr={t.nr}>{t.etikett}</Etikett>
            <h2 className="mt-5 font-tight text-[clamp(2rem,3.6vw,3.6rem)] font-light leading-[1.04] tracking-[-0.03em] md:mt-8">{t.tittel}</h2>
            <p className="mt-5 hidden max-w-md font-tight text-base leading-relaxed text-off/60 md:block">{t.tekst}</p>
            <ol className="mt-6 space-y-4 md:mt-12 md:space-y-6">
              {t.nivaer.map((n, i) => (
                <li key={n.skala} className={`border-l pl-4 transition-colors duration-500 md:pl-5 ${aktiv === i ? "border-red" : "border-off/15"}`}>
                  <p className={`font-mono text-[11px] uppercase tracking-[0.15em] transition-colors duration-500 ${aktiv === i ? "text-red" : "text-off/30"}`}>
                    {n.skala} · {n.navn}
                  </p>
                  <p
                    className={`mt-1.5 font-tight text-[14px] leading-relaxed transition-all duration-500 md:text-[15px] ${
                      aktiv === i ? "text-off/75" : "hidden text-off/30 md:block"
                    }`}
                  >
                    {n.tekst}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative [container-type:size] md:col-span-6 md:col-start-7" aria-hidden>
            <div className="absolute left-1/2 top-1/2 aspect-square w-[min(100cqw,100cqh,640px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full">
              <Niva z={z} i={0}>
                <Korn />
              </Niva>
              <Niva z={z} i={1}>
                <Kanaler />
              </Niva>
              <Niva z={z} i={2}>
                <Nettverk />
              </Niva>
            </div>
            {/* målestokk */}
            <div className="absolute right-0 top-0 flex items-center gap-3 font-mono md:bottom-0 md:top-auto text-[11px] tracking-[0.12em] text-off/50">
              <span className="block h-px w-14 bg-off/50" />
              {t.nivaer[aktiv].skala}
            </div>
          </div>
        </div>
        <p className="absolute bottom-3 left-5 font-mono text-[10px] uppercase tracking-[0.15em] text-off/30 md:left-10">{t.merknad}</p>
      </div>
    </section>
  );
}
