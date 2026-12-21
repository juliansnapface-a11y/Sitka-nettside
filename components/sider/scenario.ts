// Regnemodellen fra fagrapporten (kapittel 6.1):
// areal i år y = S + (M − S) × min(1, (y − 2026) / 74), med S = 50 km² i 2026.
// M er nivået i 2100: 500 km² (ingen tiltak), 375 km² (dagens innsats) og 250 km² (økt fjerning).

export const START = 2026;
export const SLUTT = 2100;
export const S = 50;

export function areal(m: number, aar: number) {
  return S + (m - S) * Math.min(1, (aar - START) / (SLUTT - START));
}
