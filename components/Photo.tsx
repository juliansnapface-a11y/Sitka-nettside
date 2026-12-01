"use client";

import { bildeTekst, type Bilde } from "./bilder";
import { innhold } from "./innhold";
import { useSprak } from "./Sprak";

// Liten bildetekst med fotograf og lisens (lisensen krever at vi viser dette)
export function Kreditt({ b, className = "" }: { b: Bilde; className?: string }) {
  const lang = useSprak();
  const t = bildeTekst(b, lang);
  return (
    <span className={className}>
      {t.tekst} · {innhold[lang].foto}:{" "}
      {b.kilde ? (
        <a href={b.kilde} target="_blank" rel="noreferrer" className="underline decoration-current/30 underline-offset-2 hover:text-red">
          {b.fotograf}
        </a>
      ) : (
        b.fotograf
      )}
      {t.lisens && (
        <>
          ,{" "}
          {b.lisensUrl ? (
            <a href={b.lisensUrl} target="_blank" rel="noreferrer" className="underline decoration-current/30 underline-offset-2 hover:text-red">
              {t.lisens}
            </a>
          ) : (
            t.lisens
          )}
        </>
      )}
    </span>
  );
}
