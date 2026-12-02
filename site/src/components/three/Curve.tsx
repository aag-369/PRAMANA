"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * An elliptic curve over the reals, drawn as a tube, with points walking the group law.
 *
 * `y² = x³ + ax + b` is the object behind every ECDSA signature and every ECDH handshake,
 * and the discrete logarithm on it is the cheapest target a quantum computer will have.
 * PRAMANA costs the attack on this curve by synthesising its point-addition circuit.
 */
export function EllipticCurve({ a = -1.6, b = 1.4 }: { a?: number; b?: number }) {
  const group = useRef<THREE.Group>(null);
  const walkers = useRef<(THREE.Mesh | null)[]>([]);

  const { branchPoints, ovalPoints, xMin } = useMemo(() => {
    // Real roots of x^3 + ax + b determine where the curve exists.
    const sample = (from: number, to: number, n: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= n; i++) {
        const x = from + ((to - from) * i) / n;
        const y2 = x * x * x + a * x + b;
        if (y2 < 0) continue;
        pts.push(new THREE.Vector3(x, Math.sqrt(y2), 0));
      }
      const mirrored = pts.map((p) => new THREE.Vector3(p.x, -p.y, 0)).reverse();
      return [...mirrored, ...pts];
    };
    return {
      branchPoints: sample(-0.75, 2.6, 160),
      ovalPoints: sample(-2.0, -1.0, 120),
      xMin: -2.1,
    };
  }, [a, b]);

  const branchCurve = useMemo(
    () => new THREE.CatmullRomCurve3(branchPoints),
    [branchPoints],
  );
  const ovalCurve = useMemo(
    () => (ovalPoints.length > 4 ? new THREE.CatmullRomCurve3(ovalPoints) : null),
    [ovalPoints],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      // Small amplitudes on purpose: swung further, the tube stops reading as a curve in
      // the plane and becomes an abstract ribbon.
      group.current.rotation.y = Math.sin(t * 0.22) * 0.22;
      group.current.rotation.x = -0.06 + Math.sin(t * 0.17) * 0.05;
    }
    walkers.current.forEach((m, i) => {
      if (!m) return;
      const u = (t * 0.1 + i / Math.max(walkers.current.length, 1)) % 1;
      const p = branchCurve.getPoint(u);
      m.position.set(p.x, p.y, p.z);
    });
  });

  return (
    <group ref={group} position={[-0.3, 0, 0]} scale={0.82}>
      <mesh>
        <tubeGeometry args={[branchCurve, 220, 0.028, 10, false]} />
        <meshStandardMaterial
          color="#21918c"
          emissive="#21918c"
          emissiveIntensity={0.7}
          roughness={0.3}
        />
      </mesh>
      {ovalCurve && (
        <mesh>
          <tubeGeometry args={[ovalCurve, 140, 0.024, 10, false]} />
          <meshStandardMaterial
            color="#3b528b"
            emissive="#3b528b"
            emissiveIntensity={0.6}
            roughness={0.3}
          />
        </mesh>
      )}
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(el) => { walkers.current[i] = el; }}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial
            color="#fde725"
            emissive="#fde725"
            emissiveIntensity={1.4}
          />
        </mesh>
      ))}
      <gridHelper
        args={[7, 14, "#1b2030", "#141826"]}
        rotation={[Math.PI / 2, 0, 0]}
        position={[xMin + 2.4, 0, -0.06]}
      />
    </group>
  );
}
