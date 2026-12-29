// ============================================================
//  INNHOLD PÅ FORSIDEN
//  Her kan du endre tekst uten å røre resten av koden.
//  All tekst står to ganger: først på norsk (no), så på engelsk (en).
//  Endrer du noe på norsk, husk å endre det på engelsk også.
//  Ting merket «FYLL INN» kan dere fylle ut senere.
//  Teksten på teknologisiden ligger i components/teknologi/tekst.ts
// ============================================================

import type { Sprak } from "@/lib/sprak";
import type { BildeNavn } from "./bilder";

export const kontakt = {
  // E-postadressen som vises i kontakt-delen nederst på siden
  epost: "sitkabiokull@gmail.com",
  // FYLL INN: Instagram-brukernavn uten @ (la stå tom "" hvis dere ikke har)
  instagram: "",
};

type Steg = { nr: string; tittel: string; tekst: string; bilde?: BildeNavn; video?: boolean };

const no = {
  meny: {
    teknologi: "Teknologi",
    problem: "Problemet og løsningen",
    baerekraft: "Bærekraft",
    forskning: "Forskning",
    kontakt: "Kontakt",
    menyKnapp: "Meny",
    lukk: "Lukk",
  },
  preloader: "Sitka · Bærekraftig strøtilskudd",
  hero: {
    etikett: "Strøtilskudd for hønsehus og stall",
    tittel: ["Biokull til strøet,", "fra sitkagran."],
    ingress: "Vi gjør en fremmed tresort om til biokull. Du blander det selv inn i strøet du allerede bruker, og der skal det binde lukt, fukt og ammoniakk.",
    utforsk: "Utforsk teknologien",
    kontakt: "Ta kontakt",
    // forklaringen nederst til høyre ved filmen av molekylet
    molekyl: "Ammoniakk, gassen biokullet skal binde",
    pause: "Pause bevegelse",
    spill: "Start bevegelse",
    scroll: "Scroll",
  },
  // Den store teksten rett under toppen
  intro:
    "Sitkagran er et fremmed treslag som tar over norsk natur. Vi gjør det om til biokull, et porøst karbonmateriale du blander inn i strøet du allerede bruker. Der skal det binde lukt, fukt og ammoniakk. Når strøet er brukt, går karbonet tilbake til jorda.",
  problem: {
    nr: "01",
    etikett: "Problemet",
    tittel: "To problemer. Én råvare.",
    punkter: [
      {
        tittel: "Stikkende luft i stallen",
        tekst:
          "Når urin og møkk brytes ned, dannes ammoniakk. Gassen lukter stikkende, gjør lufta tung og kan irritere luftveiene og øynene til både dyr og mennesker.",
        bilde: "honer" as BildeNavn,
      },
      {
        tittel: "En gran på avveie",
        tekst:
          "Sitkagran stenger ute lyset, så plantene som hører hjemme her forsvinner. Etter dem forsvinner insekter og fugler. Treet truer blant annet den sterkt truede kystlyngheia, og det sprer seg av seg selv.",
        bilde: "sitkagran" as BildeNavn,
      },
    ],
    lesMer: "Les mer om problemet",
  },
  losning: {
    nr: "02",
    etikett: "Løsningen",
    tittel: "Et tilskudd til strøet.",
    tekst:
      "Sitka er ikke et ferdig strø. Det er biokull fra sitkagran som du selv blander inn i strøet du allerede bruker, for eksempel flis eller spon. Biokullet skal fungere som en svamp i strøet og fange opp det som ellers ville lukte og fordampe.",
    flis: "Strøet du bruker i dag",
    biokull: "Sitka strøtilskudd",
    resultat: "strø med biokull",
    lesMer: "Les mer om løsningen",
    kort: [
      {
        nr: "01",
        tittel: "Porøs struktur",
        tekst: "Biokull er fullt av bittesmå porer. Det gir en enorm overflate som kan holde på væske og gasser.",
      },
      {
        nr: "02",
        tittel: "Binder fukt og ammoniakk",
        tekst: "Porene kan suge opp fuktighet og ammoniakk fra urin og møkk, slik at mindre havner i lufta.",
      },
      {
        nr: "03",
        tittel: "Tørrere inneklima",
        tekst: "Målet er mindre lukt og et tørrere underlag. Bedre for dyrene, og bedre for de som jobber i stallen.",
      },
    ],
  },
  teknologi: {
    nr: "03",
    etikett: "Teknologi",
    tittel: "Bygget på materialvitenskap.",
    tekst:
      "Pyrolyse, porestruktur og overflatekjemi. Se hvordan et tre blir til et materiale som skal fange ammoniakk, lag for lag.",
    knapp: "Utforsk teknologien",
    merke: "Fem lag · fra tre til strø",
  },
  prosess: {
    nr: "04",
    etikett: "Prosessen",
    tittel: "Fra problem til ressurs.",
    ingress: "Fire steg fra en uønsket gran til et strøtilskudd som gjør stallen bedre, og så tilbake til jorda.",
    steg: [
      {
        nr: "01",
        tittel: "Sitkagran fjernes",
        tekst:
          "Sitkagran fjernes allerede mange steder for å ta vare på naturen. I dag blir trærne ofte liggende igjen eller brent. Vi bruker dem som råvare i stedet.",
        bilde: "ungSitkagran",
      },
      {
        nr: "02",
        tittel: "Pyrolyse",
        tekst:
          "Treet varmes opp til rundt 600 grader nesten uten oksygen. Da brenner det ikke opp, men brytes ned og blir til biokull.",
        video: true,
      },
      {
        nr: "03",
        tittel: "Blandes inn i strøet",
        tekst: "Du blander biokullet inn i strøet du allerede bruker i hønsehuset eller stallen, for eksempel flis. Du trenger ikke bytte strø.",
        bilde: "flis",
      },
      {
        nr: "04",
        tittel: "Tilbake til jorda",
        tekst:
          "Brukt strø kan komposteres og bli jordforbedring. Karbonet i biokullet blir liggende i jorda i stedet for å gå ut i lufta.",
        bilde: "biokullIJord",
      },
    ] as Steg[],
  },
  kontakt: {
    etikett: "Kontakt",
    tittel: "Vil du teste Sitka i stallen?",
    tekst: "Har du en stall eller et hønsehus, eller vil du samarbeide med oss? Send oss en melding.",
    epostSnart: "E-post kommer snart",
    sendEpost: "Send e-post",
  },
  bunn: {
    sider: "Sider",
    forside: "Forside",
    kontakt: "Kontakt",
    sprak: "Språk",
    tilToppen: "Til toppen",
    slagord: "Bærekraftig strøtilskudd med biokull fra sitkagran.",
  },
  foto: "Foto",
};

export type Innhold = typeof no;

const en: Innhold = {
  meny: {
    teknologi: "Technology",
    problem: "Problem and solution",
    baerekraft: "Sustainability",
    forskning: "Research",
    kontakt: "Contact",
    menyKnapp: "Menu",
    lukk: "Close",
  },
  preloader: "Sitka · Sustainable bedding additive",
  hero: {
    etikett: "Bedding additive for poultry houses and stables",
    tittel: ["Spruce biochar", "for your bedding."],
    ingress:
      "We turn an invasive tree species into biochar. You mix it into the bedding you already use, where it is designed to bind odour, moisture and ammonia.",
    utforsk: "Explore the technology",
    kontakt: "Get in touch",
    molekyl: "Ammonia, the gas the biochar is designed to bind",
    pause: "Pause motion",
    spill: "Play motion",
    scroll: "Scroll",
  },
  intro:
    "Sitka spruce is an invasive tree that is taking over Norwegian nature. We turn it into biochar, a porous carbon material you mix into the bedding you already use. There it is designed to bind odour, moisture and ammonia. Once the bedding is used, the carbon goes back to the soil.",
  problem: {
    nr: "01",
    etikett: "The problem",
    tittel: "Two problems. One raw material.",
    punkter: [
      {
        tittel: "Stinging air in the stable",
        tekst:
          "When urine and manure break down, ammonia is formed. The gas has a sharp smell, makes the air heavy and can irritate the airways and eyes of both animals and people.",
        bilde: "honer",
      },
      {
        tittel: "A tree out of place",
        tekst:
          "Sitka spruce blocks out the light, so the plants that belong here disappear. Insects and birds follow. Among other things, the tree threatens Norway's endangered coastal heathland, and it spreads on its own.",
        bilde: "sitkagran",
      },
    ],
    lesMer: "More about the problem",
  },
  losning: {
    nr: "02",
    etikett: "The solution",
    tittel: "An additive for your bedding.",
    tekst:
      "Sitka is not a ready-made bedding. It is biochar made from Sitka spruce that you mix into the bedding you already use yourself, such as wood shavings or sawdust. The biochar is meant to work like a sponge in the bedding, capturing what would otherwise smell and evaporate.",
    flis: "The bedding you use today",
    biokull: "Sitka bedding additive",
    resultat: "bedding with biochar",
    lesMer: "More about the solution",
    kort: [
      {
        nr: "01",
        tittel: "Porous structure",
        tekst: "Biochar is full of tiny pores. They add up to a huge surface area that can hold on to liquids and gases.",
      },
      {
        nr: "02",
        tittel: "Binds moisture and ammonia",
        tekst: "The pores can soak up moisture and ammonia from urine and manure, so less of it ends up in the air.",
      },
      {
        nr: "03",
        tittel: "Drier indoor climate",
        tekst: "The goal is less odour and drier bedding. Better for the animals, and better for the people who work in the stable.",
      },
    ],
  },
  teknologi: {
    nr: "03",
    etikett: "Technology",
    tittel: "Built on materials science.",
    tekst:
      "Pyrolysis, pore structure and surface chemistry. See how a tree becomes a material designed to capture ammonia, layer by layer.",
    knapp: "Explore the technology",
    merke: "Five layers · from tree to bedding",
  },
  prosess: {
    nr: "04",
    etikett: "The process",
    tittel: "From problem to resource.",
    ingress: "Four steps from an unwanted spruce to a bedding additive that makes the stable better, and then back to the soil.",
    steg: [
      {
        nr: "01",
        tittel: "Sitka spruce is removed",
        tekst:
          "Sitka spruce is already being removed in many places to protect nature. Today the trees are often left on site or burned. We use them as raw material instead.",
        bilde: "ungSitkagran",
      },
      {
        nr: "02",
        tittel: "Pyrolysis",
        tekst:
          "The wood is heated to around 600 degrees with almost no oxygen. Instead of burning up, it breaks down and turns into biochar.",
        video: true,
      },
      {
        nr: "03",
        tittel: "Mixed into the bedding",
        tekst: "You mix the biochar into the bedding you already use in the poultry house or stable, such as wood shavings. No need to switch bedding.",
        bilde: "flis",
      },
      {
        nr: "04",
        tittel: "Back to the soil",
        tekst:
          "Used bedding can be composted and become a soil improver. The carbon in the biochar stays in the soil instead of escaping into the air.",
        bilde: "biokullIJord",
      },
    ],
  },
  kontakt: {
    etikett: "Contact",
    tittel: "Want to try Sitka in your stable?",
    tekst: "Do you have a stable or a poultry house, or would you like to work with us? Send us a message.",
    epostSnart: "Email coming soon",
    sendEpost: "Send email",
  },
  bunn: {
    sider: "Pages",
    forside: "Home",
    kontakt: "Contact",
    sprak: "Language",
    tilToppen: "Back to top",
    slagord: "Sustainable bedding additive with biochar from Sitka spruce.",
  },
  foto: "Photo",
};

export const innhold: Record<Sprak, Innhold> = { no, en };
