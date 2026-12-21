"use client";

import { useEffect, useRef } from "react";
import { innhold } from "./innhold";
import { useSprak } from "./Sprak";
import { Knapp, Linjer } from "./ny/Animasjon";
import { sider } from "@/lib/sprak";

// Toppen av forsiden: filmen av ammoniakk-molekylet (NH₃) i Sitka-farger, med overskriften ved siden av.
// Filmen ligger i public/media/nh3.mp4. Vil du bytte film? Legg en ny fil der med samme navn.
export default function Hero() {
  const lang = useSprak();
  const t = innhold[lang].hero;
  const film = useRef<HTMLVideoElement>(null);

  // Har noen skrudd på «reduser bevegelse» på maskinen sin, står filmen stille på første bilde
  useEffect(() => {
    const v = film.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.pause();
  }, []);

  return (
    <section id="top" className="relative h-svh min-h-[600px] w-full overflow-hidden bg-ink">
      {/* filmen: øverst på mobil, til høyre på PC. Kantene tones ut i den svarte bakgrunnen. */}
      <div className="absolute inset-x-0 top-20 mx-auto aspect-square max-h-[52svh] md:inset-y-[8%] md:left-auto md:right-[2%] md:top-[8%] md:mx-0 md:aspect-auto md:h-[84%] md:max-h-none md:w-[60%]" aria-hidden>
        <video
          ref={film}
          className="h-full w-full object-cover [mask-image:radial-gradient(ellipse_at_center,black_42%,transparent_72%)]"
          src="/media/nh3.mp4"
          poster="/media/nh3-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-16 md:justify-center md:px-10 md:pb-0">
        <div className="max-w-xl md:pt-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-off/55">{t.etikett}</p>
          {/* Hovedoverskriften (h1) på forsiden: det Google leser som «hva siden handler om» */}
          <h1 className="mt-5 font-tight text-[clamp(2.1rem,4.4vw,4.75rem)] font-light leading-[1] tracking-[-0.035em]">
            <span className="sr-only">Sitka: </span>
            <Linjer linjer={t.tittel} farger={["text-off", "text-off/45"]} />
          </h1>
          <p className="mt-6 max-w-sm font-tight text-[15px] leading-relaxed text-off/65 md:text-base">{t.ingress}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Knapp href={sider.teknologi[lang]}>{t.utforsk}</Knapp>
            <a href="#kontakt" className="font-tight text-[14px] text-off/70 underline decoration-off/25 underline-offset-[6px] transition-colors hover:text-off hover:decoration-red">
              {t.kontakt}
            </a>
          </div>
        </div>
      </div>

      {/* liten forklaring til filmen, som en figurtekst */}
      <p className="absolute right-5 top-20 z-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-off/45 md:bottom-8 md:right-10 md:top-auto">
        <span className="text-red">NH₃</span>
        <span className="block h-px w-8 bg-off/30" />
        {t.molekyl}
      </p>
    </section>
  );
}
