"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function VolumetricFog() {
  const meshRef = useRef<THREE.Mesh>(null);

  const fogMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color("#4F7DFF") },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor;
        varying vec2 vUv;

        float noise(vec2 st) {
          return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
        }

        void main() {
          vec2 uv = vUv;
          float n = noise(uv * 5.0 + uTime * 0.1);
          float alpha = (1.0 - length(uv - 0.5) * 2.0) * 0.03 * n;
          gl_FragColor = vec4(uColor, max(alpha, 0.0));
        }
      `,
    });
  }, []);

  const materialRef = useRef(fogMaterial);

  useFrame((state) => {
    materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh ref={meshRef} position={[0, -2, -5]} material={fogMaterial}>
      <planeGeometry args={[30, 15]} />
    </mesh>
  );
}
