"use client";

// Kjemi: likningene for hvordan ammoniakk dannes og bindes, og en liten animasjon
// der ammonium (rødt) driver ned i en pore og setter seg fast på overflaten.

import { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Etikett, Linjer, Tone } from "../ny/Animasjon";
import type { TeknologiTekst } from "./tekst";

const RED = "#E0201A";

// Bindingsplasser langs poreveggen (R–COO⁻)
const plasser: [number, number][] = [
  [212, 200], [222, 250], [250, 292], [300, 312], [350, 292], [378, 250], [388, 200],
];
const pore = "M0 140 L170 140 C200 140 205 170 205 200 C205 270 250 318 300 318 C350 318 395 270 395 200 C395 170 400 140 430 140 L600 140 L600 360 L0 360 Z";

function Figur({ t }: { t: TeknologiTekst["kjemi"]["figur"] }) {
  const rolig = useReducedMotion();
  const molekyler = useMemo(
    () =>
      plasser.map(([x, y], i) => ({
        fra: [140 + ((i * 97) % 340), 20 + ((i * 37) % 60)] as [number, number],
        til: [x + (x < 300 ? 9 : x > 300 ? -9 : 0), y - 9] as [number, number],
        delay: i * 0.9,
      })),
    [],
  );
  // ammoniakk som svever fritt i lufta (hvit)
  const fri = useMemo(() => Array.from({ length: 9 }, (_, i) => ({ x: 40 + ((i * 71) % 520), y: 30 + ((i * 29) % 80), d: 4 + (i % 4) })), []);

  return (
    <svg viewBox="0 0 600 360" className="w-full" aria-hidden>
      <path d={pore} fill="#191313" stroke="#F4EEEE" strokeOpacity="0.3" />
      {plasser.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={5} fill="#0C0505" stroke="#F4EEEE" strokeOpacity="0.6" />
          <line x1={x - 2.5} x2={x + 2.5} y1={y} y2={y} stroke="#F4EEEE" strokeOpacity="0.8" />
        </g>
      ))}
      {fri.map((f, i) => (
        <motion.circle
          key={i}
          cx={f.x}
          cy={f.y}
          r={3}
          fill="#F4EEEE"
          fillOpacity={0.5}
          animate={rolig ? undefined : { cy: [f.y, f.y - 10, f.y], cx: [f.x, f.x + 8, f.x] }}
          transition={{ duration: f.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      {molekyler.map((m, i) => (
        <motion.g
          key={i}
          initial={{ x: m.fra[0], y: m.fra[1], opacity: 0 }}
          animate={
            rolig
              ? { x: m.til[0], y: m.til[1], opacity: 1 }
              : {
                  x: [m.fra[0], m.fra[0], m.til[0], m.til[0], m.til[0]],
                  y: [m.fra[1], m.fra[1], m.til[1], m.til[1], m.til[1]],
                  opacity: [0, 1, 1, 1, 0],
                }
          }
          transition={
            rolig
              ? { duration: 0 }
              : { duration: 7, times: [0, 0.08, 0.45, 0.88, 1], repeat: Infinity, delay: m.delay, ease: "easeInOut" }
          }
        >
          <circle r={7} fill={RED} />
          <line x1={-3} x2={3} y1={0} y2={0} stroke="#F4EEEE" strokeWidth={1.4} />
          <line x1={0} x2={0} y1={-3} y2={3} stroke="#F4EEEE" strokeWidth={1.4} />
        </motion.g>
      ))}
      <text x={20} y={345} fontSize="11" letterSpacing="1.5" fill="#F4EEEE" fillOpacity="0.45" style={{ fontFamily: "var(--font-plex-mono)", textTransform: "uppercase" }}>
        {t.overflate} · R–COO⁻
      </text>
      <g transform="translate(470 30)">
        <circle r={7} fill={RED} />
        <text x={14} y={4} fontSize="12" fill="#F4EEEE" fillOpacity="0.7" style={{ fontFamily: "var(--font-plex-mono)" }}>
          {t.molekyl}
        </text>
        <circle cy={22} r={3} fill="#F4EEEE" fillOpacity={0.5} />
        <text x={14} y={26} fontSize="12" fill="#F4EEEE" fillOpacity="0.7" style={{ fontFamily: "var(--font-plex-mono)" }}>
          NH₃
        </text>
      </g>
    </svg>
  );
}

export default function Kjemi({ t }: { t: TeknologiTekst["kjemi"] }) {
  return (
    <section id="kjemi" className="border-t border-off/10 bg-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
        <Etikett nr={t.nr}>{t.etikett}</Etikett>
        <div className="mt-8 grid gap-10 md:grid-cols-12">
          <h2 className="font-tight text-[clamp(2.2rem,4.8vw,5rem)] font-light leading-[1.04] tracking-[-0.03em] md:col-span-7">
            <Linjer linjer={[t.tittel]} />
          </h2>
          <Tone className="md:col-span-4 md:col-start-9 md:pt-4">
            <p className="font-tight text-base leading-relaxed text-off/60 md:text-[17px]">{t.tekst}</p>
          </Tone>
        </div>

        <div className="mt-16 grid items-center gap-12 md:mt-24 md:grid-cols-12 md:gap-10">
          <Tone className="md:col-span-6">
            <div className="rounded-md border border-off/10 bg-[#0f0909] p-4 md:p-8">
              <Figur t={t.figur} />
            </div>
          </Tone>
          <div className="space-y-6 md:col-span-5 md:col-start-8">
            {t.likninger.map((l, i) => (
              <Tone key={l.formel} delay={i * 0.12}>
                <div className="border-t border-off/12 pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-off/40">
                    <span className="text-red">0{i + 1}</span> · {l.tekst}
                  </p>
                  <p className="mt-3 overflow-x-auto whitespace-nowrap font-mono text-[15px] text-off md:text-lg">{l.formel}</p>
                </div>
              </Tone>
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-10 md:mt-28 md:grid-cols-3">
          {t.mekanismer.map((m, i) => (
            <Tone key={m.nr} delay={i * 0.1} className="border-t border-off/15 pt-6">
              <p className="font-mono text-[11px] tracking-[0.18em] text-red">{m.nr}</p>
              <h3 className="mt-4 font-tight text-2xl font-light tracking-[-0.02em]">{m.tittel}</h3>
              <p className="mt-3 font-tight text-[15px] leading-relaxed text-off/55">{m.tekst}</p>
            </Tone>
          ))}
        </div>

        <Tone className="mt-16 max-w-3xl border-l border-red pl-5 md:mt-20">
          <p className="font-tight text-[15px] leading-relaxed text-off/70 md:text-base">{t.forbehold}</p>
        </Tone>
      </div>
    </section>
  );
}
