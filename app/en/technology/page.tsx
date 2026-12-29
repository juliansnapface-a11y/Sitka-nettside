import type { Metadata } from "next";
import { SprakProvider } from "@/components/Sprak";
import TeknologiSide from "@/components/teknologi/TeknologiSide";
import { sprakLenkerEn } from "@/lib/sprak";

// The text on this page lives in components/teknologi/tekst.ts (under «en»)

export const metadata: Metadata = {
  title: "Technology: pyrolysis, pore structure and ammonia",
  description:
    "How the Sitka bedding additive works: pyrolysis of Sitka spruce, the pore structure of biochar, the chemistry of ammonia and ammonium, and carbon that stays in the soil.",
  alternates: sprakLenkerEn("teknologi"),
  openGraph: {
    title: "Technology | Sitka",
    description: "Biochar from Sitka spruce, engineered for the stable. Layer by layer, from wood to pores and surface chemistry.",
    url: "/en/technology",
    locale: "en_GB",
    alternateLocale: ["nb_NO"],
    type: "article",
    siteName: "Sitka",
  },
};

export default function Page() {
  return (
    <SprakProvider lang="en">
      <TeknologiSide lang="en" />
    </SprakProvider>
  );
}
