"use client";

import { MotionGlobalConfig } from "motion/react";

// Julian ville ha en helt rolig nettside uten animasjoner (desember 2026).
// Denne linja gjør at alle Motion-animasjoner hopper rett til sluttresultatet i stedet for å bevege seg.
MotionGlobalConfig.skipAnimations = true;

export default function IngenAnimasjon() {
  return null;
}
