"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * A surface-code spacetime lattice.
 *
 * Not decoration chosen for looking technical: it is the object PRAMANA actually costs.
 * Data qubits sit on a planar grid, stabiliser plaquettes between them, and the sheet
 * repeats through time as rounds of syndrome extraction. The depth axis is that rounds
 * dimension, so the volume on screen is spacetime volume — qubit-rounds — which is the
 * architecture-neutral currency the estimator reports.
 *
 * The travelling brightness is syndrome detection propagating through the lattice.
 */

const GRID = 9;
const LAYERS = 7;
const SPACING = 0.42;
const LAYER_GAP = 0.6;

export function SurfaceCode({ scale = 1 }: { scale?: number }) {
  const group = useRef<THREE.Group>(null);
  const dataRef = useRef<THREE.InstancedMesh>(null);
  const plaqRef = useRef<THREE.InstancedMesh>(null);

  const { dataPositions, plaquettes } = useMemo(() => {
    const dataPositions: THREE.Vector3[] = [];
    const plaquettes: { pos: THREE.Vector3; kind: number }[] = [];
    const half = ((GRID - 1) * SPACING) / 2;
    const depthHalf = ((LAYERS - 1) * LAYER_GAP) / 2;

    for (let l = 0; l < LAYERS; l++) {
      const z = l * LAYER_GAP - depthHalf;
      for (let i = 0; i < GRID; i++) {
        for (let j = 0; j < GRID; j++) {
          dataPositions.push(new THREE.Vector3(i * SPACING - half, j * SPACING - half, z));
        }
      }
      for (let i = 0; i < GRID - 1; i++) {
        for (let j = 0; j < GRID - 1; j++) {
          plaquettes.push({
            pos: new THREE.Vector3((i + 0.5) * SPACING - half, (j + 0.5) * SPACING - half, z),
            kind: (i + j) % 2,
          });
        }
      }
    }
    return { dataPositions, plaquettes };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colour = useMemo(() => new THREE.Color(), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.x = -0.52 + Math.sin(t * 0.14) * 0.05;
      group.current.rotation.y = t * 0.1;
    }

    if (dataRef.current) {
      for (let i = 0; i < dataPositions.length; i++) {
        const p = dataPositions[i];
        const pulse = 0.6 + 0.4 * Math.sin(t * 1.4 + p.x * 2.2 + p.y * 1.7 + p.z);
        dummy.position.copy(p);
        dummy.scale.setScalar(0.035 * pulse + 0.012);
        dummy.updateMatrix();
        dataRef.current.setMatrixAt(i, dummy.matrix);
      }
      dataRef.current.instanceMatrix.needsUpdate = true;
    }

    if (plaqRef.current) {
      for (let i = 0; i < plaquettes.length; i++) {
        const { pos, kind } = plaquettes[i];
        dummy.position.copy(pos);
        dummy.scale.setScalar(SPACING * 0.88);
        dummy.updateMatrix();
        plaqRef.current.setMatrixAt(i, dummy.matrix);

        const wave = Math.sin(t * 0.9 - pos.z * 1.6 + pos.x * 0.8 + pos.y * 0.5);
        const hot = Math.max(0, wave - 0.86) / 0.14;
        if (kind === 0) {
          colour.setRGB(0.13 + hot * 0.7, 0.57 + hot * 0.35, 0.55 + hot * 0.1);
        } else {
          colour.setRGB(0.23 + hot * 0.75, 0.32 + hot * 0.55, 0.55);
        }
        plaqRef.current.setColorAt(i, colour);
      }
      plaqRef.current.instanceMatrix.needsUpdate = true;
      if (plaqRef.current.instanceColor) plaqRef.current.instanceColor.needsUpdate = true;
    }
  });

  return (
    <group ref={group} scale={scale}>
      <instancedMesh ref={dataRef} args={[undefined, undefined, dataPositions.length]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshStandardMaterial
          color="#cfe8e4"
          emissive="#21918c"
          emissiveIntensity={0.5}
          roughness={0.35}
          metalness={0.1}
        />
      </instancedMesh>
      <instancedMesh ref={plaqRef} args={[undefined, undefined, plaquettes.length]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          transparent
          opacity={0.17}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </instancedMesh>
    </group>
  );
}
