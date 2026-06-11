"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

function TorusKnot() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.12;
    meshRef.current.rotation.y = t * 0.18;
    meshRef.current.rotation.z = t * 0.06;
  });

  return (
    <mesh ref={meshRef} scale={1.6}>
      <torusKnotGeometry args={[1, 0.32, 200, 32, 2, 3]} />
      <meshStandardMaterial
        color="#C8C8C8"
        metalness={0.95}
        roughness={0.08}
        envMapIntensity={2.2}
      />
    </mesh>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.3} color="#ffffff" />
      <pointLight position={[4, 6, 4]}   intensity={80}  color="#B8973A" />
      <pointLight position={[-5, -4, 3]} intensity={60}  color="#C0C0C0" />
      <pointLight position={[0, -6, -4]} intensity={40}  color="#ffffff" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.35}
        penumbra={1}
        intensity={120}
        color="#fffbe8"
        castShadow
      />
    </>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      frameloop="always"
      camera={{ position: [0, 0, 5.5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      className="r3f-canvas"
    >
      <Lights />
      <TorusKnot />
      <Environment preset="city" />
    </Canvas>
  );
}
