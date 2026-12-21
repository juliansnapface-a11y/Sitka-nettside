"use client";

// Et ekte bilde i ekte farger. Står helt stille (ingen zoom eller animasjon).
// Fotograf og lisens vises under bildet (lisensen krever det).

import Image from "next/image";
import { bilder, bildeTekst, type BildeNavn } from "../bilder";
import { Kreditt } from "../Photo";
import { useSprak } from "../Sprak";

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

  return (
    <figure className={className}>
      <div className={`relative w-full overflow-hidden rounded-md bg-[#140a09] ${ramme}`}>
        <Image src={b.src} alt={bildeTekst(b, lang).alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: posisjon }} />
      </div>
      <figcaption className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-off/35">
        <Kreditt b={b} />
      </figcaption>
    </figure>
  );
}
