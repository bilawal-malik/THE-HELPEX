"use client";

import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function createSpherePoints(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = radius + (Math.random() - 0.5) * 0.8;
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  return positions;
}

function createConnections(nodePositions: Float32Array, nodeCount: number) {
  const lPos: number[] = [];
  for (let i = 0; i < nodeCount; i++) {
    for (let j = i + 1; j < nodeCount; j++) {
      const dx = nodePositions[i * 3] - nodePositions[j * 3];
      const dy = nodePositions[i * 3 + 1] - nodePositions[j * 3 + 1];
      const dz = nodePositions[i * 3 + 2] - nodePositions[j * 3 + 2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < 2 && lPos.length / 3 < 800) {
        lPos.push(
          nodePositions[i * 3], nodePositions[i * 3 + 1], nodePositions[i * 3 + 2],
          nodePositions[j * 3], nodePositions[j * 3 + 1], nodePositions[j * 3 + 2]
        );
      }
    }
  }
  return new Float32Array(lPos);
}

interface DigitalSphereProps {
  scrollProgress: number;
  mousePosition: { x: number; y: number };
}

export default function DigitalSphere({ scrollProgress, mousePosition }: DigitalSphereProps) {
  const groupRef = useRef<THREE.Group>(null);
  const energyRef = useRef<THREE.Points>(null);
  const energyPositionsRef = useRef<Float32Array>(new Float32Array(0));

  const { nodePositions, linePositions } = useMemo(() => {
    const nPos = createSpherePoints(400, 3);
    const lPos = createConnections(nPos, 400);
    return { nodePositions: nPos, linePositions: lPos };
  }, []);

  const energyPositions = useMemo(() => createSpherePoints(100, 3.2), []);

  useEffect(() => {
    energyPositionsRef.current = energyPositions;
  }, [energyPositions]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    groupRef.current.rotation.y = t * 0.05 + mousePosition.x * 0.1;
    groupRef.current.rotation.x = mousePosition.y * 0.05;

    const scale = scrollProgress < 0.1 ? THREE.MathUtils.lerp(0, 1, scrollProgress / 0.1) : 1;
    groupRef.current.scale.setScalar(scale);

    if (energyRef.current) {
      const pos = energyRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;
      for (let i = 0; i < arr.length; i += 3) {
        const theta = Math.atan2(arr[i + 2], arr[i]) + 0.005;
        const r = Math.sqrt(arr[i] * arr[i] + arr[i + 2] * arr[i + 2]);
        arr[i] = r * Math.cos(theta);
        arr[i + 2] = r * Math.sin(theta);
        arr[i + 1] += Math.sin(t + i) * 0.002;
      }
      pos.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#4F7DFF" transparent opacity={0.15} blending={THREE.AdditiveBlending} />
      </lineSegments>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.03} color="#7DA7FF" transparent opacity={0.8} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
      </points>

      <points ref={energyRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[energyPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.02} color="#4F7DFF" transparent opacity={0.5} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
      </points>
    </group>
  );
}
