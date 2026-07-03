"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PLATFORM_DATA = Array.from({ length: 30 }, (_, i) => ({
  x: (((i * 7 + 3) % 30) / 30 - 0.5) * 40,
  z: (((i * 11 + 5) % 30) / 30 - 0.5) * 40,
  y: ((i * 3 + 1) % 10) / 10 * 3,
  w: 0.5 + ((i * 5 + 2) % 10) / 10 * 1.5,
}));

export default function InfiniteGrid() {
  const groupRef = useRef<THREE.Group>(null);

  const gridLines = useMemo(() => {
    const lines: number[] = [];
    const size = 50;
    const divisions = 60;
    const step = size / divisions;

    for (let i = -divisions / 2; i <= divisions / 2; i++) {
      const pos = i * step;
      lines.push(-size / 2, 0, pos, size / 2, 0, pos);
      lines.push(pos, 0, -size / 2, pos, 0, size / 2);
    }
    return new Float32Array(lines);
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.x = -Math.PI / 2 + Math.sin(t * 0.1) * 0.02;
    groupRef.current.position.y = -5;
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[gridLines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#4F7DFF" transparent opacity={0.08} blending={THREE.AdditiveBlending} />
      </lineSegments>

      {PLATFORM_DATA.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]}>
          <boxGeometry args={[p.w, 0.1, p.w]} />
          <meshBasicMaterial color="#4F7DFF" transparent opacity={0.05} />
        </mesh>
      ))}
    </group>
  );
}
