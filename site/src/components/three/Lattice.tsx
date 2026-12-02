"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * A point lattice with a highlighted short vector.
 *
 * The hard problem under ML-KEM and ML-DSA — the standards PRAMANA recommends migrating
 * to — is finding short vectors in a lattice like this. It is the destination, where the
 * surface code and the elliptic curve are the threat.
 */
export function CryptoLattice({ n = 5 }: { n?: number }) {
  const group = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const { positions, basis } = useMemo(() => {
    // A deliberately skewed basis: a "bad" basis is what makes the problem hard.
    const b1 = new THREE.Vector3(1.0, 0.18, 0.1);
    const b2 = new THREE.Vector3(0.34, 0.92, -0.12);
    const b3 = new THREE.Vector3(0.12, 0.26, 0.96);
    const positions: THREE.Vector3[] = [];
    const h = Math.floor(n / 2);
    for (let i = -h; i <= h; i++) {
      for (let j = -h; j <= h; j++) {
        for (let k = -h; k <= h; k++) {
          positions.push(
            new THREE.Vector3()
              .addScaledVector(b1, i)
              .addScaledVector(b2, j)
              .addScaledVector(b3, k),
          );
        }
      }
    }
    return { positions, basis: [b1, b2, b3] };
  }, [n]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = t * 0.13;
      group.current.rotation.x = -0.2 + Math.sin(t * 0.19) * 0.1;
    }
    if (pointsRef.current) {
      for (let i = 0; i < positions.length; i++) {
        const p = positions[i];
        const d = p.length();
        dummy.position.copy(p);
        const twinkle = 0.75 + 0.25 * Math.sin(t * 1.1 + d * 2.0);
        dummy.scale.setScalar(0.055 * twinkle * Math.max(0.35, 1 - d * 0.16));
        dummy.updateMatrix();
        pointsRef.current.setMatrixAt(i, dummy.matrix);
      }
      pointsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={group} scale={0.92}>
      <instancedMesh ref={pointsRef} args={[undefined, undefined, positions.length]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshStandardMaterial
          color="#8fa6d8"
          emissive="#3b528b"
          emissiveIntensity={0.65}
          roughness={0.4}
        />
      </instancedMesh>
      {basis.map((v, i) => {
        const dir = v.clone().normalize();
        const len = v.length();
        const quat = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          dir,
        );
        const colours = ["#fde725", "#5ec962", "#21918c"];
        return (
          <group key={i} quaternion={quat}>
            <mesh position={[0, len / 2, 0]}>
              <cylinderGeometry args={[0.016, 0.016, len, 8]} />
              <meshBasicMaterial color={colours[i]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
