"use client";

// Pyrolyse: en kurve som tegnes mens du scroller. Den viser hvor mye fast masse som er igjen
// når veden varmes opp, og hvilke trinn den går gjennom. Illustrasjon, ikke måledata.

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { Etikett, Linjer, Tone } from "../ny/Animasjon";
import type { TeknologiTekst } from "./tekst";

const RED = "#E0201A";
const X0 = 70;
const X1 = 960;
const Y0 = 40;
const Y1 = 380;
const xT = (T: number) => X0 + (T / 700) * (X1 - X0);
const yM = (m: number) => Y1 - (m / 100) * (Y1 - Y0);

// Typisk forløp for tre (temperatur °C, prosent fast masse igjen). Bare til illustrasjon.
const forlop: [number, number][] = [
  [20, 100], [100, 96.5], [150, 93], [200, 92], [250, 89.5], [280, 85], [300, 79], [330, 64],
  [360, 43], [385, 32], [420, 27], [470, 23.5], [530, 20.5], [600, 18.5], [700, 16.5],
];

// Myk linje gjennom punktene (Catmull-Rom gjort om til Bézier)
function glattSti(pts: [number, number][]) {
  const p = pts.map(([T, m]) => [xT(T), yM(m)] as const);
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i];
    const b = p[i];
    const c = p[i + 1];
    const e = p[i + 2] ?? c;
    const c1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const c2 = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return d;
}
const sti = glattSti(forlop);
const soneGrenser = [0, 200, 300, 500, 700];

export default function Pyrolyse({ t }: { t: TeknologiTekst["pyrolyse"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });
  const tegnet = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const markor = useTransform(scrollYProgress, [0.82, 0.95], [0, 1]);
  const [sone, setSone] = useState(-1);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const T = p * 700;
    const s = p <= 0.01 ? -1 : soneGrenser.findIndex((g, i) => i > 0 && T <= g) - 1;
    setSone((f) => (f === s ? f : Math.max(-1, s)));
  });

  return (
    <section id="pyrolyse" className="border-t border-off/10 bg-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Etikett nr={t.nr}>{t.etikett}</Etikett>
            <h2 className="mt-8 font-tight text-[clamp(2.2rem,4.8vw,5rem)] font-light leading-[1.04] tracking-[-0.03em]">
              <Linjer linjer={[t.tittel]} />
            </h2>
          </div>
          <Tone className="md:col-span-5 md:col-start-8 md:pt-16">
            <p className="font-tight text-base leading-relaxed text-off/60 md:text-[17px]">{t.tekst}</p>
          </Tone>
        </div>

        <div ref={ref} className="mt-16 md:mt-24">
          <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:overflow-visible md:px-0">
            <svg viewBox="0 0 1000 440" className="w-[760px] max-w-none md:w-full" role="img" aria-label={`${t.akseY} / ${t.akseX}. ${t.merknad}`}>
              {/* temperatursoner */}
              {soneGrenser.slice(0, -1).map((g, i) => (
                <g key={g}>
                  <rect
                    x={xT(g)}
                    y={Y0}
                    width={xT(soneGrenser[i + 1]) - xT(g)}
                    height={Y1 - Y0}
                    fill={sone === i ? RED : "#F4EEEE"}
                    fillOpacity={sone === i ? 0.08 : i % 2 ? 0.025 : 0}
                    style={{ transition: "fill 0.5s, fill-opacity 0.5s" }}
                  />
                  <text
                    x={xT(g) + 10}
                    y={Y0 + 20}
                    fontSize="11"
                    letterSpacing="1.5"
                    fill={sone === i ? RED : "#F4EEEE"}
                    fillOpacity={sone === i ? 1 : 0.4}
                    style={{ fontFamily: "var(--font-plex-mono)", textTransform: "uppercase", transition: "fill 0.5s" }}
                  >
                    {t.soner[i].navn}
                  </text>
                </g>
              ))}
              {/* rutenett */}
              {[0, 25, 50, 75, 100].map((m) => (
                <g key={m}>
                  <line x1={X0} x2={X1} y1={yM(m)} y2={yM(m)} stroke="#F4EEEE" strokeOpacity={m === 0 ? 0.35 : 0.08} />
                  <text x={X0 - 12} y={yM(m) + 4} textAnchor="end" fontSize="11" fill="#F4EEEE" fillOpacity="0.4" style={{ fontFamily: "var(--font-plex-mono)" }}>
                    {m}%
                  </text>
                </g>
              ))}
              {[0, 100, 200, 300, 400, 500, 600, 700].map((T) => (
                <text key={T} x={xT(T)} y={Y1 + 24} textAnchor="middle" fontSize="11" fill="#F4EEEE" fillOpacity="0.4" style={{ fontFamily: "var(--font-plex-mono)" }}>
                  {T}°
                </text>
              ))}
              <text x={X1} y={Y1 + 50} textAnchor="end" fontSize="11" letterSpacing="1.5" fill="#F4EEEE" fillOpacity="0.5" style={{ fontFamily: "var(--font-plex-mono)", textTransform: "uppercase" }}>
                {t.akseX} →
              </text>
              <text x={X0} y={Y0 - 16} fontSize="11" letterSpacing="1.5" fill="#F4EEEE" fillOpacity="0.5" style={{ fontFamily: "var(--font-plex-mono)", textTransform: "uppercase" }}>
                ↑ {t.akseY}
              </text>

              {/* kurven tegnes mens du scroller */}
              <motion.path d={sti} fill="none" stroke="#F4EEEE" strokeWidth="2" strokeLinecap="round" style={{ pathLength: tegnet }} />

              {/* markør ved ca. 600 °C */}
              <motion.g style={{ opacity: markor }}>
                <line x1={xT(600)} x2={xT(600)} y1={Y0 + 34} y2={Y1} stroke={RED} strokeDasharray="3 5" />
                <circle cx={xT(600)} cy={yM(18.5)} r="6" fill={RED} />
                <circle cx={xT(600)} cy={yM(18.5)} r="14" fill="none" stroke={RED} strokeOpacity="0.5" />
                <text x={xT(600) - 10} y={yM(18.5) - 26} textAnchor="end" fontSize="12" letterSpacing="1.5" fill={RED} style={{ fontFamily: "var(--font-plex-mono)", textTransform: "uppercase" }}>
                  {t.markor}
                </text>
              </motion.g>
            </svg>
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.15em] text-off/35">{t.merknad}</p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-4 md:gap-10">
            {t.soner.map((s, i) => (
              <div key={s.navn} className={`border-t pt-5 transition-colors duration-500 ${sone === i ? "border-red" : "border-off/15"}`}>
                <p className={`font-mono text-[11px] tracking-[0.12em] transition-colors duration-500 ${sone === i ? "text-red" : "text-off/40"}`}>{s.temp}</p>
                <h3 className="mt-3 font-tight text-xl font-light tracking-[-0.01em]">{s.navn}</h3>
                <p className="mt-2 font-tight text-[15px] leading-relaxed text-off/55">{s.tekst}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 md:mt-36">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-off/45">{t.produkterTittel}</p>
          <div className="mt-6 grid gap-px overflow-hidden rounded-md border border-off/10 bg-off/10 md:grid-cols-3">
            {t.produkter.map((p, i) => (
              <Tone key={p.navn} delay={i * 0.1} className="bg-ink p-6 md:p-8">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.15em]">
                  <span className={i === 0 ? "text-red" : "text-off/40"}>{p.fase}</span>
                  <span className="text-off/25">0{i + 1}</span>
                </div>
                <h3 className={`mt-10 font-tight text-3xl font-light tracking-[-0.02em] ${i === 0 ? "text-off" : "text-off/80"}`}>{p.navn}</h3>
                <p className="mt-3 font-tight text-[15px] leading-relaxed text-off/55">{p.tekst}</p>
              </Tone>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
