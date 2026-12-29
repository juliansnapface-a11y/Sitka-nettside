"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { innhold } from "./innhold";
import { useSprak } from "./Sprak";
import { Etikett, Linjer, Tone, ease } from "./ny/Animasjon";
import Foto from "./ny/Foto";
import { sider } from "@/lib/sprak";

// Løsningen: strøet kunden har + Sitka strøtilskudd = strø med biokull, og tre punkter med tynne streker over (som en teknisk oversikt)
export default function Solution() {
  const lang = useSprak();
  const t = innhold[lang].losning;
  const rad = useRef<HTMLDivElement>(null);
  const radSynlig = useInView(rad, { once: true, margin: "-10% 0px" });

  return (
    <section id="losningen" className="border-t border-off/10 bg-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Etikett nr={t.nr}>{t.etikett}</Etikett>
            <h2 className="mt-8 font-tight text-[clamp(1.8rem,3.4vw,3.6rem)] font-light leading-[1.04] tracking-[-0.03em]">
              <Linjer linjer={[t.tittel]} />
            </h2>
          </div>
          <Tone className="md:col-span-4 md:col-start-9 md:pt-16">
            <p className="font-tight text-base leading-relaxed text-off/60 md:text-[16px]">{t.tekst}</p>
          </Tone>
        </div>

        {/* strøet du har + Sitka strøtilskudd = strø med biokull */}
        <div className="mt-16 grid grid-cols-2 gap-4 md:mt-16 md:gap-6">
          <div>
            <Foto navn="flis" ramme="aspect-[4/3]" sizes="(min-width: 768px) 45vw, 50vw" />
            <p className="mt-2 font-tight text-lg font-light md:text-2xl">{t.flis}</p>
          </div>
          <div>
            <Foto navn="biokull" ramme="aspect-[4/3]" sizes="(min-width: 768px) 45vw, 50vw" />
            <p className="mt-2 font-tight text-lg font-light md:text-2xl">
              <span className="text-off/40">+ </span>
              {t.biokull}
              <span className="text-off/40"> = </span>
              <span className="text-red">{t.resultat}</span>
            </p>
          </div>
        </div>

        <div ref={rad} className="mt-20 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-10">
          {t.kort.map((k, i) => (
            <div key={k.nr} className="relative pt-8">
              <motion.span
                className="absolute left-0 top-0 block h-px w-full origin-left bg-off/20"
                initial={false}
                animate={radSynlig ? { scaleX: 1 } : undefined}
                transition={{ duration: 1.4, delay: i * 0.15, ease }}
              />
              <motion.span
                className="absolute left-0 top-0 block h-px w-12 origin-left bg-red"
                initial={false}
                animate={radSynlig ? { scaleX: 1 } : undefined}
                transition={{ duration: 1, delay: 0.4 + i * 0.15, ease }}
              />
              <Tone delay={0.2 + i * 0.12}>
                <p className="font-mono text-[10px] tracking-[0.18em] text-off/40">{k.nr}</p>
                <h3 className="mt-4 font-tight text-2xl font-light tracking-[-0.02em]">{k.tittel}</h3>
                <p className="mt-4 font-tight text-[14px] leading-relaxed text-off/55">{k.tekst}</p>
              </Tone>
            </div>
          ))}
        </div>

        <Tone className="mt-20">
          <a href={sider.problem[lang]} className="group inline-flex items-center gap-3 font-tight text-[14px] text-off/75 transition-colors hover:text-off">
            {t.lesMer}
            <span className="transition-transform duration-500 group-hover:translate-x-1.5">→</span>
          </a>
        </Tone>
      </div>
    </section>
  );
}
