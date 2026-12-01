"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { innhold } from "./innhold";
import { bilder, bildeTekst } from "./bilder";
import { useSprak } from "./Sprak";
import { Kreditt } from "./Photo";
import { Etikett, Linjer, Tone, ease } from "./ny/Animasjon";

// Prosessen i fire steg. Til venstre står overskriften fast med en liste som viser hvilket steg du er på.
export default function Process() {
  const lang = useSprak();
  const t = innhold[lang].prosess;
  const [aktiv, setAktiv] = useState(0);

  return (
    <section id="prosessen" className="border-t border-off/10 bg-ink">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-28 md:grid-cols-12 md:gap-10 md:px-10 md:py-40">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <Etikett nr={t.nr}>{t.etikett}</Etikett>
            <h2 className="mt-8 font-tight text-[clamp(2rem,3.4vw,3.6rem)] font-light leading-[1.04] tracking-[-0.03em]">
              <Linjer linjer={[t.tittel]} />
            </h2>
            <p className="mt-6 max-w-sm font-tight text-base leading-relaxed text-off/60">{t.ingress}</p>
            <ol className="mt-12 hidden space-y-1 md:block">
              {t.steg.map((s, i) => (
                <li key={s.nr} className="flex items-center gap-4 py-1.5">
                  <span className={`font-mono text-[11px] tracking-[0.15em] transition-colors duration-500 ${aktiv === i ? "text-red" : "text-off/30"}`}>
                    {s.nr}
                  </span>
                  <span className="relative block h-px w-8 bg-off/15">
                    <motion.span
                      className="absolute inset-0 origin-left bg-red"
                      animate={{ scaleX: aktiv === i ? 1 : 0 }}
                      transition={{ duration: 0.6, ease }}
                    />
                  </span>
                  <span className={`font-tight text-[15px] transition-colors duration-500 ${aktiv === i ? "text-off" : "text-off/35"}`}>
                    {s.tittel}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="space-y-24 md:col-span-7 md:col-start-6 md:space-y-36">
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
                <p className="font-mono text-[11px] tracking-[0.18em] text-red md:col-span-1 md:pt-2">{s.nr}</p>
                <div className="md:col-span-6">
                  <h3 className="font-tight text-3xl font-light tracking-[-0.02em] md:text-4xl">{s.tittel}</h3>
                  <p className="mt-4 max-w-lg font-tight text-base leading-relaxed text-off/60 md:text-[17px]">{s.tekst}</p>
                </div>
              </Tone>
            </Steg>
          ))}
        </div>
      </div>
    </section>
  );
}

// Ett steg: forteller lista til venstre når det er midt på skjermen, og åpner bildet når det kommer inn
function Steg({ i, onAktiv, children }: { i: number; onAktiv: (i: number) => void; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const midt = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const synlig = useInView(ref, { once: true, margin: "-10% 0px" });
  useEffect(() => {
    if (midt) onAktiv(i);
  }, [midt, i, onAktiv]);
  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={synlig ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 1.2, ease }}
    >
      {children}
    </motion.article>
  );
}

// Pyrolyse-filmen spiller bare mens den er synlig på skjermen
function Film() {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={video}
      className="h-full w-full object-contain"
      src="/media/pyrolyse.mp4"
      poster="/media/pyrolyse-poster.jpg"
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
    />
  );
}
