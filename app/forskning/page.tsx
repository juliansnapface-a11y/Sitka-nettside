import type { Metadata } from "next";
import { SprakProvider } from "@/components/Sprak";
import ForskningSide from "@/components/sider/ForskningSide";
import { sprakLenker } from "@/lib/sprak";

// Teksten på denne siden ligger i components/sider/ForskningSide.tsx

export const metadata: Metadata = {
  title: "Forskning: fagrapport om sitkagran i Norge",
  description:
    "Sitkas fagrapport om sitkagran i norsk natur: risikovurdering, spredning, virkninger på kystlyngheia og prognoser mot 2050 og 2100. 16 sider, 32 kilder.",
  alternates: sprakLenker("forskning"),
  openGraph: {
    title: "Forskning | Sitka",
    description: "Fagrapport: fremtidig naturødeleggelse fra sitkagran i Norge, med status, spredning og prognoser mot 2050 og 2100.",
    url: "/forskning",
    locale: "nb_NO",
    alternateLocale: ["en_GB"],
    type: "article",
    siteName: "Sitka",
  },
};

export default function Page() {
  return (
    <SprakProvider lang="no">
      <ForskningSide lang="no" />
    </SprakProvider>
  );
}
