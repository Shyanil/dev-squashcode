"use client";

import dynamic from "next/dynamic";
import { createContext, useRef, useState, type ReactNode } from "react";
import { useWebGL, useReducedMotion } from "@/lib/hooks";

const Canvas3D = dynamic(() => import("./Canvas3D").then((m) => m.Canvas3D), { ssr: false });

export const SceneActivity = createContext<React.Dispatch<React.SetStateAction<number>>>(() => {});

function VisibleCanvas({ source }: { source: React.RefObject<HTMLDivElement | null> }) {
  const webgl = useWebGL();
  return webgl ? <Canvas3D eventSource={source} /> : null;
}

/**
 * One shared WebGL context for the whole page. Each 3D moment on the page is a
 * drei <View> that renders into its own DOM box through this single canvas.
 */
export function ThreeRoot({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(0);
  const reduced = useReducedMotion();

  return (
    <div ref={ref} className="relative">
      {visible > 0 && !reduced && <VisibleCanvas source={ref} />}
      <SceneActivity.Provider value={setVisible}>
        <div className="relative z-10">{children}</div>
      </SceneActivity.Provider>
    </div>
  );
}
