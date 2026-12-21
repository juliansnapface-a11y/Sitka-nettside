"use client";

// Porestruktur: tre tegninger av et biokullkorn i stadig mindre skala,
// fra kornet (mm) til kanalene etter treets celler (µm) og helt ned til de minste porene (nm).

import { useMemo } from "react";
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
              <circle cx={p.x + p.r * 0.45} cy={p.y} r={3.2} fill={RED} fillOpacity={0.8} />
            )}
          </g>
        ))}
      </g>
      <circle cx="300" cy="300" r="270" fill="none" stroke="#F4EEEE" strokeOpacity="0.25" />
    </svg>
  );
}

// De tre nivåene vises ved siden av hverandre, fra stort til lite. Ingen zoom eller animasjon.
export default function Porer({ t }: { t: TeknologiTekst["porer"] }) {
  const tegninger = [<Korn key="korn" />, <Kanaler key="kanaler" />, <Nettverk key="nettverk" />];
  return (
    <section id="porer" className="border-t border-off/10 bg-ink" aria-label={t.etikett}>
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Etikett nr={t.nr}>{t.etikett}</Etikett>
            <h2 className="mt-8 font-tight text-[clamp(1.8rem,3.4vw,3.6rem)] font-light leading-[1.04] tracking-[-0.03em]">{t.tittel}</h2>
          </div>
          <p className="font-tight text-base leading-relaxed text-off/60 md:col-span-4 md:col-start-9 md:pt-16 md:text-[16px]">{t.tekst}</p>
        </div>

        <ol className="mt-16 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-10">
          {t.nivaer.map((n, i) => (
            <li key={n.skala}>
              <div className="mx-auto aspect-square w-full max-w-[360px] overflow-hidden rounded-full" aria-hidden>
                {tegninger[i]}
              </div>
              <div className="mt-8 border-l border-red pl-4 md:pl-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-red">
                  {n.skala} · {n.navn}
                </p>
                <p className="mt-1.5 font-tight text-[14px] leading-relaxed text-off/70">{n.tekst}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-12 font-mono text-[10px] uppercase tracking-[0.15em] text-off/30">{t.merknad}</p>
      </div>
    </section>
  );
}
