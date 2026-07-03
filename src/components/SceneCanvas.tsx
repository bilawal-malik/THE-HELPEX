"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import dynamic from "next/dynamic";

const DigitalSphere = dynamic(() => import("@/components/three/DigitalSphere"), { ssr: false });
const InfiniteGrid3D = dynamic(() => import("@/components/three/InfiniteGrid"), { ssr: false });
const ArchitectureScene = dynamic(() => import("@/components/three/ArchitectureScene"), { ssr: false });

import ParticleBackground from "@/components/three/ParticleBackground";
import VolumetricFog from "@/components/three/VolumetricFog";

interface SceneCanvasProps {
  scrollProgress: number;
  mousePosition: { x: number; y: number };
}

export default function SceneCanvas({ scrollProgress, mousePosition }: SceneCanvasProps) {
  return (
    <div className="fixed inset-0 z-0" style={{ pointerEvents: "none" }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          failIfMajorPerformanceCaveat: false,
        }}
        style={{ background: "#06070A" }}
        onCreated={({ gl }) => {
          gl.setClearColor("#06070A", 1);
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.1} />
          <pointLight position={[10, 10, 10]} intensity={0.3} color="#4F7DFF" />
          <pointLight position={[-10, -10, -5]} intensity={0.1} color="#7DA7FF" />

          <ParticleBackground />
          <VolumetricFog />

          {scrollProgress < 0.35 && (
            <DigitalSphere scrollProgress={scrollProgress} mousePosition={mousePosition} />
          )}

          {scrollProgress >= 0.15 && scrollProgress < 0.55 && (
            <InfiniteGrid3D />
          )}

          {scrollProgress >= 0.35 && scrollProgress < 0.7 && (
            <ArchitectureScene scrollProgress={scrollProgress} />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
