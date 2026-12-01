# Sitka-nettsiden

Nettsiden til Sitka: bærekraftig strø med biokull fra sitkagran.
Live på https://sitka-nettside.vercel.app (oppdateres automatisk når noe pushes til `main`).

## Endre tekst

Teksten på forsiden ligger i **én fil**: `components/innhold.ts`. Den har to deler:
`no` (norsk) og `en` (engelsk). Endrer du en tekst på norsk, husk å endre den engelske også.

Undersidene har teksten sin øverst i egne filer: `components/sider/ProblemSide.tsx`
og `components/sider/BaerekraftSide.tsx`. Teksten på teknologisiden ligger i `components/teknologi/tekst.ts`.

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
| `components/bilder.ts` + `ny/Foto.tsx` | Bildene, bildetekstene og animasjonen når de dukker opp |
| `components/ny/` | Menyen øverst (`Toppmeny.tsx`), bunnen (`Bunn.tsx`) og de små animasjonene (`Animasjon.tsx`) |
| `components/Preloader.tsx` | Åpningsanimasjonen (årringene som tegnes) |
| `components/Hero.tsx` + `RingScene.tsx` | Toppen av siden med 3D-årringen og «Pause bevegelse» |
| `components/Intro.tsx` | Den store teksten som lyser opp ord for ord |
| `components/Problem.tsx` | Ammoniakk og sitkagran |
| `components/Solution.tsx` | Løsningen: flis + biokull og tre punkter |
| `components/TeknologiGlimt.tsx` | Pyrolyse-filmen som vokser til hele skjermen, med knapp til teknologisiden |
| `components/Process.tsx` | De fire stegene, med en liste til venstre som viser hvor du er |
| `components/Customers.tsx` | Hvem strøet er for |
| `components/sider/ProblemSide.tsx` | Siden «Problemet og løsningen» (/problem-og-losning og /en/problem-and-solution) |
| `components/sider/BaerekraftSide.tsx` | Siden «Bærekraft» (/baerekraft og /en/sustainability), med tekst på begge språk |
| `components/sider/TrippelBunnlinje.tsx`, `Karbonvalg.tsx`, `Kretslop.tsx` | De interaktive figurene på bærekraft-siden |
| `components/Contact.tsx` | Kontakt nederst på forsiden |
| `components/teknologi/` | Teknologisiden (/teknologi og /en/technology): `Eksplodert.tsx` (3D-skivene som glir fra hverandre), `Pyrolyse.tsx` (kurven), `Porer.tsx` (zoom inn i porene), `Kjemi.tsx`, `Partikler.tsx` (toppen) |

## Verktøy

Next.js, Tailwind CSS, GSAP + ScrollTrigger (scroll-animasjoner), Lenis (myk scrolling),
Motion (animasjoner) og Three.js / React Three Fiber (3D).
