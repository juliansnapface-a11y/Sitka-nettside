"use client";
/* eslint-disable react-hooks/immutability -- three.js-objekter endres med vilje i hver frame */

// «Eksplodert» 3D-tegning av materialet: fem skiver ligger først samlet som én,
// og glir fra hverandre mens du scroller. Skiva du leser om lyser opp, de andre blir svake.

import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, type MotionValue } from "motion/react";
import { ringPoints } from "../rings";
import { Etikett, ease } from "../ny/Animasjon";
import type { TeknologiTekst } from "./tekst";

const RED = "#E0201A";
const ANTALL = 5;

// Når på scrollen ting skjer (0 = toppen av seksjonen, 1 = bunnen)
const EKSPLODER_FRA = 0.06;
const EKSPLODER_TIL = 0.28;
const LAG_FRA = 0.26;

function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function aktivtLag(p: number) {
  if (p < LAG_FRA) return -1;
  return Math.min(ANTALL - 1, Math.floor(((p - LAG_FRA) / (1 - LAG_FRA)) * ANTALL));
}

// ---------- Teksturer for toppen av hver skive (tegnes på et lerret) ----------

function lerret(tegn: (g: CanvasRenderingContext2D, S: number) => void) {
  const S = 512;
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const g = cv.getContext("2d")!;
  tegn(g, S);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function tegnRinger(g: CanvasRenderingContext2D, S: number, farge: string, bredde: number) {
  g.strokeStyle = farge;
  g.lineWidth = bredde;
  g.lineJoin = "round";
  for (const ring of ringPoints(S / 2, S / 2, S * 0.49, 9)) {
    g.beginPath();
    ring.points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.closePath();
    g.stroke();
  }
}

function lagTeksturer() {
  // 01 Råstoff: lyst trevirke med årringer
  const tre = lerret((g, S) => {
    const grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    grad.addColorStop(0, "#8a6446");
    grad.addColorStop(1, "#4a3020");
    g.fillStyle = grad;
    g.fillRect(0, 0, S, S);
    const r = rand(11);
    for (let i = 0; i < 120; i++) {
      const a = r() * Math.PI * 2;
      g.strokeStyle = `rgba(40,20,10,${0.05 + r() * 0.08})`;
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(S / 2 + Math.cos(a) * S * 0.04, S / 2 + Math.sin(a) * S * 0.04);
      g.lineTo(S / 2 + Math.cos(a) * S * (0.3 + r() * 0.18), S / 2 + Math.sin(a) * S * (0.3 + r() * 0.18));
      g.stroke();
    }
    tegnRinger(g, S, "rgba(48,26,14,0.75)", 5);
  });

  // 02 Pyrolyse: glødende kjerne
  const glo = lerret((g, S) => {
    g.fillStyle = "#000";
    g.fillRect(0, 0, S, S);
    const grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    grad.addColorStop(0, "rgba(255,170,90,1)");
    grad.addColorStop(0.35, "rgba(240,70,30,0.9)");
    grad.addColorStop(0.8, "rgba(140,15,10,0.5)");
    grad.addColorStop(1, "rgba(60,5,5,0.2)");
    g.fillStyle = grad;
    g.fillRect(0, 0, S, S);
    tegnRinger(g, S, "rgba(20,0,0,0.55)", 4);
  });

  // 03 Karbonskjelett: sekskanter som minner om tverrsnitt av trakeider
  const kull = lerret((g, S) => {
    g.fillStyle = "#0b0909";
    g.fillRect(0, 0, S, S);
    const r = 11;
    const h = Math.sqrt(3) * r;
    g.strokeStyle = "rgba(150,140,140,0.5)";
    g.lineWidth = 1.6;
    for (let y = 0; y < S + h; y += h) {
      for (let x = 0, k = 0; x < S + r * 2; x += r * 1.5, k++) {
        const cy = y + (k % 2 ? h / 2 : 0);
        g.beginPath();
        for (let j = 0; j < 6; j++) {
          const a = (Math.PI / 3) * j;
          const px = x + Math.cos(a) * r * 0.86;
          const py = cy + Math.sin(a) * r * 0.86;
          if (j) g.lineTo(px, py);
          else g.moveTo(px, py);
        }
        g.closePath();
        g.stroke();
      }
    }
  });

  // 04 Porenettverk: porer i mange størrelser, koblet sammen
  const porer = lerret((g, S) => {
    g.fillStyle = "#0e0a0a";
    g.fillRect(0, 0, S, S);
    const r = rand(4);
    const p = Array.from({ length: 170 }, () => ({ x: r() * S, y: r() * S, rr: 2 + Math.pow(r(), 2.2) * 18 }));
    g.strokeStyle = "rgba(244,238,238,0.13)";
    g.lineWidth = 1;
    p.forEach((a, i) =>
      p.slice(i + 1).forEach((b) => {
        if (Math.hypot(a.x - b.x, a.y - b.y) < 46) {
          g.beginPath();
          g.moveTo(a.x, a.y);
          g.lineTo(b.x, b.y);
          g.stroke();
        }
      }),
    );
    p.forEach((a, i) => {
      g.beginPath();
      g.arc(a.x, a.y, a.rr, 0, Math.PI * 2);
      g.fillStyle = i % 9 === 0 ? RED : "#050303";
      g.fill();
      g.strokeStyle = "rgba(244,238,238,0.55)";
      g.lineWidth = 1.4;
      g.stroke();
    });
  });

  // 05 Strø: lys flis og svarte biokullkorn
  const stro = lerret((g, S) => {
    g.fillStyle = "#24180f";
    g.fillRect(0, 0, S, S);
    const r = rand(8);
    for (let i = 0; i < 520; i++) {
      g.save();
      g.translate(r() * S, r() * S);
      g.rotate(r() * Math.PI);
      g.fillStyle = `hsl(${28 + r() * 10},${35 + r() * 20}%,${48 + r() * 18}%)`;
      g.fillRect(-12, -3, 24 + r() * 10, 5 + r() * 3);
      g.restore();
    }
    for (let i = 0; i < 260; i++) {
      g.beginPath();
      g.arc(r() * S, r() * S, 2 + r() * 5, 0, Math.PI * 2);
      g.fillStyle = i % 14 === 0 ? RED : "#080606";
      g.fill();
    }
  });

  return [tre, glo, kull, porer, stro];
}

// ---------- 3D-scenen ----------

// markering: lys opp én skive om gangen (av på forsiden, der den bare er en smakebit)
// forskyv: flytt stabelen sidelengs (i 3D-enheter) på store skjermer
export function Stabel({
  progress,
  markering = true,
  forskyv = 0,
}: {
  progress: MotionValue<number>;
  markering?: boolean;
  forskyv?: number;
}) {
  const gruppe = useRef<THREE.Group>(null);
  const lag = useRef<(THREE.Group | null)[]>([]);
  const { viewport } = useThree();

  const { materialer, kanter, akse } = useMemo(() => {
    const tex = lagTeksturer();
    const materialer = tex.map((t, i) => {
      const side = new THREE.MeshStandardMaterial({
        color: i === 1 ? "#5a0d08" : i === 0 ? "#3a2416" : "#141010",
        emissive: i === 1 ? new THREE.Color(RED) : new THREE.Color("#000"),
        emissiveIntensity: i === 1 ? 0.6 : 0,
        roughness: 0.85,
        metalness: 0.05,
        transparent: true,
      });
      const topp = new THREE.MeshStandardMaterial({
        map: t,
        emissiveMap: i === 1 ? t : null,
        emissive: i === 1 ? new THREE.Color("#ffffff") : new THREE.Color("#000"),
        emissiveIntensity: i === 1 ? 0.9 : 0,
        roughness: i === 0 || i === 4 ? 0.8 : 0.55,
        metalness: i === 2 ? 0.25 : 0.05,
        transparent: true,
      });
      return [side, topp, side] as THREE.MeshStandardMaterial[];
    });
    const kanter = tex.map(
      () => new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0, depthWrite: false }),
    );
    const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -3, 0), new THREE.Vector3(0, 3, 0)]);
    const akse = new THREE.Line(
      geo,
      new THREE.LineDashedMaterial({ color: "#F4EEEE", dashSize: 0.06, gapSize: 0.08, transparent: true, opacity: 0 }),
    );
    akse.computeLineDistances();
    return { materialer, kanter, akse };
  }, []);

  const liten = viewport.width < 6;

  useFrame((state, dt) => {
    const p = progress.get();
    const t = state.clock.elapsedTime;
    const ut = THREE.MathUtils.smoothstep(p, EKSPLODER_FRA, EKSPLODER_TIL);
    const aktiv = markering ? aktivtLag(p) : -1;
    const g = gruppe.current;
    if (!g) return;

    g.scale.setScalar(liten ? Math.min(0.72, viewport.width * 0.19) : 0.8);
    g.position.y = liten ? 0.05 : 0;
    g.position.x = liten ? 0 : forskyv;
    g.rotation.x = 0.62 - ut * 0.12 + Math.sin(t * 0.3) * 0.02;
    g.rotation.y = t * 0.1 + p * 1.6;

    const avstand = 0.15 + ut * (liten ? 0.78 : 0.62);
    (akse.material as THREE.LineDashedMaterial).opacity = ut * 0.35;

    lag.current.forEach((l, i) => {
      if (!l) return;
      l.position.y = THREE.MathUtils.damp(l.position.y, (2 - i) * avstand, 6, dt);
      // aktiv skive skyves litt ut og lyser, de andre blir svake
      const erAktiv = aktiv === i;
      l.position.x = THREE.MathUtils.damp(l.position.x, erAktiv ? (liten ? 0 : -0.25) : 0, 4, dt);
      const mal = aktiv < 0 || erAktiv ? 1 : 0.16;
      materialer[i].forEach((m) => {
        m.opacity = THREE.MathUtils.damp(m.opacity, mal, 5, dt);
        m.depthWrite = m.opacity > 0.9;
      });
      kanter[i].opacity = THREE.MathUtils.damp(kanter[i].opacity, erAktiv ? 1 : 0, 5, dt);
    });
    materialer[1][1].emissiveIntensity = 0.75 + Math.sin(t * 2) * 0.2;
  });

  return (
    <group ref={gruppe}>
      <primitive object={akse} />
      {materialer.map((m, i) => (
        <group key={i} ref={(el) => void (lag.current[i] = el)}>
          <mesh material={m}>
            <cylinderGeometry args={[1.5, 1.5, 0.14, 128, 1]} />
          </mesh>
          {/* rød kant rundt skiva som er aktiv */}
          <mesh rotation={[Math.PI / 2, 0, 0]} material={kanter[i]}>
            <torusGeometry args={[1.56, 0.012, 8, 160]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function harWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export class Feilgrense extends Component<{ children: ReactNode; reserve: ReactNode }, { feil: boolean }> {
  state = { feil: false };
  static getDerivedStateFromError() {
    return { feil: true };
  }
  render() {
    return this.state.feil ? this.props.reserve : this.props.children;
  }
}

// Vises hvis nettleseren ikke kan 3D: en enkel strektegning av de fem skivene
function Reserve({ aktiv }: { aktiv: number }) {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
      {Array.from({ length: ANTALL }, (_, i) => (
        <ellipse
          key={i}
          cx={200}
          cy={80 + i * 60}
          rx={150}
          ry={40}
          fill="#140d0c"
          stroke={aktiv === i ? RED : "#F4EEEE"}
          strokeOpacity={aktiv === i ? 1 : 0.3}
        />
      ))}
    </svg>
  );
}

export default function Eksplodert({ t }: { t: TeknologiTekst["anatomi"] }) {
  const ref = useRef<HTMLElement>(null);
  const lerretRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [aktiv, setAktiv] = useState(-1);
  const [webgl, setWebgl] = useState(true);
  const [synlig, setSynlig] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const a = aktivtLag(p);
    setAktiv((f) => (f === a ? f : a));
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWebgl(harWebGL());
    if (!lerretRef.current) return;
    const io = new IntersectionObserver(([e]) => setSynlig(e.isIntersecting), { rootMargin: "100px" });
    io.observe(lerretRef.current);
    return () => io.disconnect();
  }, []);

  const lagInfo = aktiv >= 0 ? t.lag[aktiv] : null;

  return (
    <section ref={ref} id="anatomi" className="relative h-[560vh] border-t border-off/10 bg-ink" aria-label={t.etikett}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="mx-auto grid h-full max-w-[1440px] grid-rows-[1fr_auto] px-5 pb-8 pt-20 md:grid-cols-12 md:grid-rows-1 md:gap-10 md:px-10 md:pb-10 md:pt-24">
          {/* tekst */}
          <div className="relative z-10 order-2 flex flex-col justify-end md:order-1 md:col-span-4 md:justify-center">
            <div className="flex items-center justify-between">
              <Etikett nr={t.nr}>{t.etikett}</Etikett>
              <a href="#pyrolyse" className="font-mono text-[10px] uppercase tracking-[0.18em] text-off/35 transition-colors hover:text-off">
                {t.hopp} ↓
              </a>
            </div>
            <h2 className="mt-5 font-tight text-[clamp(1.8rem,3vw,3rem)] font-light leading-[1.04] tracking-[-0.03em] md:mt-8">{t.tittel}</h2>

            <ol className="mt-5 grid grid-cols-5 gap-2 md:mt-10 md:block md:space-y-0.5">
              {t.lag.map((l, i) => (
                <li key={l.nr} className="md:flex md:items-center md:gap-4 md:py-1.5">
                  <span className={`block h-px w-full transition-colors duration-500 md:hidden ${aktiv === i ? "bg-red" : "bg-off/20"}`} />
                  <span className={`mt-2 block font-mono text-[10px] tracking-[0.15em] transition-colors duration-500 md:mt-0 md:text-[11px] ${aktiv === i ? "text-red" : "text-off/30"}`}>
                    {l.nr}
                  </span>
                  <span className={`hidden font-tight text-[15px] transition-colors duration-500 md:block ${aktiv === i ? "text-off" : "text-off/35"}`}>
                    {l.navn}
                  </span>
                </li>
              ))}
            </ol>

            <div className="relative mt-5 min-h-[9.5rem] md:mt-10 md:min-h-[13rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={aktiv}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease }}
                >
                  {lagInfo ? (
                    <>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-red">
                        {lagInfo.nr} · {lagInfo.navn}
                      </p>
                      <h3 className="mt-3 font-tight text-2xl font-light tracking-[-0.02em] md:text-3xl">{lagInfo.tittel}</h3>
                      <p className="mt-3 font-tight text-[14px] leading-relaxed text-off/60 md:text-[15px]">{lagInfo.tekst}</p>
                    </>
                  ) : (
                    <p className="font-tight text-[15px] leading-relaxed text-off/60 md:text-base">{t.ingress}</p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* 3D */}
          <div ref={lerretRef} className="relative order-1 -mx-5 md:order-2 md:col-span-8 md:mx-0" aria-hidden>
            {webgl ? (
              <Feilgrense reserve={<Reserve aktiv={aktiv} />}>
                <Canvas
                  frameloop={synlig ? "always" : "never"}
                  dpr={[1, 2]}
                  camera={{ position: [0, 0.4, 9], fov: 32 }}
                  gl={{ antialias: true, alpha: true }}
                  onCreated={({ gl }) => {
                    gl.toneMapping = THREE.ACESFilmicToneMapping;
                  }}
                >
                  <ambientLight intensity={0.7} />
                  <directionalLight position={[-3, 6, 5]} intensity={2.4} color="#fff3ec" />
                  <pointLight position={[2.5, -2, 2]} intensity={18} color={RED} />
                  <Stabel progress={scrollYProgress} />
                </Canvas>
              </Feilgrense>
            ) : (
              <Reserve aktiv={aktiv} />
            )}
          </div>
        </div>

        {/* fremdrift nederst */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-off/10">
          <motion.div className="h-full origin-left bg-red" style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </section>
  );
}
