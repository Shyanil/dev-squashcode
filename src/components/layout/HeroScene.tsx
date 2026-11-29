"use client";

import dynamic from "next/dynamic";
import { Scene } from "@/components/three/Scene";
import { useDarkTheme, useIsLarge } from "@/lib/hooks";
import type { OrbShape } from "@/components/three/PageOrb";
import { PerspectiveCamera } from "@react-three/drei";

const PageOrb = dynamic(() => import("@/components/three/PageOrb").then((m) => m.PageOrb), { ssr: false });
const LogoSheet = dynamic(() => import("@/components/three/LogoSheet").then((m) => m.LogoSheet), { ssr: false });
const ServicesOrbit = dynamic(() => import("@/components/three/ServicesOrbit").then((m) => m.ServicesOrbit), { ssr: false });
const HeroBloom = dynamic(() => import("@/components/three/HeroBloom").then((m) => m.HeroBloom), { ssr: false });

export type HeroSceneProps =
  | { kind: "orb"; shape?: OrbShape; hue?: number }
  | { kind: "logo" }
  | { kind: "orbit" }
  | { kind: "bloom" };

export function HeroScene(props: HeroSceneProps & { className?: string }) {
  const large = useIsLarge();
  const dark = useDarkTheme();
  return (
    <Scene className={props.className}>
      {props.kind === "orb" && <PageOrb shape={props.shape} hue={props.hue} />}
      {props.kind === "logo" && <LogoSheet />}
      {props.kind === "bloom" && <HeroBloom size={large ? 0.9 : 0.68} dark={dark} />}
      {props.kind === "orbit" && (
        <>
          <PerspectiveCamera makeDefault fov={34} position={[0, 0.4, 11.5]} />
          <ServicesOrbit autoplay />
        </>
      )}
    </Scene>
  );
}
