"use client";

import { innhold } from "./innhold";
import { useSprak } from "./Sprak";
import { Etikett, Knapp } from "./ny/Animasjon";
import { sider } from "@/lib/sprak";

// Pyrolyse-filmen i en fast ramme (starter bare når du trykker på play), med tekst og knapp til teknologisiden.
export default function TeknologiGlimt() {
  const lang = useSprak();
  const t = innhold[lang].teknologi;

  return (
    <section id="teknologi" className="border-t border-off/10 bg-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
        <div className="flex justify-between">
          <Etikett nr={t.nr}>{t.etikett}</Etikett>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-off/45 md:block">{t.merke}</span>
        </div>

        <div className="mt-12 grid items-end gap-10 md:mt-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <video
              className="aspect-video w-full rounded-md bg-[#140a09] object-cover"
              src="/media/pyrolyse.mp4"
              poster="/media/pyrolyse-poster.jpg"
              controls
              muted
              playsInline
              preload="metadata"
            />
          </div>
          <div className="md:col-span-5">
            <h2 className="font-tight text-[clamp(2.2rem,4.2vw,4.4rem)] font-light leading-[1.02] tracking-[-0.035em]">{t.tittel}</h2>
            <p className="mt-6 max-w-md font-tight text-base leading-relaxed text-off/70 md:text-[17px]">{t.tekst}</p>
            <Knapp href={sider.teknologi[lang]} className="mt-8">
              {t.knapp}
            </Knapp>
          </div>
        </div>
      </div>
    </section>
  );
}
