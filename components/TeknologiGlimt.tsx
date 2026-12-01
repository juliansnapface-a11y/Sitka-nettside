"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { innhold } from "./innhold";
import { useSprak } from "./Sprak";
import { Etikett, Knapp } from "./ny/Animasjon";
import { sider } from "@/lib/sprak";

// 3D-skivene fra teknologisiden lastes bare i nettleseren
const Skiver = dynamic(() => import("./teknologi/Smakebit"), { ssr: false });

// Smakebit av teknologisiden: de fem skivene glir fra hverandre mens du scroller,
// med tekst og knapp til teknologisiden.
export default function TeknologiGlimt() {
  const lang = useSprak();
  const t = innhold[lang].teknologi;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const ut = useTransform(scrollYProgress, [0.25, 0.7], [0, 0.29]);
  const tekstOpacity = useTransform(scrollYProgress, [0.35, 0.6], [0, 1]);
  const tekstY = useTransform(scrollYProgress, [0.35, 0.6], [40, 0]);

  return (
    <section ref={ref} id="teknologi" className="relative h-[200vh] border-t border-off/10 bg-ink">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* svak rød glød bak skivene */}
        <div className="pointer-events-none absolute left-1/2 top-[38%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red/12 blur-[110px] md:left-[64%] md:top-1/2" />
        <div className="absolute inset-x-0 top-12 h-[58%] md:inset-0 md:h-full" aria-hidden>
          <Skiver progress={ut} />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent md:bg-gradient-to-r md:from-ink/80 md:via-transparent" />

        <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto flex max-w-[1440px] justify-between px-5 pt-24 md:px-10 md:pt-28">
          <Etikett nr={t.nr}>{t.etikett}</Etikett>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-off/45 md:block">{t.merke}</span>
        </div>

        <motion.div
          style={{ opacity: tekstOpacity, y: tekstY }}
          className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 pb-14 md:px-10 md:pb-20"
        >
          <h2 className="max-w-xl font-tight text-[clamp(1.8rem,3.4vw,3.5rem)] font-light leading-[1.02] tracking-[-0.035em]">{t.tittel}</h2>
          <p className="mt-5 max-w-md font-tight text-base leading-relaxed text-off/70">{t.tekst}</p>
          <Knapp href={sider.teknologi[lang]} className="mt-7">
            {t.knapp}
          </Knapp>
        </motion.div>
      </div>
    </section>
  );
}
