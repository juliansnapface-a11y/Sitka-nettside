import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Toppmeny from "@/components/ny/Toppmeny";
import Bunn from "@/components/ny/Bunn";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import TeknologiGlimt from "@/components/TeknologiGlimt";
import Process from "@/components/Process";
import Customers from "@/components/Customers";
import Contact from "@/components/Contact";
import { SprakProvider } from "@/components/Sprak";
import type { Sprak } from "@/lib/sprak";

// Forsiden, på norsk eller engelsk. Hver seksjon ligger i sin egen fil i mappen «components».
// Teksten ligger i components/innhold.ts
export default function Forside({ lang }: { lang: Sprak }) {
  return (
    <SprakProvider lang={lang}>
      <SmoothScroll />
      <Preloader />
      <Toppmeny lang={lang} side="forside" />
      <main>
        <Hero />
        <Intro />
        <Problem />
        <Solution />
        <TeknologiGlimt />
        <Process />
        <Customers />
        <Contact />
      </main>
      <Bunn lang={lang} side="forside" />
    </SprakProvider>
  );
}
