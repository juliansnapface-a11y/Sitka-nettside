"use client";

// Kretsløpet tegnet som en sirkel: et lyspunkt går rundt og tenner stegene ett etter ett.
// Man kan også trykke på et steg for å lese om det.

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";

export type KretslopSteg = { tittel: string; tekst: string };

const RED = "#E0201A";
const ease = [0.22, 1, 0.36, 1] as const;

export default function Kretslop({ steg, hint }: { steg: KretslopSteg[]; hint: string }) {
  const [aktiv, setAktiv] = useState(0);
  const [rort, setRort] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const synlig = useInView(ref, { margin: "-10% 0px" });
  const rolig = true; // ingen animasjon på nettsiden
  const n = steg.length;

  useEffect(() => {
    if (!synlig || rort || rolig) return;
    const id = setInterval(() => setAktiv((a) => (a + 1) % n), 3200);
    return () => clearInterval(id);
  }, [synlig, rort, rolig, n]);

  const C = 250;
  const RR = 190;
  const pos = (i: number) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: C + Math.cos(a) * RR, y: C + Math.sin(a) * RR, a };
  };
  const vinkel = (aktiv / n) * 360;

  return (
    <div ref={ref} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="relative mx-auto w-full max-w-[520px]">
        <svg viewBox="0 0 500 500" className="w-full overflow-visible">
          <circle cx={C} cy={C} r={RR} fill="none" stroke="#F4EEEE" strokeOpacity="0.12" strokeWidth="1" />
          {/* den røde buen fram til aktivt steg */}
          <motion.circle
            cx={C}
            cy={C}
            r={RR}
            fill="none"
            stroke={RED}
            strokeWidth="2"
            strokeLinecap="round"
            style={{ rotate: -90, transformOrigin: "250px 250px", transformBox: "view-box" }}
            animate={{ pathLength: aktiv === 0 ? 0.02 : aktiv / n }}
            transition={{ duration: 0.9, ease }}
          />
          {/* lyspunktet */}
          <motion.g
            style={{ transformOrigin: "250px 250px", transformBox: "view-box" }}
            animate={{ rotate: vinkel }}
            transition={{ duration: 0.9, ease }}
          >
            <circle cx={C} cy={C - RR} r="16" fill={RED} opacity="0.25" />
            <circle cx={C} cy={C - RR} r="7" fill={RED} />
          </motion.g>
          {steg.map((s, i) => {
            const p = pos(i);
            const on = i === aktiv;
            return (
              <g
                key={s.tittel}
                role="button"
                tabIndex={0}
                aria-label={s.tittel}
                aria-pressed={on}
                className="cursor-pointer outline-none"
                onClick={() => {
                  setRort(true);
                  setAktiv(i);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setRort(true);
                    setAktiv(i);
                  }
                }}
              >
                <motion.circle
                  cx={p.x}
                  cy={p.y}
                  r={28}
                  animate={{ fill: on ? RED : "#0C0505", scale: on ? 1.08 : 1 }}
                  stroke={RED}
                  strokeWidth={1.5}
                  style={{ transformOrigin: `${p.x}px ${p.y}px`, transformBox: "view-box" }}
                  transition={{ duration: 0.4 }}
                />
                <text
                  x={p.x}
                  y={p.y + 7}
                  textAnchor="middle"
                  fill="#F4EEEE"
                  fontSize="16"
                  fontWeight="500"
                  style={{ fontFamily: "var(--font-plex-mono)", pointerEvents: "none" }}
                >
                  0{i + 1}
                </text>
              </g>
            );
          })}
          {/* teksten i midten */}
          <foreignObject x={C - 120} y={C - 70} width={240} height={140} style={{ pointerEvents: "none" }}>
            <div className="flex h-full items-center justify-center text-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={aktiv}
                  className="font-tight text-2xl font-light leading-tight tracking-[-0.02em] text-off"
                  initial={false}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                >
                  {steg[aktiv].tittel}
                </motion.p>
              </AnimatePresence>
            </div>
          </foreignObject>
        </svg>
        <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-off/40">{hint}</p>
      </div>

      <ol>
        {steg.map((s, i) => (
          <li key={s.tittel}>
            <button
              onClick={() => {
                setRort(true);
                setAktiv(i);
              }}
              className={`w-full border-t py-5 text-left transition-colors ${
                i === aktiv ? "border-red" : "border-off/12 hover:border-off/30"
              }`}
            >
              <span className="font-mono text-[10px] tracking-[0.15em] text-red">0{i + 1}</span>
              <span className={`ml-4 font-tight text-xl font-light tracking-[-0.01em] ${i === aktiv ? "text-off" : "text-off/70"}`}>{s.tittel}</span>
              <span className={`mt-2 block font-tight text-[14px] leading-relaxed ${i === aktiv ? "text-off/70" : "hidden md:block md:text-off/40"}`}>{s.tekst}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
