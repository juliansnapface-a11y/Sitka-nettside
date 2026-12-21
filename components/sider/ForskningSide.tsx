// Siden «Forskning» på norsk og engelsk: fagrapporten om sitkagran i Norge.
// Rapporten (PDF) ligger i public/forskning/sitka-fagrapport.pdf. Bytt ut fila med samme navn når dere har en ny versjon,
// og oppdater tallene under hvis de er endret i rapporten.
// Alle tall på denne siden er hentet fra rapporten, med samme merking som i rapporten.

import Image from "next/image";
import type { Sprak } from "@/lib/sprak";
import { SideFooter, SideHeader, stil } from "./Felles";

const PDF = "/forskning/sitka-fagrapport.pdf";

type Merke = "dok" | "anslag" | "egen";

type Tekst = {
  kicker: string;
  tittel: string[];
  ingress: string;
  les: string;
  lastNed: string;
  om: { etikett: string; rader: { navn: string; verdi: string }[] };
  merker: Record<Merke, { navn: string; tekst: string }>;
  funn: { kicker: string; tittel: string; tall: { verdi: string; navn: string; tekst: string; merke: Merke; kilde: string }[] };
  scenario: {
    kicker: string;
    tittel: string;
    ingress: string;
    akse: string;
    enhet: string;
    aar: string;
    beskrivelse: string;
    navn: [string, string, string];
    tabell: { scenario: string; merknad: string };
  };
  innhold: { kicker: string; tittel: string; side: string; kapitler: { nr: string; navn: string; side: string }[] };
  metode: { kicker: string; tittel: string; avsnitt: string[]; merking: string };
  leser: { kicker: string; tittel: string; tekst: string; mobil: string };
};

const tekst: Record<Sprak, Tekst> = {
  no: {
    kicker: "Forskning · Fagrapport",
    tittel: ["Sitkagran i Norge.", "Vår fagrapport."],
    ingress:
      "Vi har skrevet en fagrapport om hvordan sitkagran sprer seg i norsk natur, og hva det kan bety for kystlyngheia fram mot 2050 og 2100. Rapporten samler det forskere og forvaltningen vet i dag, og er tydelig på hva som er usikkert.",
    les: "Les rapporten",
    lastNed: "Last ned PDF",
    om: {
      etikett: "Om rapporten",
      rader: [
        { navn: "Tittel", verdi: "Fremtidig naturødeleggelse fra sitkagran i Norge: status, spredning og prognoser mot 2050 og 2100" },
        { navn: "Utgitt av", verdi: "SITKA UB" },
        { navn: "Dato", verdi: "21. desember 2026" },
        { navn: "Omfang", verdi: "16 sider · 12 kapitler · 32 kilder" },
        { navn: "Språk", verdi: "Norsk" },
      ],
    },
    merker: {
      dok: { navn: "Dokumentert", tekst: "Feltobservasjoner, registrerte tall, vedtak eller en publisert klassifisering. Gjelder den angitte tiden og lokaliteten." },
      anslag: { navn: "Anslag fra forskere", tekst: "Faglige vurderinger og modeller. Areal og framtidig utvikling kan være usikre selv om kilden er offentlig." },
      egen: { navn: "Egen beregning", tekst: "Regnestykker i rapporten. Valg av forutsetninger er merket og kan endres. Intervallene er følsomhetstester." },
    },
    funn: {
      kicker: "Hovedfunn",
      tittel: "Det viktigste fra rapporten.",
      tall: [
        {
          verdi: "SE",
          navn: "Svært høy risiko",
          tekst: "Sitkagran og lutzgran har svært høy økologisk risiko på Artsdatabankens fremmedartsliste fra 2023.",
          merke: "dok",
          kilde: "[1] [3]",
        },
        {
          verdi: "482 km²",
          navn: "Tilplantet med sitkagran",
          tekst: "Så mye av Norge er tilplantet med sitkagran, ifølge Landbruksdirektoratet. I tillegg kommer om lag 50 km² lutzgran.",
          merke: "anslag",
          kilde: "[5]",
        },
        {
          verdi: "5–10 %",
          navn: "Av kystlyngheia",
          tekst: "kan bli tydelig påvirket av sitkagran og lutzgran i den videre vurderingsperioden. Ved vurderingen var andelen 0–2 %.",
          merke: "anslag",
          kilde: "[1]",
        },
        {
          verdi: "250–500 km²",
          navn: "Kystlynghei",
          tekst: "tilsvarer det, med et samlet areal på om lag 5 000 km² kystlynghei. Når det skjer, er usikkert.",
          merke: "egen",
          kilde: "[1] [9]",
        },
      ],
    },
    scenario: {
      kicker: "Prognoser",
      tittel: "Tre veier fram mot 2100.",
      ingress:
        "Rapporten regner på tre eksempler fra samme utgangspunkt: ingen tiltak, dagens innsats og økt fjerning av frøtrær. Linjene er regneeksempler. De måler ingen dokumentert effekt av rydding, og ingen av dem er utpekt som mest sannsynlig.",
      akse: "Tydelig påvirket kystlynghei, km²",
      enhet: "km²",
      aar: "År",
      beskrivelse:
        "Linjediagram: tydelig påvirket kystlynghei fra 50 km² i 2026 til 500 km² (ingen tiltak), 375 km² (dagens innsats) og 250 km² (økt fjerning) i 2100.",
      navn: ["Ingen tiltak", "Dagens innsats", "Økt fjerning"],
      tabell: {
        scenario: "Scenario",
        merknad:
          "Tall i km², avrundet. Parentesene viser et usikkerhetsspenn ved endret startareal og tempo. Kilde: fagrapporten, kapittel 6.2 (egen beregning, bygger på [1] [2] [9]).",
      },
    },
    innhold: {
      kicker: "Innhold",
      tittel: "Tolv kapitler.",
      side: "Side",
      kapitler: [
        { nr: "1", navn: "Sammendrag", side: "2" },
        { nr: "2", navn: "Innføring og risikovurdering av fremmede bartrær", side: "3" },
        { nr: "3", navn: "Utbredelse og spontan spredning", side: "4–5" },
        { nr: "4", navn: "Økologiske virkninger av sitkagran", side: "6" },
        { nr: "5", navn: "Frøspredning og etableringsforhold", side: "7" },
        { nr: "6", navn: "Scenarioanalyse for kystlynghei", side: "8–9" },
        { nr: "7", navn: "Kostnader og offentlig finansiering", side: "10" },
        { nr: "8", navn: "Skjøtselstiltak og bruk av hogstvirke", side: "11" },
        { nr: "9", navn: "Råstofftilgang og karbonlagring i biokull", side: "12" },
        { nr: "10", navn: "Usikkerhet og kunnskapsbehov", side: "13" },
        { nr: "11", navn: "Konklusjon", side: "13" },
        { nr: "12", navn: "Kildeliste", side: "14–16" },
      ],
    },
    metode: {
      kicker: "Metode",
      tittel: "Slik er rapporten laget.",
      avsnitt: [
        "Rapporten bygger på norske forvaltningsdata, publiserte feltstudier og fagartikler. Det er ikke gjennomført eget feltarbeid.",
        "De nasjonale beregningene gjelder kystlynghei. Andre naturtyper vurderes kvalitativt, fordi datagrunnlaget varierer. Kildenumrene viser til originalpublikasjonene.",
      ],
      merking: "Hver opplysning er merket med hva den bygger på",
    },
    leser: {
      kicker: "Rapporten",
      tittel: "Les hele rapporten.",
      tekst: "Bla i rapporten her, eller åpne den i en egen fane.",
      mobil: "Trykk for å åpne rapporten (PDF)",
    },
  },
  en: {
    kicker: "Research · Report",
    tittel: ["Sitka spruce in Norway.", "Our research report."],
    ingress:
      "We have written a report on how Sitka spruce spreads in Norwegian nature, and what it may mean for the coastal heathland towards 2050 and 2100. It brings together what researchers and the authorities know today, and is clear about what is uncertain. The report is written in Norwegian.",
    les: "Read the report",
    lastNed: "Download PDF",
    om: {
      etikett: "About the report",
      rader: [
        { navn: "Title", verdi: "Future nature loss from Sitka spruce in Norway: status, spread and projections towards 2050 and 2100" },
        { navn: "Published by", verdi: "SITKA UB" },
        { navn: "Date", verdi: "21 December 2026" },
        { navn: "Length", verdi: "16 pages · 12 chapters · 32 sources" },
        { navn: "Language", verdi: "Norwegian" },
      ],
    },
    merker: {
      dok: { navn: "Documented", tekst: "Field observations, recorded figures, decisions or a published classification. Applies to the stated time and place." },
      anslag: { navn: "Researchers' estimate", tekst: "Expert assessments and models. Areas and future development can be uncertain even when the source is public." },
      egen: { navn: "Our calculation", tekst: "Calculations made in the report. The assumptions are marked and can be changed. The ranges are sensitivity tests." },
    },
    funn: {
      kicker: "Key findings",
      tittel: "The most important points.",
      tall: [
        {
          verdi: "SE",
          navn: "Severe risk",
          tekst: "Sitka spruce and Lutz spruce are rated severe ecological risk on the Norwegian Biodiversity Information Centre's 2023 alien species list.",
          merke: "dok",
          kilde: "[1] [3]",
        },
        {
          verdi: "482 km²",
          navn: "Planted with Sitka spruce",
          tekst: "That is how much of Norway has been planted with Sitka spruce, according to the Norwegian Agriculture Agency. About 50 km² of Lutz spruce comes on top.",
          merke: "anslag",
          kilde: "[5]",
        },
        {
          verdi: "5–10 %",
          navn: "Of the coastal heathland",
          tekst: "may be clearly affected by Sitka and Lutz spruce in the coming assessment period. At the time of the assessment, the share was 0–2 %.",
          merke: "anslag",
          kilde: "[1]",
        },
        {
          verdi: "250–500 km²",
          navn: "Coastal heathland",
          tekst: "is what that equals, with a total of about 5,000 km² of coastal heathland. When it will happen is uncertain.",
          merke: "egen",
          kilde: "[1] [9]",
        },
      ],
    },
    scenario: {
      kicker: "Projections",
      tittel: "Three paths towards 2100.",
      ingress:
        "The report calculates three examples from the same starting point: no action, current effort and increased removal of seed trees. The lines are worked examples. They do not measure any documented effect of clearing, and none of them is singled out as the most likely.",
      akse: "Clearly affected coastal heathland, km²",
      enhet: "km²",
      aar: "Year",
      beskrivelse:
        "Line chart: clearly affected coastal heathland from 50 km² in 2026 to 500 km² (no action), 375 km² (current effort) and 250 km² (increased removal) in 2100.",
      navn: ["No action", "Current effort", "Increased removal"],
      tabell: {
        scenario: "Scenario",
        merknad:
          "Figures in km², rounded. The brackets show an uncertainty range with a different starting area and pace. Source: the report, chapter 6.2 (our calculation, based on [1] [2] [9]).",
      },
    },
    innhold: {
      kicker: "Contents",
      tittel: "Twelve chapters.",
      side: "Page",
      kapitler: [
        { nr: "1", navn: "Summary", side: "2" },
        { nr: "2", navn: "Introduction and risk assessment of alien conifers", side: "3" },
        { nr: "3", navn: "Distribution and spontaneous spread", side: "4–5" },
        { nr: "4", navn: "Ecological effects of Sitka spruce", side: "6" },
        { nr: "5", navn: "Seed dispersal and establishment", side: "7" },
        { nr: "6", navn: "Scenario analysis for coastal heathland", side: "8–9" },
        { nr: "7", navn: "Costs and public funding", side: "10" },
        { nr: "8", navn: "Management and use of felled timber", side: "11" },
        { nr: "9", navn: "Raw material supply and carbon storage in biochar", side: "12" },
        { nr: "10", navn: "Uncertainty and knowledge gaps", side: "13" },
        { nr: "11", navn: "Conclusion", side: "13" },
        { nr: "12", navn: "References", side: "14–16" },
      ],
    },
    metode: {
      kicker: "Method",
      tittel: "How the report was made.",
      avsnitt: [
        "The report is based on Norwegian government data, published field studies and scientific articles. No field work of our own was carried out.",
        "The national calculations cover coastal heathland. Other habitat types are assessed qualitatively, because the data vary. The source numbers refer to the original publications.",
      ],
      merking: "Every statement is marked with what it is based on",
    },
    leser: {
      kicker: "The report",
      tittel: "Read the full report.",
      tekst: "Browse the report here, or open it in a new tab. The report is in Norwegian.",
      mobil: "Tap to open the report (PDF)",
    },
  },
};

export default function ForskningSide({ lang }: { lang: Sprak }) {
  const t = tekst[lang];
  // Listen over rapporter. Legg til flere her når dere har dem (PDF-en i public/forskning/).
  const rapporter = [{ navn: t.om.rader[0].verdi, href: PDF, bilde: "/forskning/fagrapport-forside.webp", info: `${t.om.rader[2].verdi} · ${t.om.rader[3].verdi}` }];

  return (
    <div className="min-h-svh bg-ink text-off">
      <SideHeader lang={lang} side="forskning" />
      <main>
        <section className={`${stil.boks} pb-16 pt-14 md:pb-20 md:pt-20`}>
          <p className={`${stil.mono} text-off/55`}>{lang === "en" ? "Research" : "Forskning"}</p>
          <h1 className={`mt-6 ${stil.h1}`}>{lang === "en" ? "Research reports." : "Forskningsrapporter."}</h1>
        </section>
        <section className="border-t border-off/10">
          <ul className={`${stil.boks} py-12 md:py-16`}>
            {rapporter.map((r) => (
              <li key={r.href}>
                <a href={r.href} target="_blank" rel="noreferrer" className="group flex items-center gap-6 border-b border-off/10 py-6 md:gap-10">
                  <span className="relative block aspect-[1/1.414] w-20 shrink-0 overflow-hidden rounded-sm bg-off md:w-28">
                    <Image src={r.bilde} alt="" fill sizes="112px" className="object-cover" />
                  </span>
                  <span className="flex-1">
                    <span className={`block ${stil.h3} group-hover:text-red`}>{r.navn}</span>
                    <span className={`mt-3 block ${stil.mono} text-off/45`}>{r.info} · PDF</span>
                  </span>
                  <span aria-hidden className="text-xl text-off/60 group-hover:text-red">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SideFooter lang={lang} side="forskning" />
    </div>
  );
}
