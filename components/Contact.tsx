"use client";

import { innhold, kontakt } from "./innhold";
import { useSprak } from "./Sprak";
import { Etikett, Knapp, Linjer, Tone } from "./ny/Animasjon";

// Kontakt nederst på forsiden
export default function Contact() {
  const t = innhold[useSprak()].kontakt;
  return (
    <section id="kontakt" className="relative overflow-hidden border-t border-off/10 bg-ink">
      {/* svak rød glød i bakgrunnen */}
      <div className="pointer-events-none absolute -bottom-1/2 left-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 rounded-full bg-red/15 blur-[120px]" />
      <div className="relative mx-auto max-w-[1440px] px-5 py-32 md:px-10 md:py-48">
        <Etikett>{t.etikett}</Etikett>
        <h2 className="mt-8 max-w-5xl font-tight text-[clamp(2.6rem,6.4vw,6.75rem)] font-light leading-[1] tracking-[-0.035em]">
          <Linjer linjer={[t.tittel]} />
        </h2>
        <Tone className="mt-10 grid gap-8 md:grid-cols-12">
          <p className="max-w-md font-tight text-base leading-relaxed text-off/60 md:col-span-5 md:text-[17px]">{t.tekst}</p>
          <div className="flex flex-col items-start gap-4 md:col-span-5 md:col-start-8">
            {kontakt.epost ? (
              <>
                <Knapp href={`mailto:${kontakt.epost}`}>{t.sendEpost}</Knapp>
                <a href={`mailto:${kontakt.epost}`} className="font-mono text-[12px] tracking-[0.08em] text-off/50 transition-colors hover:text-off">
                  {kontakt.epost}
                </a>
              </>
            ) : (
              <p className="font-mono text-[12px] text-off/50">{t.epostSnart}</p>
            )}
          </div>
        </Tone>
      </div>
    </section>
  );
}
