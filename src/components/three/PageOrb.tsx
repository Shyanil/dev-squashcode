"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { scrollState } from "@/lib/scroll-state";
import { GlassSheet } from "./GlassSheet";
import { StudioLights } from "./Lights";

export type OrbShape = "knot" | "orb" | "rings" | "prism" | "capsule";

function Body({ shape, color }: { shape: OrbShape; color: THREE.Color }) {
  const mat = (
    <meshPhysicalMaterial
      color={color}
      metalness={0.25}
      roughness={0.12}
      clearcoat={1}
      clearcoatRoughness={0.08}
      iridescence={1}
      iridescenceIOR={1.4}
      iridescenceThicknessRange={[180, 620]}
      emissive={color}
      emissiveIntensity={0.12}
    />
  );
  switch (shape) {
    case "knot":
      return <mesh>{mat}<torusKnotGeometry args={[0.95, 0.32, 220, 32, 2, 3]} /></mesh>;
    case "rings":
      return (
        <group>
          {[0, 1, 2].map((i) => (
            <mesh key={i} rotation={[i * 1.05, i * 0.6, 0]}>
              <torusGeometry args={[1.25 - i * 0.18, 0.11, 32, 160]} />
              {mat}
            </mesh>
          ))}
          <mesh>
            <sphereGeometry args={[0.42, 48, 48]} />
            {mat}
          </mesh>
        </group>
      );
    case "prism":
      return <mesh>{mat}<icosahedronGeometry args={[1.25, 0]} /></mesh>;
    case "capsule":
      return <mesh rotation={[0, 0, 0.6]}>{mat}<capsuleGeometry args={[0.55, 1.3, 16, 48]} /></mesh>;
    default:
      return <mesh>{mat}<sphereGeometry args={[1.15, 96, 96]} /></mesh>;
  }
}

/**
 * Inner-page hero moment: an iridescent form floating among dark glass sheets,
 * following the pointer like the homepage scenes.
 */
export function PageOrb({ shape = "orb", hue = 340 }: { shape?: OrbShape; hue?: number }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const color = useMemo(() => new THREE.Color().setHSL(hue / 360, 0.8, 0.58), [hue]);

  useFrame((state, dt) => {
    const k = Math.min(1, dt * 3);
    const g = group.current;
    if (g) {
      g.rotation.y += (scrollState.pointer.x * 0.4 - g.rotation.y) * k;
      g.rotation.x += (-scrollState.pointer.y * 0.25 - g.rotation.x) * k;
    }
    if (spin.current) {
      spin.current.rotation.y += dt * 0.25;
      spin.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault fov={32} position={[0, 0, 8]} />
      <StudioLights intensity={1} />
      <group ref={group}>
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
          <group ref={spin}>
            <Body shape={shape} color={color} />
          </group>
        </Float>
        <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.9}>
          <group position={[-1.9, -1.2, -1.6]} rotation={[0.3, 0.5, 0.2]}>
            <GlassSheet width={1.4} height={0.95} depth={0.5} highlight={false} />
          </group>
        </Float>
        <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.7}>
          <group position={[1.9, 1.3, -2]} rotation={[-0.2, -0.5, 0.1]}>
            <GlassSheet width={1.1} height={1.1} depth={0.7} highlight={false} />
          </group>
        </Float>
      </group>
    </>
  );
}
