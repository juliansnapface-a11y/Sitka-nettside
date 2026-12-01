"use client";

import { innhold } from "./innhold";
import { useSprak } from "./Sprak";
import { ScrollOrd } from "./ny/Animasjon";

// Stor tekst rett under toppen, som lyser opp ord for ord når du scroller
export default function Intro() {
  const t = innhold[useSprak()];
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
        <ScrollOrd
          tekst={t.intro}
          className="max-w-[22ch] font-tight text-[clamp(1.7rem,3.4vw,3.5rem)] font-light leading-[1.12] tracking-[-0.03em] md:max-w-[26ch]"
        />
      </div>
    </section>
  );
}
