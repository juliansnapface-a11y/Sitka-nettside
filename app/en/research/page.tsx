import type { Metadata } from "next";
import { SprakProvider } from "@/components/Sprak";
import ForskningSide from "@/components/sider/ForskningSide";
import { sprakLenkerEn } from "@/lib/sprak";

// The English version of «Forskning». Text lives in components/sider/ForskningSide.tsx

export const metadata: Metadata = {
  title: "Research: report on Sitka spruce in Norway",
  description:
    "Sitka's research report on Sitka spruce in Norwegian nature: risk assessment, spread, effects on coastal heathland and projections towards 2050 and 2100. 16 pages, 32 sources.",
  alternates: sprakLenkerEn("forskning"),
  openGraph: {
    title: "Research | Sitka",
    description: "Report: future nature loss from Sitka spruce in Norway, with status, spread and projections towards 2050 and 2100.",
    url: "/en/research",
    locale: "en_GB",
    alternateLocale: ["nb_NO"],
    type: "article",
    siteName: "Sitka",
  },
};

export default function Page() {
  return (
    <SprakProvider lang="en">
      <ForskningSide lang="en" />
    </SprakProvider>
  );
}
