// ============================================================
//  TEKST PÅ TEKNOLOGISIDEN (/teknologi og /en/technology)
//  Først norsk (no), så engelsk (en). Endrer du noe på norsk, husk engelsk også.
//  Regel: ingen tall vi ikke vet. Det vi ikke har målt selv, står som «skal» eller «kan».
// ============================================================

import type { Sprak } from "@/lib/sprak";

const no = {
  hero: {
    etikett: "Teknologi",
    tittel: ["Biokull, konstruert", "for stallen."],
    ingress: "Fra lignocellulose til et porøst karbonskjelett. Slik skal Sitka-strø fange ammoniakken der den dannes.",
    scroll: "Scroll",
  },
  intro:
    "Sitka-strø er et komposittmateriale. Flis av sitkagran gir struktur og drenering. Biokull fra den samme råvaren gir et porøst karbonskjelett med en stor indre overflate. Sammen skal de holde på fukt og binde nitrogen i stallen, i stedet for at det fordamper som ammoniakk.",
  anatomi: {
    nr: "01",
    etikett: "Anatomi",
    tittel: "Lag for lag.",
    ingress: "Fem nivåer, fra treet i skogen til strøet i stallen. Scroll for å ta materialet fra hverandre.",
    hopp: "Hopp over",
    lag: [
      {
        nr: "01",
        navn: "Råstoff",
        tittel: "Sitkagran",
        tekst:
          "Picea sitchensis er et hurtigvoksende bartre fra Nord-Amerika. Veden består hovedsakelig av cellulose, hemicellulose og lignin, bygget opp av trakeider: lange, rørformede celler som frakter vann gjennom stammen.",
      },
      {
        nr: "02",
        navn: "Pyrolyse",
        tittel: "Termisk nedbrytning",
        tekst:
          "Veden varmes opp til rundt 600 °C nesten uten oksygen. Uten oksygen kan den ikke brenne. I stedet spaltes polymerene, flyktige stoffer går av som gass og damp, og karbonet blir igjen.",
      },
      {
        nr: "03",
        navn: "Karbonskjelett",
        tittel: "Aromatisk karbon",
        tekst:
          "Det som blir igjen, er et skjelett av sammenkoblede aromatiske karbonringer. Celleveggenes form bevares, så de gamle trakeidene blir til kanaler gjennom materialet.",
      },
      {
        nr: "04",
        navn: "Porenettverk",
        tittel: "Indre overflate",
        tekst:
          "Kanalene forgreiner seg til stadig mindre porer. Det er her den store indre overflaten sitter, og det er her fukt og gasser kan bli holdt fast.",
      },
      {
        nr: "05",
        navn: "Strø",
        tittel: "Sitka-strø",
        tekst:
          "Biokullet blandes med flis. Flisen gir et mykt og drenerende underlag. Biokullet skal virke der urin og møkk havner, før nitrogenet rekker å forsvinne som ammoniakk.",
      },
    ],
  },
  pyrolyse: {
    nr: "02",
    etikett: "Pyrolyse",
    tittel: "Kontrollert nedbrytning.",
    tekst:
      "Pyrolyse skjer i trinn. Hvert temperaturområde bryter ned en ny del av veden. Sluttemperaturen bestemmer mye av hvordan biokullet blir: hvor mye karbon det inneholder, hvor stabilt det er og hvor åpen porestrukturen blir.",
    akseX: "Temperatur",
    akseY: "Fast masse igjen",
    merknad: "Illustrasjon av et typisk forløp for tre. Ikke måledata.",
    markor: "Sitka · ca. 600 °C",
    soner: [
      { temp: "< 200 °C", navn: "Tørking", tekst: "Fritt og bundet vann fordamper." },
      { temp: "200–300 °C", navn: "Torrefisering", tekst: "Hemicellulose brytes ned. Veden mørkner og blir sprø." },
      { temp: "300–500 °C", navn: "Aktiv pyrolyse", tekst: "Cellulose og deler av ligninet spaltes. Det meste av massen går av som gass og damp." },
      { temp: "> 500 °C", navn: "Karbonisering", tekst: "Karbonet ordner seg i aromatiske strukturer. Porer åpnes når flyktige stoffer forsvinner." },
    ],
    produkterTittel: "Tre produkter",
    produkter: [
      { fase: "Fast", navn: "Biokull", tekst: "Karbonrikt og porøst. Det er dette vi bruker." },
      { fase: "Væske", navn: "Bio-olje", tekst: "Damp som kondenserer til en mørk væske." },
      { fase: "Gass", navn: "Pyrolysegass", tekst: "Blant annet CO, H₂, CH₄ og CO₂. Kan brennes for å varme opp selve prosessen." },
    ],
  },
  porer: {
    nr: "03",
    etikett: "Porestruktur",
    tittel: "Et landskap av porer.",
    tekst:
      "Biokull har porer i mange størrelser. De største er arven etter treets celler. De minste er bare noen få molekyler brede. Den samlede overflaten er det som gjør biokull godt til å holde på vann og gasser.",
    nivaer: [
      { skala: "1 mm", navn: "Kornet", tekst: "For øyet ser et biokullkorn massivt ut." },
      { skala: "10 µm", navn: "Makroporer · over 50 nm", tekst: "Kanaler etter treets trakeider. De leder væske inn i kornet." },
      {
        skala: "10 nm",
        navn: "Meso- og mikroporer",
        tekst: "Mesoporer er 2–50 nm, mikroporer under 2 nm. Her sitter mesteparten av den indre overflaten.",
      },
    ],
    merknad: "Porestørrelser etter IUPAC sin inndeling. Illustrasjon, ikke i skala.",
  },
  kjemi: {
    nr: "04",
    etikett: "Kjemi",
    tittel: "Fra urin til ammoniakk, og tilbake.",
    tekst:
      "Ammoniakken i stallen kommer fra nitrogen i urin og møkk. Hos hest er det mest urinstoff (urea). Hos høner er det mest urinsyre, som også brytes ned til ammoniakk. Enzymet urease spalter urea, og ammoniakken som dannes, kan gå over i lufta.",
    likninger: [
      { formel: "CO(NH₂)₂ + H₂O → 2 NH₃ + CO₂", tekst: "Urease spalter urea" },
      { formel: "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻", tekst: "Likevekten styres av pH" },
      { formel: "R–COO⁻ + NH₄⁺ → R–COO⁻·NH₄⁺", tekst: "Ammonium bindes til overflaten" },
    ],
    mekanismer: [
      { nr: "A", tittel: "Fysisk adsorpsjon", tekst: "Gassmolekyler kan holdes fast på den indre overflaten i porene." },
      {
        nr: "B",
        tittel: "Kationbytte",
        tekst: "Oksygenholdige grupper på overflaten, som karboksyl, kan binde positivt ladet ammonium (NH₄⁺).",
      },
      {
        nr: "C",
        tittel: "Fuktkontroll",
        tekst: "Biokull kan holde på mye vann. Et tørrere strø kan gi mindre mikrobiell aktivitet, og dermed mindre ammoniakk.",
      },
    ],
    figur: { overflate: "Poreoverflate", molekyl: "NH₄⁺" },
    forbehold:
      "Effekten avhenger av pH, fukt og hvordan biokullet er laget. Biokull er ofte basisk, og høy pH flytter likevekten mot NH₃. Derfor skal vi måle effekten i en ekte stall før vi lover noe.",
  },
  karbon: {
    nr: "05",
    etikett: "Karbon",
    tittel: "Karbon som blir liggende.",
    tekst:
      "Når et tre råtner eller brennes, går karbonet tilbake til lufta som CO₂. I biokull er mye av karbonet bundet i aromatiske ringer som mikrober bruker svært lang tid på å bryte ned. Når brukt strø blir til jordforbedring, følger karbonet med ned i jorda.",
    stabilitet:
      "Et vanlig mål på stabilitet er forholdet mellom hydrogen og organisk karbon (H/C). Jo lavere det er, jo mer aromatisk og stabilt er biokullet. Den europeiske biokullsertifiseringen (EBC) krever H/C under 0,7.",
    flyt: [
      { navn: "Atmosfære", tekst: "CO₂" },
      { navn: "Tre", tekst: "Fotosyntese" },
      { navn: "Biokull", tekst: "Pyrolyse" },
      { navn: "Stall", tekst: "Strø" },
      { navn: "Jord", tekst: "Lagring" },
    ],
  },
  spesifikasjoner: {
    nr: "06",
    etikett: "Spesifikasjoner",
    tittel: "Kort fortalt.",
    rader: [
      { navn: "Råstoff", verdi: "Sitkagran (Picea sitchensis) som fjernes for å ta vare på naturen" },
      { navn: "Prosess", verdi: "Pyrolyse" },
      { navn: "Temperatur", verdi: "Ca. 600 °C" },
      { navn: "Atmosfære", verdi: "Nesten uten oksygen" },
      { navn: "Sammensetning", verdi: "Biokull blandet med flis" },
      { navn: "Bruk", verdi: "Hønsehus og staller" },
      { navn: "Etter bruk", verdi: "Kompostering og jordforbedring" },
      { navn: "Status", verdi: "Prototype. Test i stall er under planlegging." },
    ],
  },
  neste: {
    nr: "07",
    etikett: "Neste steg",
    tittel: "Fra teori til målinger.",
    tekst:
      "Vi planlegger en test i en ekte stall. Strø med biokull skal sammenlignes med vanlig strø i en kontrollbinge, under like forhold.",
    malinger: ["Ammoniakk (NH₃) i lufta", "pH i strøet", "Fukt i strøet", "Temperatur og luftfuktighet"],
    kontaktTekst: "Har du en stall vi kan teste i? Vi vil gjerne høre fra deg.",
    knapp: "Ta kontakt",
  },
};

export type TeknologiTekst = typeof no;

const en: TeknologiTekst = {
  hero: {
    etikett: "Technology",
    tittel: ["Biochar, engineered", "for the stable."],
    ingress: "From lignocellulose to a porous carbon skeleton. This is how Sitka bedding is designed to capture ammonia where it forms.",
    scroll: "Scroll",
  },
  intro:
    "Sitka bedding is a composite material. Sitka spruce shavings provide structure and drainage. Biochar from the same raw material provides a porous carbon skeleton with a large internal surface. Together they are designed to hold moisture and bind nitrogen in the stable, instead of letting it evaporate as ammonia.",
  anatomi: {
    nr: "01",
    etikett: "Anatomy",
    tittel: "Layer by layer.",
    ingress: "Five levels, from the tree in the forest to the bedding in the stable. Scroll to take the material apart.",
    hopp: "Skip",
    lag: [
      {
        nr: "01",
        navn: "Feedstock",
        tittel: "Sitka spruce",
        tekst:
          "Picea sitchensis is a fast-growing conifer from North America. Its wood consists mainly of cellulose, hemicellulose and lignin, built from tracheids: long, tubular cells that carry water through the trunk.",
      },
      {
        nr: "02",
        navn: "Pyrolysis",
        tittel: "Thermal decomposition",
        tekst:
          "The wood is heated to around 600 °C with almost no oxygen. Without oxygen it cannot burn. Instead the polymers break apart, volatile compounds leave as gas and vapour, and the carbon remains.",
      },
      {
        nr: "03",
        navn: "Carbon skeleton",
        tittel: "Aromatic carbon",
        tekst:
          "What remains is a skeleton of interconnected aromatic carbon rings. The shape of the cell walls is preserved, so the old tracheids become channels through the material.",
      },
      {
        nr: "04",
        navn: "Pore network",
        tittel: "Internal surface",
        tekst:
          "The channels branch into ever smaller pores. This is where the large internal surface is, and where moisture and gases can be held.",
      },
      {
        nr: "05",
        navn: "Bedding",
        tittel: "Sitka bedding",
        tekst:
          "The biochar is mixed with wood shavings. The shavings give a soft, draining base. The biochar is meant to act where urine and manure land, before the nitrogen escapes as ammonia.",
      },
    ],
  },
  pyrolyse: {
    nr: "02",
    etikett: "Pyrolysis",
    tittel: "Controlled decomposition.",
    tekst:
      "Pyrolysis happens in stages. Each temperature range breaks down another part of the wood. The final temperature largely decides what the biochar becomes: how much carbon it contains, how stable it is and how open its pore structure is.",
    akseX: "Temperature",
    akseY: "Solid mass remaining",
    merknad: "Illustration of a typical curve for wood. Not measured data.",
    markor: "Sitka · approx. 600 °C",
    soner: [
      { temp: "< 200 °C", navn: "Drying", tekst: "Free and bound water evaporates." },
      { temp: "200–300 °C", navn: "Torrefaction", tekst: "Hemicellulose breaks down. The wood darkens and turns brittle." },
      { temp: "300–500 °C", navn: "Active pyrolysis", tekst: "Cellulose and part of the lignin decompose. Most of the mass leaves as gas and vapour." },
      { temp: "> 500 °C", navn: "Carbonisation", tekst: "The carbon arranges into aromatic structures. Pores open as volatiles leave." },
    ],
    produkterTittel: "Three products",
    produkter: [
      { fase: "Solid", navn: "Biochar", tekst: "Carbon-rich and porous. This is what we use." },
      { fase: "Liquid", navn: "Bio-oil", tekst: "Vapour that condenses into a dark liquid." },
      { fase: "Gas", navn: "Pyrolysis gas", tekst: "Including CO, H₂, CH₄ and CO₂. Can be burned to heat the process itself." },
    ],
  },
  porer: {
    nr: "03",
    etikett: "Pore structure",
    tittel: "A landscape of pores.",
    tekst:
      "Biochar has pores of many sizes. The largest are inherited from the cells of the tree. The smallest are only a few molecules wide. The combined surface is what makes biochar good at holding water and gases.",
    nivaer: [
      { skala: "1 mm", navn: "The grain", tekst: "To the eye, a biochar grain looks solid." },
      { skala: "10 µm", navn: "Macropores · over 50 nm", tekst: "Channels left by the tree's tracheids. They lead liquid into the grain." },
      {
        skala: "10 nm",
        navn: "Meso- and micropores",
        tekst: "Mesopores are 2–50 nm, micropores below 2 nm. This is where most of the internal surface is.",
      },
    ],
    merknad: "Pore sizes follow the IUPAC classification. Illustration, not to scale.",
  },
  kjemi: {
    nr: "04",
    etikett: "Chemistry",
    tittel: "From urine to ammonia, and back.",
    tekst:
      "Ammonia in the stable comes from nitrogen in urine and manure. In horses it is mostly urea. In hens it is mostly uric acid, which also breaks down to ammonia. The enzyme urease splits urea, and the ammonia that forms can escape into the air.",
    likninger: [
      { formel: "CO(NH₂)₂ + H₂O → 2 NH₃ + CO₂", tekst: "Urease splits urea" },
      { formel: "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻", tekst: "The balance depends on pH" },
      { formel: "R–COO⁻ + NH₄⁺ → R–COO⁻·NH₄⁺", tekst: "Ammonium binds to the surface" },
    ],
    mekanismer: [
      { nr: "A", tittel: "Physical adsorption", tekst: "Gas molecules can be held on the internal surface of the pores." },
      {
        nr: "B",
        tittel: "Cation exchange",
        tekst: "Oxygen-containing groups on the surface, such as carboxyl, can bind positively charged ammonium (NH₄⁺).",
      },
      {
        nr: "C",
        tittel: "Moisture control",
        tekst: "Biochar can hold a lot of water. Drier bedding can mean less microbial activity, and therefore less ammonia.",
      },
    ],
    figur: { overflate: "Pore surface", molekyl: "NH₄⁺" },
    forbehold:
      "The effect depends on pH, moisture and how the biochar is made. Biochar is often alkaline, and a high pH shifts the balance towards NH₃. That is why we will measure the effect in a real stable before we promise anything.",
  },
  karbon: {
    nr: "05",
    etikett: "Carbon",
    tittel: "Carbon that stays put.",
    tekst:
      "When a tree rots or burns, its carbon returns to the air as CO₂. In biochar, much of the carbon is locked in aromatic rings that microbes take a very long time to break down. When used bedding becomes a soil improver, the carbon goes into the soil with it.",
    stabilitet:
      "A common measure of stability is the ratio of hydrogen to organic carbon (H/C). The lower it is, the more aromatic and stable the biochar. The European Biochar Certificate (EBC) requires H/C below 0.7.",
    flyt: [
      { navn: "Atmosphere", tekst: "CO₂" },
      { navn: "Tree", tekst: "Photosynthesis" },
      { navn: "Biochar", tekst: "Pyrolysis" },
      { navn: "Stable", tekst: "Bedding" },
      { navn: "Soil", tekst: "Storage" },
    ],
  },
  spesifikasjoner: {
    nr: "06",
    etikett: "Specifications",
    tittel: "In short.",
    rader: [
      { navn: "Feedstock", verdi: "Sitka spruce (Picea sitchensis) removed to protect nature" },
      { navn: "Process", verdi: "Pyrolysis" },
      { navn: "Temperature", verdi: "Approx. 600 °C" },
      { navn: "Atmosphere", verdi: "Almost no oxygen" },
      { navn: "Composition", verdi: "Biochar mixed with wood shavings" },
      { navn: "Use", verdi: "Poultry houses and stables" },
      { navn: "After use", verdi: "Composting and soil improvement" },
      { navn: "Status", verdi: "Prototype. A stable trial is being planned." },
    ],
  },
  neste: {
    nr: "07",
    etikett: "Next step",
    tittel: "From theory to measurements.",
    tekst:
      "We are planning a trial in a real stable. Bedding with biochar will be compared with regular bedding in a control pen, under the same conditions.",
    malinger: ["Ammonia (NH₃) in the air", "pH of the bedding", "Moisture in the bedding", "Temperature and humidity"],
    kontaktTekst: "Do you have a stable we could test in? We would love to hear from you.",
    knapp: "Get in touch",
  },
};

export const teknologiTekst: Record<Sprak, TeknologiTekst> = { no, en };
