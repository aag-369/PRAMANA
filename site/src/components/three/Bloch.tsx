"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * Bloch spheres with precessing state vectors.
 *
 * Stands for the logical layer: the qubits an algorithm consumes, before any question of
 * how they are encoded.
 */
export function BlochCluster({ count = 5 }: { count?: number }) {
  const group = useRef<THREE.Group>(null);
  const arrows = useRef<(THREE.Group | null)[]>([]);

  const spheres = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        return {
          position: new THREE.Vector3(
            Math.cos(angle) * 1.5,
            Math.sin(angle * 1.7) * 0.4,
            Math.sin(angle) * 1.5,
          ),
          speed: 0.6 + (i % 3) * 0.25,
          tilt: 0.35 + (i % 4) * 0.2,
        };
      }),
    [count],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) group.current.rotation.y = t * 0.16;
    arrows.current.forEach((a, i) => {
      if (!a) return;
      a.rotation.z = spheres[i].tilt;
      a.rotation.y = t * spheres[i].speed;
    });
  });

  return (
    <group ref={group}>
      {spheres.map((s, i) => (
        <group key={i} position={s.position}>
          <mesh>
            <sphereGeometry args={[0.52, 32, 32]} />
            <meshBasicMaterial color="#21918c" wireframe transparent opacity={0.22} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.52, 0.004, 8, 64]} />
            <meshBasicMaterial color="#5ec962" transparent opacity={0.45} />
          </mesh>
          <group ref={(el) => { arrows.current[i] = el; }}>
            <mesh position={[0, 0.26, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.52, 6]} />
              <meshBasicMaterial color="#fde725" />
            </mesh>
            <mesh position={[0, 0.56, 0]}>
              <coneGeometry args={[0.045, 0.1, 8]} />
              <meshBasicMaterial color="#fde725" />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
