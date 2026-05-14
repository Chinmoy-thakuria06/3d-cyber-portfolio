"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";

export function Gadget() {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.rotation.x += 0.005;
    }
  });

  return (
    <group position={[5, 1.5, 0]}>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        {/* Core Element */}
        <mesh ref={meshRef}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial 
            color="#ff00ff" 
            emissive="#ff00ff" 
            emissiveIntensity={1.5} 
            wireframe 
            toneMapped={false}
          />
        </mesh>

        {/* Inner Core */}
        <mesh>
          <icosahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial color="#ffffff" emissive="#00f3ff" emissiveIntensity={2} toneMapped={false} />
        </mesh>
        
        {/* Surrounding Field */}
        <mesh>
          <sphereGeometry args={[0.7, 32, 32]} />
          <MeshDistortMaterial 
            color="#00f3ff" 
            envMapIntensity={1} 
            clearcoat={1} 
            clearcoatRoughness={0} 
            metalness={0.9} 
            roughness={0.1}
            distort={0.4} 
            speed={2} 
            transparent 
            opacity={0.3} 
          />
        </mesh>
      </Float>
    </group>
  );
}
