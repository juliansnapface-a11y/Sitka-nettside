"use client";

// Den lille 3D-versjonen av «Lag for lag» som vises på forsiden. Står helt stille.

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { Feilgrense, Stabel, harWebGL } from "./Eksplodert";

const RED = "#E0201A";

export default function Smakebit() {
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWebgl(harWebGL());
  }, []);

  if (!webgl) return null;
  return (
    <Feilgrense reserve={null}>
      <Canvas
        frameloop="demand"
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
        <Stabel />
      </Canvas>
    </Feilgrense>
  );
}
