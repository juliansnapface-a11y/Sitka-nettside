"use client";

// Et ekte bilde i ekte farger som åpner seg når det kommer inn på skjermen og zoomer sakte mens du scroller.
// Fotograf og lisens vises under bildet (lisensen krever det).

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { bilder, bildeTekst, type BildeNavn } from "../bilder";
import { Kreditt } from "../Photo";
import { useSprak } from "../Sprak";

const ease = [0.65, 0, 0.35, 1] as const;

export default function Foto({
  navn,
  className = "",
  ramme = "aspect-[4/3]",
  sizes = "100vw",
  posisjon = "center",
}: {
  navn: BildeNavn;
  className?: string;
  ramme?: string;
  sizes?: string;
  posisjon?: string;
}) {
  const b = bilder[navn];
  const lang = useSprak();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1.02]);
  // Ser etter selve rammen (ikke det klippede bildet), ellers merker ikke nettleseren at bildet er synlig
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <figure ref={ref} className={className}>
      <motion.div
        className={`relative w-full overflow-hidden rounded-md bg-[#140a09] ${ramme}`}
        initial={{ clipPath: "inset(12% 12% 12% 12% round 6px)", opacity: 0.3 }}
        animate={inView ? { clipPath: "inset(0% 0% 0% 0% round 6px)", opacity: 1 } : undefined}
        transition={{ duration: 1.5, ease }}
      >
        <motion.div style={{ scale }} className="absolute inset-0 will-change-transform">
          <Image src={b.src} alt={bildeTekst(b, lang).alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: posisjon }} />
        </motion.div>
      </motion.div>
      <figcaption className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-off/35">
        <Kreditt b={b} />
      </figcaption>
    </figure>
  );
}
