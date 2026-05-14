"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Preload } from "@react-three/drei";
import { EffectComposer, Bloom, ToneMapping } from "@react-three/postprocessing";
import { Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { City } from "./City";
import { Car } from "./Car";
import { Gadget } from "./Gadget";
import { Particles } from "./Particles";

gsap.registerPlugin(ScrollTrigger);

function CameraRig() {
  const cameraProxy = useRef({
    x: 0, y: 15, z: 120,
    rx: 0, ry: 0, rz: 0
  });

  useLayoutEffect(() => {
    // Determine scroll timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1, // smooth scrubbing
      }
    });

    // Intro -> City Tour Start (Section 2)
    tl.to(cameraProxy.current, {
      x: 0, y: 10, z: 80,
      rx: -0.1, ry: 0,
      ease: "power1.inOut"
    }, 0);

    // Deep City Tour Flythrough (Navigating the street)
    tl.to(cameraProxy.current, {
      keyframes: [
        { x: -5, y: 5, z: 50, ry: Math.PI / 16 },
        { x: 5, y: 3, z: 30, ry: -Math.PI / 16 },
        { x: 0, y: 2, z: 15, ry: 0 }
      ],
      ease: "power1.inOut"
    }, 0.2); // Start early and stretch out for the long section

    // City -> Car (Section 3)
    tl.to(cameraProxy.current, {
      x: 0, y: 2, z: 8,
      rx: -0.1, ry: 0,
      ease: "power1.inOut"
    }, 0.7);

    // Car -> Gadget (Section 4)
    tl.to(cameraProxy.current, {
      x: 5, y: 1.5, z: 3,
      ry: Math.PI / 6,
      ease: "power1.inOut"
    }, 0.85);

    return () => {
      tl.kill();
    };
  }, []);

  useFrame((state) => {
    // Apply proxy values to the real camera smoothly
    state.camera.position.set(cameraProxy.current.x, cameraProxy.current.y, cameraProxy.current.z);
    state.camera.rotation.set(cameraProxy.current.rx, cameraProxy.current.ry, cameraProxy.current.rz);
  });

  return null;
}

export default function Scene({ onProgress }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 768px)");
    setIsMobile(mql.matches);
    const handler = (e) => setIsMobile(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  // Simulate loading progress
  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += 10;
      onProgress(p);
      if (p >= 100) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, [onProgress]);

  return (
    <Canvas
      gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
      dpr={[1, 2]}
      role="img"
      aria-label="3D interactive city scene"
    >
      <color attach="background" args={["#050510"]} />
      
      <Suspense fallback={null}>
        <Environment preset="night" blur={0.8}>
          <Lightformer intensity={2} color="cyan" position={[0, 5, -9]} scale={[10, 10, 1]} />
          <Lightformer intensity={2} color="magenta" position={[-10, 5, 0]} scale={[10, 10, 1]} />
        </Environment>

        <CameraRig />

        <group position={[0, -1, 0]}>
          <City />
          <Car />
          <Gadget />
          <Particles count={300} />
        </group>

        {!isMobile && (
          <EffectComposer disableNormalPass multisampling={0}>
            <Bloom 
              luminanceThreshold={1} 
              mipmapBlur 
              intensity={1.5} 
              levels={8} 
            />
            <ToneMapping />
          </EffectComposer>
        )}
        
        <Preload all />
      </Suspense>
    </Canvas>
  );
}
