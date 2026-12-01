"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { innhold } from "./innhold";
import { useSprak } from "./Sprak";
import { Etikett, Knapp } from "./ny/Animasjon";
import { sider } from "@/lib/sprak";

// Pyrolyse-filmen starter som et lite vindu og vokser til hele skjermen mens du scroller.
// Så kommer teksten og knappen til teknologisiden.
export default function TeknologiGlimt() {
  const lang = useSprak();
  const t = innhold[lang].teknologi;
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const clip = useTransform(
    scrollYProgress,
    [0, 0.55],
    ["inset(22% 26% 22% 26% round 8px)", "inset(0% 0% 0% 0% round 0px)"],
  );
  const videoScale = useTransform(scrollYProgress, [0, 0.55], [1.25, 1]);
  const tekstOpacity = useTransform(scrollYProgress, [0.5, 0.75], [0, 1]);
  const tekstY = useTransform(scrollYProgress, [0.5, 0.75], [40, 0]);
  const morke = useTransform(scrollYProgress, [0.4, 0.75], [0, 0.7]);

  // Filmen spiller bare mens den er synlig
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="teknologi" className="relative h-[220vh] border-t border-off/10 bg-ink">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0">
          <motion.video
            ref={video}
            style={{ scale: videoScale }}
            className="h-full w-full object-cover"
            src="/media/pyrolyse.mp4"
            poster="/media/pyrolyse-poster.jpg"
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
          />
          <motion.div style={{ opacity: morke }} className="absolute inset-0 bg-ink" />
        </motion.div>

        <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto flex max-w-[1440px] justify-between px-5 pt-24 md:px-10 md:pt-28">
          <Etikett nr={t.nr}>{t.etikett}</Etikett>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-off/45 md:block">{t.merke}</span>
        </div>

        <motion.div
          style={{ opacity: tekstOpacity, y: tekstY }}
          className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 pb-16 md:px-10 md:pb-24"
        >
          <h2 className="max-w-3xl font-tight text-[clamp(2.2rem,5.2vw,5.5rem)] font-light leading-[1.02] tracking-[-0.035em]">{t.tittel}</h2>
          <p className="mt-6 max-w-md font-tight text-base leading-relaxed text-off/70 md:text-[17px]">{t.tekst}</p>
          <Knapp href={sider.teknologi[lang]} className="mt-8">
            {t.knapp}
          </Knapp>
        </motion.div>
      </div>
    </section>
  );
}
