# 3D Cyberpunk Portfolio

A Next.js, React-Three-Fiber, and GSAP-powered cinematic scroll-driven portfolio.

## Getting Started

First, install dependencies if you haven't:
```bash
npm install
```

Then, run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Architecture

- **Next.js App Router**: Handles routing and provides an SEO-friendly layout shell. The 3D scene is lazily loaded via `next/dynamic` to ensure smooth hydration and prevent SSR window/canvas issues.
- **Three.js & React-Three-Fiber**: Powers the cinematic elements.
- **GSAP ScrollTrigger**: Orchestrates camera motion tied directly to scroll progression without complex custom event listeners.
- **Post-processing**: Utilizes heavy bloom for neon effects, keeping `high-performance` enabled.

## Adding Custom GLB Models

Currently, the `City`, `Car`, and `Gadget` use lightweight procedural/primitive meshes so the scene compiles out of the box.

When you receive the actual `.glb` files from your 3D artist:
1. Place the files in `public/models/` (e.g., `cityBlock_LOD0.glb`).
2. Inside the respective components (`src/components/City.js`, etc.), uncomment the `useGLTF` loader.
3. Pass the geometry and materials into the scene. Make sure to initialize the Draco and KTX2 loaders if compressed:
   ```jsx
   import { useGLTF } from '@react-three/drei';
   
   // In your component:
   const { nodes, materials } = useGLTF('/models/cityBlock_LOD0.glb', true, true, loader => {
       loader.setKTX2Loader(ktx2Loader);
       loader.setDRACOLoader(dracoLoader);
   });
   ```

## Deployment

Deploying to Vercel is highly recommended:
```bash
npx vercel
```
