"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { innhold } from "./innhold";
import { useSprak } from "./Sprak";
import { useLoaded } from "./Text";
import { Knapp, Linjer, Tone } from "./ny/Animasjon";
import { sider } from "@/lib/sprak";

// 3D-skiva lastes bare i nettleseren
const RingScene = dynamic(() => import("./RingScene"), { ssr: false });

// Toppen av forsiden: svart og rolig, med den røde årring-skiva som snurrer og en stor, lett overskrift
export default function Hero() {
  const loaded = useLoaded();
  const lang = useSprak();
  const t = innhold[lang].hero;
  const [pause, setPause] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const skiveScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

  return (
    <section id="top" ref={ref} className="relative h-svh min-h-[640px] w-full overflow-hidden bg-ink">
      <motion.div style={{ scale: skiveScale, opacity: fade }} className="absolute inset-0">
        <RingScene pause={pause} />
      </motion.div>
      {/* mørkere nederst, så teksten er lett å lese */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent md:via-transparent" />

      <motion.div
        style={{ y, opacity: fade }}
        className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-24 md:px-10 md:pb-28"
      >
        <Tone play={loaded} delay={0.2} y={10}>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-off/55">{t.etikett}</p>
        </Tone>
        <div className="mt-5 grid items-end gap-8 md:grid-cols-12">
          {/* Hovedoverskriften (h1) på forsiden: det Google leser som «hva siden handler om» */}
          <h1 className="font-tight text-[clamp(2.6rem,6.4vw,6.75rem)] font-light leading-[1] tracking-[-0.035em] md:col-span-8">
            <span className="sr-only">Sitka: </span>
            <Linjer linjer={t.tittel} play={loaded} delay={0.3} farger={["text-off", "text-off/45"]} />
          </h1>
          <Tone play={loaded} delay={0.8} className="md:col-span-4 md:pb-3">
            <p className="max-w-sm font-tight text-base leading-relaxed text-off/65 md:text-[17px]">{t.ingress}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Knapp href={sider.teknologi[lang]}>{t.utforsk}</Knapp>
              <a href="#kontakt" className="font-tight text-[15px] text-off/70 underline decoration-off/25 underline-offset-[6px] transition-colors hover:text-off hover:decoration-red">
                {t.kontakt}
              </a>
            </div>
          </Tone>
        </div>
      </motion.div>

      {/* nederste linje: scroll-hint og pauseknapp */}
      <div className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1440px] items-center justify-between px-5 pb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-off/45 md:px-10 md:pb-8">
        <span className="flex items-center gap-3">
          <span className="relative block h-8 w-px overflow-hidden bg-off/15">
            <motion.span
              className="absolute left-0 top-0 block h-3 w-px bg-red"
              animate={pause ? undefined : { y: ["-100%", "270%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          {t.scroll}
        </span>
        <button
          onClick={() => setPause((p) => !p)}
          aria-pressed={pause}
          className="flex items-center gap-2.5 uppercase transition-colors hover:text-off"
        >
          <span aria-hidden className="flex h-3 w-3 items-center justify-center gap-[3px]">
            {pause ? (
              <span className="block h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-current" />
            ) : (
              <>
                <span className="block h-3 w-[3px] bg-current" />
                <span className="block h-3 w-[3px] bg-current" />
              </>
            )}
          </span>
          {pause ? t.spill : t.pause}
        </button>
      </div>
    </section>
  );
}
