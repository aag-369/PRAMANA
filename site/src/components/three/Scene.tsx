"use client";

import { Canvas } from "@react-three/fiber";
import { ReactNode, Suspense, useEffect, useState } from "react";

/**
 * A WebGL canvas that degrades honestly.
 *
 * Three guards, all deliberate: nothing renders before mount (so there is no server/client
 * mismatch), the canvas is skipped entirely when the viewer has asked for reduced motion,
 * and the device pixel ratio is capped so a retina display does not quietly cost four times
 * the fill rate.
 */
export function Scene({
  children,
  camera = [0, 0, 6] as [number, number, number],
  fov = 42,
  className = "",
}: {
  children: ReactNode;
  camera?: [number, number, number];
  fov?: number;
  className?: string;
}) {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReady(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (!ready || reduced) {
    return (
      <div
        className={`${className} pointer-events-none`}
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(33,145,140,0.16), transparent 62%)",
        }}
      />
    );
  }

  return (
    <div className={className} aria-hidden>
      <Canvas
        camera={{ position: camera, fov }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[6, 6, 8]} intensity={1.1} color="#9fe8e0" />
        <pointLight position={[-7, -3, -6]} intensity={0.6} color="#6b5bd2" />
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  );
}
