"use client";

import { useMemo, useRef, useLayoutEffect } from "react";
import * as THREE from "three";

export function City() {
  const meshRef = useRef();
  const buildingCount = 200;
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const [positions, scales, colors] = useMemo(() => {
    const pos = [];
    const sca = [];
    const cols = [];
    const colorChoices = [new THREE.Color("#0a0a1a"), new THREE.Color("#050510"), new THREE.Color("#111122")];

    for (let i = 0; i < buildingCount; i++) {
      const x = (Math.random() - 0.5) * 150;
      const z = (Math.random() - 0.5) * 150;
      
      // Leave a gap for the road
      if (Math.abs(x) < 8) {
        i--; 
        continue;
      }
      
      const yHeight = Math.random() * 30 + 5;
      pos.push(new THREE.Vector3(x, yHeight / 2, z));
      sca.push(new THREE.Vector3(Math.random() * 4 + 2, yHeight, Math.random() * 4 + 2));
      
      // Give 10% of buildings a glowing neon accent
      if (Math.random() > 0.9) {
        cols.push(Math.random() > 0.5 ? new THREE.Color("#00f3ff") : new THREE.Color("#ff00ff"));
      } else {
        cols.push(colorChoices[Math.floor(Math.random() * colorChoices.length)]);
      }
    }
    return [pos, sca, cols];
  }, [buildingCount]);

  useLayoutEffect(() => {
    if (meshRef.current) {
      for (let i = 0; i < buildingCount; i++) {
        dummy.position.copy(positions[i]);
        dummy.scale.copy(scales[i]);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
        meshRef.current.setColorAt(i, colors[i]);
      }
      meshRef.current.instanceMatrix.needsUpdate = true;
      if (meshRef.current.instanceColor) {
        meshRef.current.instanceColor.needsUpdate = true;
      }
    }
  }, [positions, scales, colors, dummy, buildingCount]);

  return (
    <group>
      {/* City Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <planeGeometry args={[300, 300]} />
        <meshStandardMaterial color="#020205" roughness={0.1} metalness={0.9} />
      </mesh>

      {/* Grid Lines (Neon Streets) */}
      <gridHelper args={[300, 150, "#ff00ff", "#00f3ff"]} position={[0, 0, 0]} />

      {/* Instanced Buildings */}
      <instancedMesh ref={meshRef} args={[null, null, buildingCount]} castShadow receiveShadow>
        <boxGeometry />
        <meshStandardMaterial roughness={0.3} metalness={0.8} />
      </instancedMesh>
    </group>
  );
}
