"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

// Dynamically import the 3D scene with no SSR
const Scene = dynamic(() => import("@/components/Scene"), {
  ssr: false,
  loading: () => null,
});

const LoadingScreen = ({ progress }) => {
  return (
    <div className="loader-container" style={{ opacity: progress === 100 ? 0 : 1, pointerEvents: progress === 100 ? 'none' : 'auto' }}>
      <div className="loader-text">INITIALIZING SYSTEMS {Math.round(progress)}%</div>
      <div className="loader-bar-bg">
        <div className="loader-bar-fill" style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  );
};

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    // Check WebGL support
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) setWebglSupported(false);
    } catch (e) {
      setWebglSupported(false);
    }
  }, []);

  const scrollToSection = (id) => {
    gsap.to(window, {
      duration: 1.5,
      scrollTo: { y: `#${id}`, autoKill: false },
      ease: "power3.inOut"
    });
  };

  return (
    <main>
      <LoadingScreen progress={progress} />

      <nav>
        <div className="logo">NEXUS</div>
        <div className="links">
          <button onClick={() => scrollToSection('intro')}>Intro</button>
          <button onClick={() => scrollToSection('city')}>City Tour</button>
          <button onClick={() => scrollToSection('car')}>Autonomous</button>
          <button onClick={() => scrollToSection('gadget')}>Gadget</button>
        </div>
      </nav>

      {/* 3D Canvas Layer */}
      {webglSupported ? (
        <div className="canvas-container">
          <Scene onProgress={setProgress} />
        </div>
      ) : (
        <div className="fallback-warning">
          <p>WebGL not supported on this device. Displaying 2D fallback.</p>
        </div>
      )}

      {/* UI Overlay Layer with Scroll Sections */}
      <div className="ui-layer">
        <section id="intro" className="section">
          <div className="section-content">
            <h1>Welcome to <span className="text-glow-cyan">Nexus</span></h1>
            <p>Experience the next generation of autonomous mobility in a cyberpunk world.</p>
          </div>
        </section>

        <section id="city" className="section section-tour">
          <div className="section-content section-right">
            <h1>Neon <span className="text-glow-magenta">Streets</span></h1>
            <p>Navigate through procedural city blocks designed for optimal WebGL performance.</p>
          </div>
        </section>

        <section id="car" className="section">
          <div className="section-content">
            <h1>Project <span className="text-glow-cyan">Aero</span></h1>
            <p>Fully autonomous. Zero emissions. Unparalleled cinematic design.</p>
          </div>
        </section>

        <section id="gadget" className="section">
          <div className="section-content section-center">
            <h1>The <span className="text-glow-magenta">Core</span> Device</h1>
            <p>Your portal to the mobile media channel.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
