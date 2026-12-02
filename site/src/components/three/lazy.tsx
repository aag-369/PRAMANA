"use client";

import dynamic from "next/dynamic";

/**
 * Client-only entry points for the 3D scenes.
 *
 * The fallback is not a spinner. A spinner would promise that something is coming and then
 * flash; a soft field of the scene's own colour reads as part of the design whether or not
 * the canvas ever arrives, which is also what a reduced-motion viewer sees permanently.
 *
 * The option objects are written out in full rather than built by a helper, because the Next
 * compiler reads `next/dynamic`'s second argument statically and rejects anything that is not
 * an object literal.
 */
function Field({ tint }: { tint: string }) {
  return (
    <div
      aria-hidden
      className="h-full w-full"
      style={{ background: `radial-gradient(ellipse at 50% 45%, ${tint}, transparent 62%)` }}
    />
  );
}

export const SurfaceCodeScene = dynamic(
  () => import("./scenes").then((m) => m.SurfaceCodeScene),
  { ssr: false, loading: () => <Field tint="rgba(33,145,140,0.16)" /> },
);

export const BlochScene = dynamic(() => import("./scenes").then((m) => m.BlochScene), {
  ssr: false,
  loading: () => <Field tint="rgba(94,201,98,0.12)" />,
});

export const CurveScene = dynamic(() => import("./scenes").then((m) => m.CurveScene), {
  ssr: false,
  loading: () => <Field tint="rgba(33,145,140,0.13)" />,
});

export const LatticeScene = dynamic(() => import("./scenes").then((m) => m.LatticeScene), {
  ssr: false,
  loading: () => <Field tint="rgba(59,82,139,0.16)" />,
});
