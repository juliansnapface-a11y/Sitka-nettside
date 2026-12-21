// Felles byggeklosser for undersidene (Problemet og løsningen, Bærekraft og Forskning).
// Samme stil som forsiden og teknologisiden: tynn Inter Tight-skrift, små mono-etiketter og tynne streker.

import type { ReactNode } from "react";
import Image from "next/image";
import { bilder, bildeTekst, type BildeNavn } from "@/components/bilder";
import { Kreditt } from "@/components/Photo";
import Toppmeny from "@/components/ny/Toppmeny";
import Bunn from "@/components/ny/Bunn";
import { Etikett, Knapp, Linjer } from "@/components/ny/Animasjon";
import { kontakt } from "@/components/innhold";
import type { Side, Sprak } from "@/lib/sprak";

// Størrelsene som brukes på alle sidene, så alt ser likt ut
export const stil = {
  h1: "font-tight text-[clamp(2.1rem,4.4vw,4.75rem)] font-light leading-[1] tracking-[-0.035em]",
  h2: "font-tight text-[clamp(1.8rem,3.4vw,3.6rem)] font-light leading-[1.04] tracking-[-0.03em]",
  h3: "font-tight text-xl font-light tracking-[-0.02em] md:text-2xl",
  ingress: "font-tight text-base leading-relaxed text-off/65 md:text-lg",
  brod: "font-tight text-[15px] leading-relaxed text-off/65 md:text-base [&_strong]:font-normal [&_strong]:text-off",
  liten: "font-tight text-[14px] leading-relaxed text-off/60",
  mono: "font-mono text-[10px] uppercase tracking-[0.18em]",
  boks: "mx-auto max-w-[1440px] px-5 md:px-10",
};

// Gjør **slik** om til uthevet skrift i en tekst
export function Rik({ tekst }: { tekst: string }) {
  return (
    <>
      {tekst.split(/(\*\*[^*]+\*\*)/g).map((del, i) =>
        del.startsWith("**") ? <strong key={i}>{del.slice(2, -2)}</strong> : <span key={i}>{del}</span>,
      )}
    </>
  );
}

// Samme meny og bunn som på forsiden og teknologisiden
export function SideHeader({ lang, side }: { lang: Sprak; side: Side }) {
  return (
    <>
      <Toppmeny lang={lang} side={side} />
      {/* plass til menyen, som ligger fast øverst */}
      <div id="top" className="h-16 md:h-20" />
    </>
  );
}

export function SideFooter({ lang, side = "forside" }: { lang: Sprak; side?: Side }) {
  return <Bunn lang={lang} side={side} />;
}

// Toppen av en underside: liten etikett, stor tynn overskrift (andre linje grå) og en ingress
export function SideTopp({ kicker, tittel, ingress, children }: { kicker: string; tittel: string[]; ingress: string; children?: ReactNode }) {
  return (
    <section className={`${stil.boks} pb-16 pt-14 md:pb-20 md:pt-20`}>
      <p className={`${stil.mono} text-off/55`}>{kicker}</p>
      <h1 className={`mt-6 ${stil.h1}`}>
        <Linjer linjer={tittel} farger={["text-off", "text-off/45"]} />
      </h1>
      <p className={`mt-8 max-w-2xl ${stil.ingress}`}>{ingress}</p>
      {children}
    </section>
  );
}

// Et kapittel: nummer og overskrift til venstre (står fast mens du leser), innhold til høyre
export function Kapittel({ id, nr, kicker, tittel, children }: { id: string; nr?: string; kicker: string; tittel: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-off/10">
      <div className={`${stil.boks} grid gap-10 py-20 md:grid-cols-12 md:py-28`}>
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <Etikett nr={nr}>{kicker}</Etikett>
            <h2 className={`mt-6 ${stil.h2}`}>{tittel}</h2>
          </div>
        </div>
        <div className="min-w-0 md:col-span-7 md:col-start-6">{children}</div>
      </div>
    </section>
  );
}

// Brede kapitler: overskriften over innholdet (for figurer som trenger hele bredden)
export function BredtKapittel({ id, nr, kicker, tittel, ingress, children }: { id: string; nr?: string; kicker: string; tittel: string; ingress?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-off/10">
      <div className={`${stil.boks} py-20 md:py-28`}>
        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <Etikett nr={nr}>{kicker}</Etikett>
            <h2 className={`mt-6 ${stil.h2}`}>{tittel}</h2>
          </div>
          {ingress && <div className={`md:col-span-4 md:col-start-9 md:pt-14 ${stil.brod}`}>{ingress}</div>}
        </div>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}

// Avsnitt med vanlig brødtekst
export function Avsnitt({ avsnitt }: { avsnitt: string[] }) {
  return (
    <div className={`space-y-5 ${stil.brod}`}>
      {avsnitt.map((a) => (
        <p key={a}>
          <Rik tekst={a} />
        </p>
      ))}
    </div>
  );
}

// Et ekte bilde i ekte farger, med fotograf og lisens under (lisensen krever det)
export function Bilde({
  navn,
  lang,
  className = "",
  position = "center",
  aspect = "aspect-[3/2]",
}: {
  navn: BildeNavn;
  lang: Sprak;
  className?: string;
  position?: string;
  aspect?: string;
}) {
  const b = bilder[navn];
  return (
    <figure className={className}>
      <div className={`relative w-full overflow-hidden rounded-md bg-[#140a09] ${aspect}`}>
        <Image
          src={b.src}
          alt={bildeTekst(b, lang).alt}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      <figcaption className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-off/35">
        <Kreditt b={b} />
      </figcaption>
    </figure>
  );
}

// Faktaboks: tynn strek over, rød mono-overskrift og nummererte linjer
export function Faktaboks({ tittel, punkter, className = "" }: { tittel: string; punkter: string[]; className?: string }) {
  return (
    <aside className={`border-t border-off/15 pt-6 ${className}`}>
      <p className={`${stil.mono} text-red`}>{tittel}</p>
      <ul className="mt-5">
        {punkter.map((p, k) => (
          <li key={p} className="flex gap-5 border-b border-off/10 py-3.5 font-tight text-[14px] leading-relaxed text-off/75 md:text-[15px] [&_strong]:font-normal [&_strong]:text-off">
            <span className="pt-1 font-mono text-[10px] tracking-[0.15em] text-off/35">{String(k + 1).padStart(2, "0")}</span>
            <span>
              <Rik tekst={p} />
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

// Kontakt nederst på undersidene, med svak rød glød bak
const kontaktTekst = {
  no: { etikett: "Kontakt", tittel: "Vil du teste Sitka i stallen?", tekst: "Send oss en e-post, så tar vi kontakt.", knapp: "Send e-post" },
  en: { etikett: "Contact", tittel: "Want to try Sitka in your stable?", tekst: "Send us an email and we will get back to you.", knapp: "Send email" },
};

export function KontaktBlokk({ lang }: { lang: Sprak }) {
  const k = kontaktTekst[lang];
  return (
    <section className="relative overflow-hidden border-t border-off/10">
      <div className="pointer-events-none absolute -bottom-1/2 left-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 rounded-full bg-red/15 blur-[120px]" />
      <div className={`relative ${stil.boks} py-20 md:py-28`}>
        <Etikett>{k.etikett}</Etikett>
        <h2 className={`mt-8 max-w-5xl ${stil.h1}`}>{k.tittel}</h2>
        <div className="mt-8 flex flex-col items-start gap-6">
          <p className={`max-w-md ${stil.brod}`}>{k.tekst}</p>
          <Knapp href={`mailto:${kontakt.epost}`}>{k.knapp}</Knapp>
          <a href={`mailto:${kontakt.epost}`} className="font-mono text-[11px] tracking-[0.08em] text-off/50 transition-colors hover:text-off">
            {kontakt.epost}
          </a>
        </div>
      </div>
    </section>
  );
}
