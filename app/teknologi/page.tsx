import type { Metadata } from "next";
import { SprakProvider } from "@/components/Sprak";
import TeknologiSide from "@/components/teknologi/TeknologiSide";
import { sprakLenker } from "@/lib/sprak";

// Teksten på denne siden ligger i components/teknologi/tekst.ts

export const metadata: Metadata = {
  title: "Teknologi: pyrolyse, porestruktur og ammoniakk",
  description:
    "Slik virker Sitka strøtilskudd: pyrolyse av sitkagran, biokullets porestruktur, kjemien bak ammoniakk og ammonium, og karbon som blir liggende i jorda.",
  alternates: sprakLenker("teknologi"),
  openGraph: {
    title: "Teknologi | Sitka",
    description: "Biokull fra sitkagran, konstruert for stallen. Lag for lag, fra trevirke til porer og overflatekjemi.",
    url: "/teknologi",
    locale: "nb_NO",
    alternateLocale: ["en_GB"],
    type: "article",
    siteName: "Sitka",
  },
};

export default function Page() {
  return (
    <SprakProvider lang="no">
      <TeknologiSide lang="no" />
    </SprakProvider>
  );
}
