"use client";

import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function createRandomValues(count: number) {
  const pos = new Float32Array(count * 3);
  const vel = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    pos[i3] = (Math.random() - 0.5) * 30;
    pos[i3 + 1] = (Math.random() - 0.5) * 30;
    pos[i3 + 2] = (Math.random() - 0.5) * 30;
    vel[i3] = (Math.random() - 0.5) * 0.002;
    vel[i3 + 1] = (Math.random() - 0.5) * 0.002;
    vel[i3 + 2] = (Math.random() - 0.5) * 0.002;
  }
  return { pos, vel };
}

export default function ParticleBackground() {
  const meshRef = useRef<THREE.Points>(null);
  const velocitiesRef = useRef<Float32Array>(new Float32Array(0));
  const initialized = useRef(false);

  useEffect(() => {
    const { pos, vel } = createRandomValues(2000);
    velocitiesRef.current = vel;
    if (meshRef.current) {
      const geo = meshRef.current.geometry;
      const posAttr = geo.attributes.position as THREE.BufferAttribute;
      (posAttr.array as Float32Array).set(pos);
      posAttr.needsUpdate = true;
    }
    initialized.current = true;
  }, []);

  useFrame(() => {
    if (!meshRef.current || !initialized.current) return;
    const geo = meshRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const vel = velocitiesRef.current;

    for (let i = 0; i < 2000; i++) {
      const i3 = i * 3;
      arr[i3] += vel[i3];
      arr[i3 + 1] += vel[i3 + 1];
      arr[i3 + 2] += vel[i3 + 2];

      if (Math.abs(arr[i3]) > 15) vel[i3] *= -1;
      if (Math.abs(arr[i3 + 1]) > 15) vel[i3 + 1] *= -1;
      if (Math.abs(arr[i3 + 2]) > 15) vel[i3 + 2] *= -1;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[new Float32Array(6000), 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#4F7DFF"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
