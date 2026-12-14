// Felles byggeklosser for den minimalistiske stilen (forsiden og teknologisiden).
// Alt står stille: ingen animasjoner (Julian ba om det i desember 2026).

import type { ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

// Overskrift delt i linjer, med egen farge per linje
export function Linjer({
  linjer,
  className = "",
  linjeKlasse = "",
  farger = [],
}: {
  linjer: string[];
  className?: string;
  linjeKlasse?: string;
  // egen farge per linje, for eksempel ["", "text-off/45"]
  farger?: string[];
  delay?: number;
  play?: boolean;
}) {
  return (
    <span className={`block ${className}`}>
      {linjer.map((l, i) => (
        <span key={i} className={`block ${linjeKlasse} ${farger[i] ?? ""}`}>
          {l}{" "}
        </span>
      ))}
    </span>
  );
}

// En vanlig boks rundt innhold (het «Tone» fordi den tonet inn før; nå står den bare stille)
export function Tone({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  play?: boolean;
}) {
  return <div className={className}>{children}</div>;
}

// Liten etikett over overskrifter: «01  Problemet» med en tynn strek
export function Etikett({ nr, children, className = "" }: { nr?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-off/55 ${className}`}>
      {nr && <span className="text-red">{nr}</span>}
      <span className="block h-px w-10 bg-current opacity-50" />
      <span>{children}</span>
    </div>
  );
}

// Stor tekst (lyste før opp ord for ord når du scrollet; nå står den bare der)
export function ScrollOrd({ tekst, className = "" }: { tekst: string; className?: string }) {
  return <p className={className}>{tekst}</p>;
}

// Hvit knapp med pil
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
      <span aria-hidden>→</span>
    </a>
  );
}
