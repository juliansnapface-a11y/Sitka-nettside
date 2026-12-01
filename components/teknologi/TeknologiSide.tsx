"use client";

// Teknologisiden: hvordan Sitka-strø virker, forklart på et mer avansert nivå.
// Teksten ligger i components/teknologi/tekst.ts

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import SmoothScroll from "../SmoothScroll";
import Toppmeny from "../ny/Toppmeny";
import Bunn from "../ny/Bunn";
import { Etikett, Knapp, Linjer, ScrollOrd, Tone, ease } from "../ny/Animasjon";
import { kontakt } from "../innhold";
import Partikler from "./Partikler";
import Eksplodert from "./Eksplodert";
import Pyrolyse from "./Pyrolyse";
import Porer from "./Porer";
import Kjemi from "./Kjemi";
import { teknologiTekst, type TeknologiTekst } from "./tekst";
import type { Sprak } from "@/lib/sprak";

function Topp({ t }: { t: TeknologiTekst["hero"] }) {
  const [klar, setKlar] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setKlar(true), []);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative h-svh min-h-[640px] overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <Partikler />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
      <motion.div style={{ y, opacity: fade }} className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-24 md:px-10 md:pb-28">
        <Tone play={klar} delay={0.1} y={10}>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-off/55">{t.etikett}</p>
        </Tone>
        <h1 className="mt-5 max-w-5xl font-tight text-[clamp(2.6rem,6.4vw,6.75rem)] font-light leading-[1] tracking-[-0.035em]">
          <Linjer linjer={t.tittel} play={klar} delay={0.2} farger={["text-off", "text-off/45"]} />
        </h1>
        <Tone play={klar} delay={0.7} className="mt-7">
          <p className="max-w-md font-tight text-base leading-relaxed text-off/65 md:text-[17px]">{t.ingress}</p>
        </Tone>
      </motion.div>
      <a
        href="#intro"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-off/45 transition-colors hover:text-off md:bottom-8"
      >
        {t.scroll}
        <span className="relative block h-8 w-px overflow-hidden bg-off/15">
          <motion.span
            className="absolute left-0 top-0 block h-3 w-px bg-red"
            animate={{ y: ["-100%", "270%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </a>
    </section>
  );
}

function Karbon({ t }: { t: TeknologiTekst["karbon"] }) {
  const ref = useRef<HTMLOListElement>(null);
  const synlig = useInView(ref, { once: true, margin: "-15% 0px" });
  return (
    <section id="karbon" className="border-t border-off/10 bg-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
        <Etikett nr={t.nr}>{t.etikett}</Etikett>
        <div className="mt-8 grid gap-10 md:grid-cols-12">
          <h2 className="font-tight text-[clamp(2.2rem,4.8vw,5rem)] font-light leading-[1.04] tracking-[-0.03em] md:col-span-7">
            <Linjer linjer={[t.tittel]} />
          </h2>
          <Tone className="md:col-span-4 md:col-start-9 md:pt-4">
            <p className="font-tight text-base leading-relaxed text-off/60 md:text-[17px]">{t.tekst}</p>
          </Tone>
        </div>

        {/* karbonets vei: en linje som tegnes fra lufta til jorda */}
        <ol ref={ref} className="relative mt-20 grid gap-10 md:mt-28 md:grid-cols-5 md:gap-0">
          <span className="absolute left-[5px] top-2 hidden h-px w-[calc(100%-10px)] bg-off/12 md:block" />
          <motion.span
            className="absolute left-[5px] top-2 hidden h-px w-[calc(100%-10px)] origin-left bg-red md:block"
            initial={{ scaleX: 0 }}
            animate={synlig ? { scaleX: 1 } : undefined}
            transition={{ duration: 2.4, ease }}
          />
          <span className="absolute bottom-2 left-[5px] top-2 w-px bg-off/12 md:hidden" />
          <motion.span
            className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-red md:hidden"
            initial={{ scaleY: 0 }}
            animate={synlig ? { scaleY: 1 } : undefined}
            transition={{ duration: 2.4, ease }}
          />
          {t.flyt.map((f, i) => (
            <motion.li
              key={f.navn}
              className="relative pl-8 md:pl-0 md:pr-6 md:pt-10"
              initial={{ opacity: 0, y: 14 }}
              animate={synlig ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.4, ease }}
            >
              <span className={`absolute left-0 top-[3px] block h-[11px] w-[11px] rounded-full border ${i === 2 ? "border-red bg-red" : "border-off/60 bg-ink"}`} />
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-off/40">{f.tekst}</p>
              <p className={`mt-2 font-tight text-2xl font-light tracking-[-0.02em] ${i === 2 ? "text-red" : ""}`}>{f.navn}</p>
            </motion.li>
          ))}
        </ol>

        <Tone className="mt-20 grid gap-6 border-t border-off/10 pt-8 md:mt-28 md:grid-cols-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-off/40 md:col-span-3">H/C</p>
          <p className="max-w-2xl font-tight text-base leading-relaxed text-off/65 md:col-span-8 md:col-start-5 md:text-[17px]">{t.stabilitet}</p>
        </Tone>
      </div>
    </section>
  );
}

function Spesifikasjoner({ t }: { t: TeknologiTekst["spesifikasjoner"] }) {
  const ref = useRef<HTMLDListElement>(null);
  const synlig = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <section id="spesifikasjoner" className="border-t border-off/10 bg-ink">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-28 md:grid-cols-12 md:gap-10 md:px-10 md:py-40">
        <div className="md:col-span-4">
          <Etikett nr={t.nr}>{t.etikett}</Etikett>
          <h2 className="mt-8 font-tight text-[clamp(2.2rem,4vw,4.2rem)] font-light leading-[1.04] tracking-[-0.03em]">
            <Linjer linjer={[t.tittel]} />
          </h2>
        </div>
        <dl ref={ref} className="md:col-span-7 md:col-start-6">
          {t.rader.map((r, i) => (
            <motion.div
              key={r.navn}
              className="grid gap-2 border-t border-off/12 py-5 sm:grid-cols-3 sm:gap-6"
              initial={{ opacity: 0, x: -12 }}
              animate={synlig ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: 0.8, delay: i * 0.06, ease }}
            >
              <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-off/40 sm:pt-1">{r.navn}</dt>
              <dd className="font-tight text-[17px] text-off/85 sm:col-span-2">{r.verdi}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Neste({ t }: { t: TeknologiTekst["neste"] }) {
  return (
    <section id="neste" className="relative overflow-hidden border-t border-off/10 bg-ink">
      <div className="pointer-events-none absolute -bottom-1/2 left-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 rounded-full bg-red/15 blur-[120px]" />
      <div className="relative mx-auto max-w-[1440px] px-5 py-32 md:px-10 md:py-48">
        <Etikett nr={t.nr}>{t.etikett}</Etikett>
        <h2 className="mt-8 max-w-5xl font-tight text-[clamp(2.6rem,6.4vw,6.75rem)] font-light leading-[1] tracking-[-0.035em]">
          <Linjer linjer={[t.tittel]} />
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-12">
          <Tone className="md:col-span-5">
            <p className="font-tight text-base leading-relaxed text-off/65 md:text-[17px]">{t.tekst}</p>
            <p className="mt-6 font-tight text-base leading-relaxed text-off/65 md:text-[17px]">{t.kontaktTekst}</p>
            <Knapp href={`mailto:${kontakt.epost}`} className="mt-8">
              {t.knapp}
            </Knapp>
          </Tone>
          <ol className="md:col-span-5 md:col-start-8">
            {t.malinger.map((m, i) => (
              <li key={m} className="flex items-baseline gap-5 border-t border-off/12 py-4">
                <span className="font-mono text-[11px] tracking-[0.15em] text-red">0{i + 1}</span>
                <span className="font-tight text-lg font-light text-off/85">{m}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function TeknologiSide({ lang }: { lang: Sprak }) {
  const t = teknologiTekst[lang];
  return (
    <>
      <SmoothScroll />
      <Toppmeny lang={lang} side="teknologi" />
      <main>
        <Topp t={t.hero} />
        <section id="intro" className="bg-ink">
          <div className="mx-auto max-w-[1440px] px-5 py-32 md:px-10 md:py-48">
            <ScrollOrd
              tekst={t.intro}
              className="max-w-[24ch] font-tight text-[clamp(1.8rem,3.8vw,4rem)] font-light leading-[1.14] tracking-[-0.03em] md:max-w-[28ch]"
            />
          </div>
        </section>
        <Eksplodert t={t.anatomi} />
        <Pyrolyse t={t.pyrolyse} />
        <Porer t={t.porer} />
        <Kjemi t={t.kjemi} />
        <Karbon t={t.karbon} />
        <Spesifikasjoner t={t.spesifikasjoner} />
        <Neste t={t.neste} />
      </main>
      <Bunn lang={lang} side="teknologi" />
    </>
  );
}
