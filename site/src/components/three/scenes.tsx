"use client";

import { Scene } from "./Scene";
import { SurfaceCode } from "./SurfaceCode";
import { BlochCluster } from "./Bloch";
import { EllipticCurve } from "./Curve";
import { CryptoLattice } from "./Lattice";

/**
 * Complete scenes, each one a single module boundary.
 *
 * Everything that touches @react-three/fiber lives behind this file, which is only ever
 * reached through a `dynamic(..., { ssr: false })` import. React Three Fiber builds a
 * reconciler at module-evaluation time and there is no WebGL context on the server, so the
 * whole tree — wrapper and contents together — has to sit on the client side of that
 * boundary. Keeping it to one file also keeps three.js out of the initial JS payload.
 */

export function SurfaceCodeScene() {
  return (
    <Scene className="h-full w-full" camera={[0, 0.6, 7.2]} fov={46}>
      <SurfaceCode />
    </Scene>
  );
}

export function BlochScene() {
  return (
    <Scene className="h-full w-full" camera={[0, 0, 6.4]} fov={40}>
      <BlochCluster count={5} />
    </Scene>
  );
}

export function CurveScene() {
  return (
    <Scene className="h-full w-full" camera={[0.4, 0.2, 7.4]} fov={40}>
      <EllipticCurve />
    </Scene>
  );
}

export function LatticeScene() {
  return (
    <Scene className="h-full w-full" camera={[0, 0, 5.4]} fov={42}>
      <CryptoLattice />
    </Scene>
  );
}
