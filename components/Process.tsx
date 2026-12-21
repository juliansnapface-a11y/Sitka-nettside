"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { innhold } from "./innhold";
import { bilder, bildeTekst } from "./bilder";
import { useSprak } from "./Sprak";
import { Kreditt } from "./Photo";
import { Etikett, Linjer, Tone } from "./ny/Animasjon";

// Prosessen i fire steg. Til venstre står overskriften fast med en liste som viser hvilket steg du er på.
export default function Process() {
  const lang = useSprak();
  const t = innhold[lang].prosess;
  const [aktiv, setAktiv] = useState(0);

  return (
    <section id="prosessen" className="border-t border-off/10 bg-ink">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-20 md:grid-cols-12 md:gap-10 md:px-10 md:py-28">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <Etikett nr={t.nr}>{t.etikett}</Etikett>
            <h2 className="mt-8 font-tight text-[clamp(1.8rem,3.4vw,3.6rem)] font-light leading-[1.04] tracking-[-0.03em]">
              <Linjer linjer={[t.tittel]} />
            </h2>
            <p className="mt-6 max-w-sm font-tight text-base leading-relaxed text-off/60">{t.ingress}</p>
            <ol className="mt-12 hidden space-y-1 md:block">
              {t.steg.map((s, i) => (
                <li key={s.nr} className="flex items-center gap-4 py-1.5">
                  <span className={`font-mono text-[10px] tracking-[0.15em] transition-colors duration-500 ${aktiv === i ? "text-red" : "text-off/30"}`}>
                    {s.nr}
                  </span>
                  <span className={`block h-px w-8 ${aktiv === i ? "bg-red" : "bg-off/15"}`} />
                  <span className={`font-tight text-[14px] transition-colors duration-500 ${aktiv === i ? "text-off" : "text-off/35"}`}>
                    {s.tittel}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="space-y-20 md:col-span-7 md:col-start-6 md:space-y-28">
          {t.steg.map((s, i) => (
            <Steg key={s.nr} i={i} onAktiv={setAktiv}>
              <div className={`relative w-full overflow-hidden rounded-md bg-[#140a09] ${s.video ? "aspect-video" : "aspect-[4/3]"}`}>
                {s.video ? (
                  <Film />
                ) : s.bilde ? (
                  <Image
                    src={bilder[s.bilde].src}
                    alt={bildeTekst(bilder[s.bilde], lang).alt}
                    fill
                    sizes="(min-width: 768px) 55vw, 100vw"
                    className="object-cover"
                  />
                ) : null}
              </div>
              {s.bilde && (
                <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-off/35">
                  <Kreditt b={bilder[s.bilde]} />
                </p>
              )}
              <Tone className="mt-8 grid gap-4 md:grid-cols-7">
                <p className="font-mono text-[10px] tracking-[0.18em] text-red md:col-span-1 md:pt-2">{s.nr}</p>
                <div className="md:col-span-6">
                  <h3 className="font-tight text-2xl font-light tracking-[-0.02em] md:text-3xl">{s.tittel}</h3>
                  <p className="mt-4 max-w-lg font-tight text-base leading-relaxed text-off/60 md:text-[16px]">{s.tekst}</p>
                </div>
              </Tone>
            </Steg>
          ))}
        </div>
      </div>
    </section>
  );
}

// Ett steg: forteller lista til venstre når det er midt på skjermen
function Steg({ i, onAktiv, children }: { i: number; onAktiv: (i: number) => void; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const midt = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (midt) onAktiv(i);
  }, [midt, i, onAktiv]);
  return (
    <article ref={ref}>
      {children}
    </article>
  );
}

// Pyrolyse-filmen: står stille til du trykker på play
function Film() {
  return (
    <video
      className="h-full w-full object-contain"
      src="/media/pyrolyse.mp4"
      poster="/media/pyrolyse-poster.jpg"
      controls
      muted
      playsInline
      preload="metadata"
    />
  );
}
