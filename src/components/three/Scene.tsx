"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { useContext, useEffect, useRef, useState } from "react";
import { SceneActivity } from "./ThreeRoot";
import { useReducedMotion } from "@/lib/hooks";

const SceneView = dynamic(() => import("./SceneView").then((m) => m.SceneView), { ssr: false });

/**
 * A DOM box that the shared canvas renders into. Content is only drawn while on screen.
 * Loaded after hydration so three.js never blocks the first paint.
 */
export function Scene({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const setVisible = useContext(SceneActivity);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!box.current || reduced) return;
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: "500px" });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (!near || reduced) return;
    setVisible(n => n + 1);
    return () => setVisible(n => n - 1);
  }, [near, reduced, setVisible]);

  return (
    <div ref={box} className={className}>
      {near && !reduced && (
        <SceneView className="block size-full">
          {label ? <group name={label}>{children}</group> : children}
        </SceneView>
      )}
    </div>
  );
}
