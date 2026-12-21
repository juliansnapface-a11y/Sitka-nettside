"use client";

import dynamic from "next/dynamic";
import { innhold } from "./innhold";
import { useSprak } from "./Sprak";
import { Etikett, Knapp } from "./ny/Animasjon";
import { sider } from "@/lib/sprak";

// 3D-skivene fra teknologisiden lastes bare i nettleseren
const Skiver = dynamic(() => import("./teknologi/Smakebit"), { ssr: false });

// Smakebit av teknologisiden: de fem skivene (står stille), med tekst og knapp til teknologisiden.
export default function TeknologiGlimt() {
  const lang = useSprak();
  const t = innhold[lang].teknologi;

  return (
    <section id="teknologi" className="border-t border-off/10 bg-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="flex justify-between">
          <Etikett nr={t.nr}>{t.etikett}</Etikett>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-off/45 md:block">{t.merke}</span>
        </div>

        <div className="mt-10 grid items-center gap-8 md:mt-12 md:grid-cols-12 md:gap-10">
          <div className="relative h-[46svh] min-h-[300px] md:col-span-7 md:h-[60svh] md:max-h-[560px]" aria-hidden>
            {/* svak rød glød bak skivene */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red/12 blur-[100px]" />
            <Skiver />
          </div>
          <div className="md:col-span-5">
            <h2 className="font-tight text-[clamp(1.8rem,3.4vw,3.6rem)] font-light leading-[1.04] tracking-[-0.03em]">{t.tittel}</h2>
            <p className="mt-5 max-w-md font-tight text-[14px] leading-relaxed text-off/65 md:text-base">{t.tekst}</p>
            <Knapp href={sider.teknologi[lang]} className="mt-7">
              {t.knapp}
            </Knapp>
          </div>
        </div>
      </div>
    </section>
  );
}
