"use client";

// Små, rolige animasjoner som brukes i den minimalistiske stilen (forsiden og teknologisiden)

import { useRef, type ReactNode } from "react";
import { motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";

export const ease = [0.22, 1, 0.36, 1] as const;

// Linjer som glir opp bak en usynlig maske, én etter én.
// play: styr selv når den starter (brukes øverst på siden). Ellers starter den når teksten kommer inn på skjermen.
export function Linjer({
  linjer,
  className = "",
  linjeKlasse = "",
  farger = [],
  delay = 0,
  play,
}: {
  linjer: string[];
  className?: string;
  linjeKlasse?: string;
  // egen farge per linje, for eksempel ["", "text-off/45"]
  farger?: string[];
  delay?: number;
  play?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  const vis = play ?? inView;
  return (
    <span ref={ref} className={`block ${className}`}>
      <span className="sr-only">{linjer.join(" ")}</span>
      {linjer.map((l, i) => (
        <span key={i} aria-hidden className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
          <motion.span
            className={`block will-change-transform ${linjeKlasse} ${farger[i] ?? ""}`}
            initial={{ y: "110%" }}
            animate={vis ? { y: "0%" } : undefined}
            transition={{ duration: 1.2, delay: delay + i * 0.1, ease }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

// Toner inn og glir litt opp når den kommer inn på skjermen
export function Tone({
  children,
  className = "",
  delay = 0,
  y = 24,
  play,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  play?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  const vis = play ?? inView;
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={vis ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

// Liten etikett over overskrifter: «01  Problemet» med en tynn strek
export function Etikett({ nr, children, className = "" }: { nr?: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  return (
    <div ref={ref} className={`flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-off/55 ${className}`}>
      {nr && <span className="text-red">{nr}</span>}
      <motion.span
        className="block h-px w-10 origin-left bg-current opacity-50"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : undefined}
        transition={{ duration: 1, ease }}
      />
      <span>{children}</span>
    </div>
  );
}

function Ord({ ord, i, antall, progress }: { ord: string; i: number; antall: number; progress: MotionValue<number> }) {
  const start = i / antall;
  const opacity = useTransform(progress, [start, start + 1.5 / antall], [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {ord}{" "}
    </motion.span>
  );
}

// Stor tekst som «lyser opp» ord for ord mens du scroller
export function ScrollOrd({ tekst, className = "" }: { tekst: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const ord = tekst.split(" ");
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{tekst}</span>
      <span aria-hidden>
        {ord.map((o, i) => (
          <Ord key={i} ord={o} i={i} antall={ord.length} progress={scrollYProgress} />
        ))}
      </span>
    </p>
  );
}

// Hvit knapp med pil som glir når du holder over
export function Knapp({
  href,
  children,
  variant = "lys",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "lys" | "strek";
  className?: string;
}) {
  const stil =
    variant === "lys"
      ? "bg-off text-ink hover:bg-red hover:text-off"
      : "border border-off/30 text-off hover:border-off";
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full px-6 py-3 font-tight text-[15px] font-normal transition-colors duration-300 ${stil} ${className}`}
    >
      {children}
      <span aria-hidden className="relative block h-4 w-4 overflow-hidden">
        <span className="absolute inset-0 transition-transform duration-500 group-hover:translate-x-full">→</span>
        <span className="absolute inset-0 -translate-x-full transition-transform duration-500 group-hover:translate-x-0">→</span>
      </span>
    </a>
  );
}
