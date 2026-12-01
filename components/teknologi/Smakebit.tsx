"use client";

// Den lille 3D-versjonen av «Lag for lag» som vises på forsiden

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import type { MotionValue } from "motion/react";
import { Feilgrense, Stabel, harWebGL } from "./Eksplodert";

const RED = "#E0201A";

export default function Smakebit({ progress }: { progress: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const [webgl, setWebgl] = useState(true);
  const [synlig, setSynlig] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWebgl(harWebGL());
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setSynlig(e.isIntersecting), { rootMargin: "100px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-full w-full">
      {webgl && (
        <Feilgrense reserve={null}>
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
            <Stabel progress={progress} markering={false} forskyv={1.7} />
          </Canvas>
        </Feilgrense>
      )}
    </div>
  );
}
