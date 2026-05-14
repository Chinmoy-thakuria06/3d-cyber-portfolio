"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Trail, Float } from "@react-three/drei";

export function Car() {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 3) * 0.05 + 0.3;
    }
  });

  return (
    <group position={[0, 0, 5]} ref={groupRef}>
      {/* Lower Body */}
      <mesh castShadow receiveShadow position={[0, 0.2, 0]}>
        <boxGeometry args={[1.8, 0.4, 4.2]} />
        <meshStandardMaterial color="#020202" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Upper Body (Cabin) */}
      <mesh position={[0, 0.6, -0.3]} castShadow>
        <boxGeometry args={[1.5, 0.5, 2.5]} />
        <meshPhysicalMaterial 
          color="#001133" 
          transmission={1} 
          opacity={1} 
          metalness={0.8} 
          roughness={0} 
          ior={1.5} 
          thickness={0.5} 
        />
      </mesh>

      {/* Neon Edge Strips */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[1.85, 0.05, 4.25]} />
        <meshBasicMaterial color="#00f3ff" />
      </mesh>

      {/* Futuristic Hover Wheels */}
      {[[-0.9, 0.2, 1.5], [0.9, 0.2, 1.5], [-0.9, 0.2, -1.5], [0.9, 0.2, -1.5]].map((pos, i) => (
        <mesh key={i} position={pos} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 32]} />
          <meshStandardMaterial color="#ff00ff" emissive="#ff00ff" emissiveIntensity={2} toneMapped={false} />
        </mesh>
      ))}

      {/* Headlights */}
      <mesh position={[0, 0.3, -2.11]}>
        <planeGeometry args={[1.5, 0.1]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Tail Lights */}
      <mesh position={[0, 0.3, 2.11]}>
        <planeGeometry args={[1.5, 0.1]} />
        <meshBasicMaterial color="#ff0000" />
      </mesh>

      {/* Motion Trails */}
      <Trail
        width={1}
        length={8}
        color={new THREE.Color("#00f3ff")}
        attenuation={(t) => t * t}
      >
        <mesh position={[-0.7, 0, 2]}>
          <sphereGeometry args={[0.05]} />
          <meshBasicMaterial color="#00f3ff" />
        </mesh>
      </Trail>
      <Trail
        width={1}
        length={8}
        color={new THREE.Color("#ff00ff")}
        attenuation={(t) => t * t}
      >
        <mesh position={[0.7, 0, 2]}>
          <sphereGeometry args={[0.05]} />
          <meshBasicMaterial color="#ff00ff" />
        </mesh>
      </Trail>
    </group>
  );
}
