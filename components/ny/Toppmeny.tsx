"use client";

// Menyen øverst på alle sidene: logo til venstre, få lenker til høyre. Gjemmer seg når du scroller ned.

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { innhold } from "../innhold";
import { SprakBytter } from "../Sprak";
import { sider, type Side, type Sprak } from "@/lib/sprak";
import { ease } from "./Animasjon";

export function menyLenker(lang: Sprak, side: Side) {
  const m = innhold[lang].meny;
  return [
    { side: "teknologi" as Side, href: sider.teknologi[lang], tekst: m.teknologi },
    { side: "problem" as Side, href: sider.problem[lang], tekst: m.problem },
    { side: "baerekraft" as Side, href: sider.baerekraft[lang], tekst: m.baerekraft },
    {
      side: undefined,
      href: side === "forside" ? "#kontakt" : `${sider.forside[lang]}#kontakt`,
      tekst: m.kontakt,
    },
  ];
}

export default function Toppmeny({ lang, side }: { lang: Sprak; side: Side }) {
  const m = innhold[lang].meny;
  const lenker = menyLenker(lang, side);
  const [skjult, setSkjult] = useState(false);
  const [scrollet, setScrollet] = useState(false);
  const [apen, setApen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const forrige = scrollY.getPrevious() ?? 0;
    setSkjult(y > forrige && y > 240);
    setScrollet(y > 40);
  });

  // Lås scrollingen mens mobilmenyen er åpen
  useEffect(() => {
    if (!apen) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [apen]);

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
          scrollet && !apen ? "bg-ink/80 backdrop-blur-md" : "bg-transparent"
        }`}
        initial={false}
        animate={{ y: skjult && !apen ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease }}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-10">
          <a href={sider.forside[lang]} className="group relative z-50 flex items-center gap-2.5" aria-label="Sitka">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/sitka-ikon.svg" alt="" className="h-7 w-7 transition-transform duration-700 group-hover:rotate-90" />
            <span className="font-display text-lg font-bold tracking-[0.16em] text-off">SITKA</span>
          </a>

          <nav className="hidden items-center gap-9 lg:flex" aria-label={m.menyKnapp}>
            {lenker.map((l) => {
              const aktiv = l.side === side;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={aktiv ? "page" : undefined}
                  className={`group relative font-tight text-[15px] transition-colors ${aktiv ? "text-off" : "text-off/65 hover:text-off"}`}
                >
                  {l.tekst}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-red transition-transform duration-500 ${
                      aktiv ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
            <SprakBytter side={side} className="text-off/80" />
          </nav>

          <div className="relative z-50 flex items-center gap-5 lg:hidden">
            <SprakBytter side={side} className="text-off/80" />
            <button
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-off"
              onClick={() => setApen((a) => !a)}
              aria-expanded={apen}
            >
              {apen ? m.lukk : m.menyKnapp}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {apen && (
          <motion.div
            className="fixed inset-0 z-30 flex flex-col justify-end bg-ink px-5 pb-14 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {lenker.map((l, i) => (
              <div key={l.href} className="overflow-hidden border-t border-off/10">
                <motion.a
                  href={l.href}
                  onClick={() => setApen(false)}
                  className="flex items-baseline justify-between py-4 font-tight text-4xl font-light tracking-tight text-off"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{ duration: 0.7, delay: 0.05 + i * 0.06, ease }}
                >
                  {l.tekst}
                  <span className="font-mono text-[11px] text-red">0{i + 1}</span>
                </motion.a>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
