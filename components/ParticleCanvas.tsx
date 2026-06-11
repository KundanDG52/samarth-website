"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 260;

function Particles() {
  const meshRef   = useRef<THREE.Points>(null);
  const { viewport, pointer } = useThree();

  // Build stable positions and phases once
  const [positions, phases] = useMemo(() => {
    const pos: number[] = [];
    const ph: number[]  = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos.push(
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8
      );
      ph.push(Math.random() * Math.PI * 2);
    }
    return [new Float32Array(pos), ph];
  }, []);

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions.slice(), 3));
    return g;
  }, [positions]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t   = clock.getElapsedTime();
    const arr = meshRef.current.geometry.attributes.position.array as Float32Array;
    const base = positions;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const idx = i * 3;
      const ph  = phases[i];
      arr[idx]     = base[idx]     + Math.sin(t * 0.3 + ph) * 0.3 + pointer.x * viewport.width  * 0.04;
      arr[idx + 1] = base[idx + 1] + Math.cos(t * 0.25 + ph) * 0.25 + pointer.y * viewport.height * 0.04;
      arr[idx + 2] = base[idx + 2] + Math.sin(t * 0.2 + ph * 1.3) * 0.2;
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef} geometry={geo}>
      <pointsMaterial
        color="#C8C0A0"
        size={0.055}
        sizeAttenuation
        transparent
        opacity={0.75}
        depthWrite={false}
      />
    </points>
  );
}

export default function ParticleCanvas() {
  return (
    <Canvas
      frameloop="always"
      camera={{ position: [0, 0, 8], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      className="r3f-canvas"
    >
      <ambientLight intensity={0.5} />
      <Particles />
    </Canvas>
  );
}
