"use client";

// Figur fra fagrapporten (kapittel 6): hvor mye kystlynghei som kan bli tydelig påvirket av sitkagran
// fram mot 2100 i tre regneeksempler. Tallene følger rapportens formel:
// areal i år y = S + (M − S) × (y − 2026) / 74, med S = 50 km² i 2026 og M = 500, 375 og 250 km² i 2100.
// Står stille. Hold musa (eller fingeren) over figuren for å se tallene for hvert år.

import { useEffect, useRef, useState } from "react";
import { S, SLUTT, START, areal } from "./scenario";

export type Scenario = { id: string; navn: string; slutt: number; farge: string };

const MERKEAAR = [2035, 2050, 2100];

export default function Scenariofigur({ scenarioer, enhet, aarTekst, beskrivelse }: { scenarioer: Scenario[]; enhet: string; aarTekst: string; beskrivelse: string }) {
  const boks = useRef<HTMLDivElement>(null);
  const [bredde, setBredde] = useState(720);
  const [aktivtAar, setAktivtAar] = useState<number | null>(null);

  useEffect(() => {
    const el = boks.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setBredde(Math.max(280, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const smal = bredde < 560;
  const hoyde = smal ? 280 : 360;
  const marg = { v: smal ? 36 : 44, h: smal ? 64 : 92, t: 16, b: 34 };
  const bx = bredde - marg.v - marg.h;
  const by = hoyde - marg.t - marg.b;
  const x = (aar: number) => marg.v + ((aar - START) / (SLUTT - START)) * bx;
  const y = (km2: number) => marg.t + (1 - km2 / 500) * by;

  const xTikk = smal ? [2026, 2050, 2100] : [2026, 2035, 2050, 2075, 2100];
  const yTikk = [0, 100, 200, 300, 400, 500];

  const flytt = (klientX: number) => {
    const el = boks.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = klientX - r.left;
    const aar = Math.round(START + ((px - marg.v) / bx) * (SLUTT - START));
    setAktivtAar(Math.min(SLUTT, Math.max(START, aar)));
  };

  return (
    <div>
      {/* forklaring: hvilken farge som er hvilket regneeksempel */}
      <ul className="mb-6 flex flex-wrap gap-x-6 gap-y-2 font-tight text-[14px] text-off/75">
        {scenarioer.map((s) => (
          <li key={s.id} className="flex items-center gap-2.5">
            <span className="block h-[2px] w-5 rounded-full" style={{ backgroundColor: s.farge }} />
            <span className="font-mono text-[10px] text-off/45">{s.id}</span>
            {s.navn}
          </li>
        ))}
      </ul>

      <div
        ref={boks}
        className="relative w-full touch-pan-y select-none"
        onPointerMove={(e) => flytt(e.clientX)}
        onPointerDown={(e) => flytt(e.clientX)}
        onPointerLeave={() => setAktivtAar(null)}
      >
        <svg width={bredde} height={hoyde} className="block" role="img" aria-label={beskrivelse}>
          {/* rutenett og akser, svake så linjene er det man ser */}
          {yTikk.map((v) => (
            <g key={v}>
              <line x1={marg.v} x2={marg.v + bx} y1={y(v)} y2={y(v)} stroke="#F4EEEE" strokeOpacity={v === 0 ? 0.3 : 0.08} />
              <text x={marg.v - 10} y={y(v) + 4} textAnchor="end" className="fill-off/40 font-mono text-[10px]">
                {v}
              </text>
            </g>
          ))}
          {xTikk.map((a) => (
            <text key={a} x={x(a)} y={hoyde - 10} textAnchor="middle" className="fill-off/40 font-mono text-[10px]">
              {a}
            </text>
          ))}

          {/* hårkors for året du peker på */}
          {aktivtAar !== null && <line x1={x(aktivtAar)} x2={x(aktivtAar)} y1={marg.t} y2={marg.t + by} stroke="#F4EEEE" strokeOpacity={0.35} strokeDasharray="2 4" />}

          {/* de tre linjene */}
          {scenarioer.map((s) => (
            <g key={s.id}>
              <line x1={x(START)} y1={y(S)} x2={x(SLUTT)} y2={y(s.slutt)} stroke={s.farge} strokeWidth={2} strokeLinecap="round" />
              {MERKEAAR.map((a) => (
                <circle key={a} cx={x(a)} cy={y(areal(s.slutt, a))} r={4.5} fill={s.farge} stroke="#0C0505" strokeWidth={2} />
              ))}
              {/* navn og sluttverdi ved enden av linja */}
              <text x={x(SLUTT) + 12} y={y(s.slutt) + 4} className="fill-off font-tight text-[13px]">
                <tspan className="fill-off/45 font-mono text-[10px]">{s.id} </tspan>
                {s.slutt} {enhet}
              </text>
            </g>
          ))}
          {/* felles startpunkt */}
          <circle cx={x(START)} cy={y(S)} r={4.5} fill="#F4EEEE" stroke="#0C0505" strokeWidth={2} />
          {aktivtAar !== null &&
            scenarioer.map((s) => <circle key={s.id} cx={x(aktivtAar)} cy={y(areal(s.slutt, aktivtAar))} r={5} fill={s.farge} stroke="#0C0505" strokeWidth={2} />)}
        </svg>

        {/* liten boks med tallene for året du peker på */}
        {aktivtAar !== null && (
          <div
            className="pointer-events-none absolute top-2 z-10 min-w-[150px] rounded-md border border-off/15 bg-ink/95 px-3.5 py-3 font-tight text-[13px] text-off/80 shadow-lg"
            style={x(aktivtAar) > bredde / 2 ? { right: bredde - x(aktivtAar) + 12 } : { left: x(aktivtAar) + 12 }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-off/45">
              {aarTekst} {aktivtAar}
            </p>
            <ul className="mt-2 space-y-1">
              {scenarioer.map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2">
                    <span className="block h-2 w-2 rounded-full" style={{ backgroundColor: s.farge }} />
                    {s.id}
                  </span>
                  <span className="tabular-nums text-off">
                    {Math.round(areal(s.slutt, aktivtAar))} {enhet}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
