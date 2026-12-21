// Bunnen på alle sidene: logo, lenker i kolonner og språkvalg

import { innhold, kontakt } from "../innhold";
import { SprakBytter } from "../Sprak";
import { sider, type Side, type Sprak } from "@/lib/sprak";

export default function Bunn({ lang, side }: { lang: Sprak; side: Side }) {
  const t = innhold[lang];
  const sideLenker: { side: Side; tekst: string }[] = [
    { side: "forside", tekst: t.bunn.forside },
    { side: "teknologi", tekst: t.meny.teknologi },
    { side: "problem", tekst: t.meny.problem },
    { side: "baerekraft", tekst: t.meny.baerekraft },
    { side: "forskning", tekst: t.meny.forskning },
  ];
  const overskrift = "font-mono text-[10px] uppercase tracking-[0.18em] text-off/40";
  const lenke = "font-tight text-[14px] text-off/75 transition-colors hover:text-off";

  return (
    <footer className="border-t border-off/10 bg-ink">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:grid-cols-12 md:px-10 md:py-20">
        <div className="md:col-span-5">
          <a href={sider.forside[lang]} className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/sitka-ikon.svg" alt="" className="h-8 w-8" />
            <span className="font-display text-xl font-bold tracking-[0.16em]">SITKA</span>
          </a>
          <p className="mt-5 max-w-xs font-tight text-[14px] leading-relaxed text-off/50">{t.bunn.slagord}</p>
        </div>

        <div className="md:col-span-3">
          <h2 className={overskrift}>{t.bunn.sider}</h2>
          <ul className="mt-5 space-y-3">
            {sideLenker.map((l) => (
              <li key={l.side}>
                <a href={sider[l.side][lang]} aria-current={l.side === side ? "page" : undefined} className={lenke}>
                  {l.tekst}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className={overskrift}>{t.bunn.kontakt}</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <a href={`mailto:${kontakt.epost}`} className={`${lenke} break-all`}>
                {kontakt.epost}
              </a>
            </li>
            {kontakt.instagram && (
              <li>
                <a href={`https://instagram.com/${kontakt.instagram}`} target="_blank" rel="noreferrer" className={lenke}>
                  Instagram
                </a>
              </li>
            )}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className={overskrift}>{t.bunn.sprak}</h2>
          <SprakBytter side={side} className="mt-5 text-off/80" />
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between border-t border-off/10 px-5 py-6 font-mono text-[10px] uppercase tracking-[0.15em] text-off/35 md:px-10">
        <span>© 2026 Sitka</span>
        <a href="#top" className="transition-colors hover:text-off">
          {t.bunn.tilToppen} ↑
        </a>
      </div>
    </footer>
  );
}
