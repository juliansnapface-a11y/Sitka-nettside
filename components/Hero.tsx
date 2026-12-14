"use client";

import dynamic from "next/dynamic";
import { innhold } from "./innhold";
import { useSprak } from "./Sprak";
import { Knapp, Linjer, Tone } from "./ny/Animasjon";
import { sider } from "@/lib/sprak";

// 3D-skiva lastes bare i nettleseren
const RingScene = dynamic(() => import("./RingScene"), { ssr: false });

// Toppen av forsiden: svart og rolig, med den røde årring-skiva (står stille) og en stor, lett overskrift
export default function Hero() {
  const lang = useSprak();
  const t = innhold[lang].hero;

  return (
    <section id="top" className="relative h-svh min-h-[640px] w-full overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <RingScene />
      </div>
      {/* mørkere nederst, så teksten er lett å lese */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent md:via-transparent" />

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

    </section>
  );
}
