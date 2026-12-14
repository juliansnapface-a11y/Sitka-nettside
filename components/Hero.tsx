"use client";

import Image from "next/image";
import { innhold } from "./innhold";
import { useSprak } from "./Sprak";
import { bilder, bildeTekst } from "./bilder";
import { Kreditt } from "./Photo";
import { Knapp, Linjer, Tone } from "./ny/Animasjon";
import { sider } from "@/lib/sprak";

// Toppen av forsiden: et stort, stillestående bilde av sitkagranskog med en stor, lett overskrift oppå.
// Vil du bytte bilde? Endre «bilder.sitkagran» under til et annet bilde fra components/bilder.ts
export default function Hero() {
  const lang = useSprak();
  const t = innhold[lang].hero;
  const b = bilder.sitkagran;

  return (
    <section id="top" className="relative h-svh min-h-[640px] w-full overflow-hidden bg-ink">
      <Image src={b.src} alt={bildeTekst(b, lang).alt} fill priority sizes="100vw" className="object-cover" />
      {/* mørkere nederst og øverst, så teksten og menyen er lette å lese */}
      <div className="pointer-events-none absolute inset-0 bg-ink/35" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/90 to-transparent" />

      <div
        className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-24 md:px-10 md:pb-28"
      >
        <Tone>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-off/55">{t.etikett}</p>
        </Tone>
        <div className="mt-5 grid items-end gap-8 md:grid-cols-12">
          {/* Hovedoverskriften (h1) på forsiden: det Google leser som «hva siden handler om» */}
          <h1 className="font-tight text-[clamp(2.6rem,6.4vw,6.75rem)] font-light leading-[1] tracking-[-0.035em] md:col-span-8">
            <span className="sr-only">Sitka: </span>
            <Linjer linjer={t.tittel} farger={["text-off", "text-off/45"]} />
          </h1>
          <Tone className="md:col-span-4 md:pb-3">
            <p className="max-w-sm font-tight text-base leading-relaxed text-off/65 md:text-[17px]">{t.ingress}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Knapp href={sider.teknologi[lang]}>{t.utforsk}</Knapp>
              <a href="#kontakt" className="font-tight text-[15px] text-off/70 underline decoration-off/25 underline-offset-[6px] transition-colors hover:text-off hover:decoration-red">
                {t.kontakt}
              </a>
            </div>
          </Tone>
        </div>
      </div>

      {/* fotograf og lisens (lisensen krever at det vises) */}
      <p className="absolute bottom-4 left-5 right-5 z-10 text-right font-mono text-[10px] uppercase tracking-[0.12em] text-off/40 md:right-10">
        <Kreditt b={b} />
      </p>
    </section>
  );
}
