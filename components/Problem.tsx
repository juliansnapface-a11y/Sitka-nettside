"use client";

import { innhold } from "./innhold";
import { useSprak } from "./Sprak";
import { Etikett, Linjer, Tone } from "./ny/Animasjon";
import Foto from "./ny/Foto";
import { sider } from "@/lib/sprak";

// Problemet: ammoniakk i stallen og sitkagran i naturen. Bilde og tekst annenhver side.
export default function Problem() {
  const lang = useSprak();
  const t = innhold[lang].problem;
  return (
    <section id="problemet" className="border-t border-off/10 bg-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <Etikett nr={t.nr}>{t.etikett}</Etikett>
        <h2 className="mt-8 max-w-4xl font-tight text-[clamp(1.8rem,3.4vw,3.6rem)] font-light leading-[1.04] tracking-[-0.03em]">
          <Linjer linjer={[t.tittel]} />
        </h2>

        <div className="mt-14 space-y-20 md:mt-20 md:space-y-28">
          {t.punkter.map((p, i) => (
            <div key={p.tittel} className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
              <Foto
                navn={p.bilde}
                sizes="(min-width: 768px) 58vw, 100vw"
                className={`md:col-span-7 ${i % 2 ? "md:order-2 md:col-start-6" : ""}`}
              />
              <Tone className={`md:col-span-4 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-9"}`}>
                <p className="font-mono text-[10px] tracking-[0.18em] text-red">0{i + 1}</p>
                <h3 className="mt-4 font-tight text-2xl font-light leading-tight tracking-[-0.02em] md:text-3xl">{p.tittel}</h3>
                <p className="mt-5 font-tight text-base leading-relaxed text-off/60 md:text-[16px]">{p.tekst}</p>
              </Tone>
            </div>
          ))}
        </div>

        <Tone className="mt-14 md:mt-20">
          <a href={sider.problem[lang]} className="group inline-flex items-center gap-3 font-tight text-[14px] text-off/75 transition-colors hover:text-off">
            {t.lesMer}
            <span className="transition-transform duration-500 group-hover:translate-x-1.5">→</span>
          </a>
        </Tone>
      </div>
    </section>
  );
}
