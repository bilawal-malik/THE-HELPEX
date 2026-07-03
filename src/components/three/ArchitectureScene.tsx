"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ArchitectureSceneProps {
  scrollProgress: number;
}

export default function ArchitectureScene({ scrollProgress }: ArchitectureSceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  const { boxPositions, connectionLines } = useMemo(() => {
    const boxes = [
      { pos: [0, 2, 0], size: [2, 0.6, 1] },
      { pos: [-3, 0, -1], size: [1.5, 0.6, 1] },
      { pos: [3, 0, -1], size: [1.5, 0.6, 1] },
      { pos: [-1.5, -2, -2], size: [1.8, 0.6, 1] },
      { pos: [1.5, -2, -2], size: [1.8, 0.6, 1] },
      { pos: [0, -4, -3], size: [2.5, 0.6, 1] },
    ];

    const conns: number[] = [];
    const pairs: [number, number][] = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]];
    for (const [a, b] of pairs) {
      conns.push(...boxes[a].pos, ...boxes[b].pos);
    }

    return { boxPositions: boxes, connectionLines: new Float32Array(conns) };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.1;
  });

  const buildProgress = Math.min(scrollProgress * 2, 1);

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[connectionLines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#4F7DFF" transparent opacity={0.3 * buildProgress} blending={THREE.AdditiveBlending} />
      </lineSegments>

      {boxPositions.map((box, i) => {
        const boxProgress = Math.max(0, Math.min(1, buildProgress * boxPositions.length - i));
        return (
          <mesh key={i} position={box.pos as [number, number, number]} scale={[1, boxProgress, 1]}>
            <boxGeometry args={box.size as [number, number, number]} />
            <meshBasicMaterial color="#4F7DFF" transparent opacity={0.1 * boxProgress} wireframe />
          </mesh>
        );
      })}
    </group>
  );
}
