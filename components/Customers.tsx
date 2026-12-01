"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { innhold } from "./innhold";
import { useSprak } from "./Sprak";
import { Etikett, Linjer, ease } from "./ny/Animasjon";

// For hvem: en enkel liste med tynne streker mellom radene
export default function Customers() {
  const t = innhold[useSprak()].kunder;
  const ref = useRef<HTMLUListElement>(null);
  const synlig = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section id="kunder" className="border-t border-off/10 bg-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
        <Etikett nr={t.nr}>{t.etikett}</Etikett>
        <h2 className="mt-8 font-tight text-[clamp(2.2rem,4.8vw,5rem)] font-light leading-[1.04] tracking-[-0.03em]">
          <Linjer linjer={[t.tittel]} />
        </h2>
        <ul ref={ref} className="mt-16 md:mt-24">
          {t.liste.map((k, i) => (
            <motion.li
              key={k.navn}
              className="group relative grid gap-3 border-t border-off/12 py-8 md:grid-cols-12 md:items-baseline md:gap-10 md:py-10"
              initial={{ opacity: 0, y: 30 }}
              animate={synlig ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 1, delay: i * 0.1, ease }}
            >
              <span className="absolute left-0 top-[-1px] block h-px w-0 bg-red transition-[width] duration-700 group-hover:w-full" />
              <span className="font-mono text-[11px] tracking-[0.18em] text-off/35 transition-colors group-hover:text-red md:col-span-1">0{i + 1}</span>
              <h3 className="font-tight text-3xl font-light tracking-[-0.02em] md:col-span-5 md:text-5xl">{k.navn}</h3>
              <p className="font-tight text-base leading-relaxed text-off/55 md:col-span-5 md:col-start-8 md:text-[17px]">{k.tekst}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
