# Sitka-nettsiden

Nettsiden til Sitka: bærekraftig strø med biokull fra sitkagran.
Live på https://sitka-nettside.vercel.app (oppdateres automatisk når noe pushes til `main`).

## Endre tekst

Teksten på forsiden ligger i **én fil**: `components/innhold.ts`. Den har to deler:
`no` (norsk) og `en` (engelsk). Endrer du en tekst på norsk, husk å endre den engelske også.

Undersidene har teksten sin øverst i egne filer: `components/sider/ProblemSide.tsx`,
`components/sider/BaerekraftSide.tsx` og `components/sider/ForskningSide.tsx`. Teksten på teknologisiden ligger i `components/teknologi/tekst.ts`.

- **E-post og Instagram:** står under `kontakt`.
- **Løsningen, prosessen og kundene:** tekstene står lenger ned i samme fil.

Lagre filen, og push til GitHub. Da oppdateres nettsiden av seg selv.

## Bilder

Bildene ligger i `public/foto/`, og listen over dem står i `components/bilder.ts`.
De er lånt fra Wikimedia Commons med fri lisens. Lisensen krever at fotografen og lisensen
vises, og det står automatisk i bildeteksten under hvert bilde. Bytter dere til egne bilder,
legg dem i `public/foto/` og endre `src` og `fotograf` i `bilder.ts`.

## Se siden på egen Mac

Åpne terminalen i VS Code og skriv:

```bash
npm install
npm run dev
```

Gå så til http://localhost:3000 i nettleseren.

## Hvor ligger hva?

| Fil | Hva det er |
| --- | --- |
| `components/Forside.tsx` | Rekkefølgen på seksjonene på forsiden (`app/page.tsx` er norsk, `app/en/page.tsx` engelsk) |
| `lib/sprak.ts` | Adressene til sidene på norsk og engelsk (brukes av språkvalget NO / EN) |
| `app/globals.css` | Farger og fonter |
| `components/innhold.ts` | Tekst og kontaktinfo på forsiden, både norsk (`no`) og engelsk (`en`) |
| `components/bilder.ts` + `ny/Foto.tsx` | Bildene og bildetekstene |
| `components/ny/` | Menyen øverst (`Toppmeny.tsx`), bunnen (`Bunn.tsx`) og små byggeklosser som etiketter og knapper (`Animasjon.tsx`) |
| `components/Hero.tsx` | Toppen av forsiden med filmen av NH₃-molekylet (`public/media/nh3.mp4`) |
| `components/Intro.tsx` | Den store teksten under toppen |
| `components/Problem.tsx` | Ammoniakk og sitkagran |
| `components/Solution.tsx` | Løsningen: flis + biokull og tre punkter |
| `components/TeknologiGlimt.tsx` | 3D-skivene fra teknologisiden, med knapp til teknologisiden |
| `components/Process.tsx` | De fire stegene, med pyrolyse-filmen (starter når man trykker play) |
| `components/sider/ProblemSide.tsx` | Siden «Problemet og løsningen» (/problem-og-losning og /en/problem-and-solution) |
| `components/sider/BaerekraftSide.tsx` | Siden «Bærekraft» (/baerekraft og /en/sustainability), med tekst på begge språk |
| `components/sider/TrippelBunnlinje.tsx`, `Karbonvalg.tsx`, `Kretslop.tsx` | De interaktive figurene på bærekraft-siden |
| `components/sider/ForskningSide.tsx` | Siden «Forskning» (/forskning og /en/research) med fagrapporten. PDF-en ligger i `public/forskning/sitka-fagrapport.pdf` |
| `components/sider/Felles.tsx` | Felles stil for undersidene: størrelser på overskrifter og tekst (`stil`), toppen, kapitler, faktabokser og kontakt |
| `components/Contact.tsx` | Kontakt nederst på forsiden |
| `components/teknologi/` | Teknologisiden (/teknologi og /en/technology): `Eksplodert.tsx` (3D-skivene), `Pyrolyse.tsx` (kurven), `Porer.tsx` (porene i tre størrelser), `Kjemi.tsx`, `Partikler.tsx` (toppen) |

## Verktøy

Next.js, Tailwind CSS, Motion og Three.js / React Three Fiber (3D).
Nettsiden har ingen animasjoner (Julian ba om det i desember 2026). Det eneste som beveger seg, er filmen øverst på forsiden.
