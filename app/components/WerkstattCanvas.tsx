'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import type { Mesh } from 'three';

function WoodenPlank() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.25;
      meshRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group>
      {/* Main plank — eichenholz brown */}
      <mesh ref={meshRef} castShadow receiveShadow>
        <boxGeometry args={[2.4, 0.35, 1.2]} />
        <meshStandardMaterial
          color="#8B5A2B"
          roughness={0.7}
          metalness={0.05}
        />
      </mesh>

      {/* Subtle ground plane */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#3a2f25" roughness={1} />
      </mesh>
    </group>
  );
}

export default function WerkstattCanvas() {
  return (
    <Canvas
      shadows
      camera={{ position: [3.2, 1.8, 3.4], fov: 38 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={['#1c1917']} />

      <ambientLight intensity={0.35} />
      <directionalLight
        position={[4, 6, 3]}
        intensity={1.4}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-3, 2, -2]} intensity={0.6} color="#fbbf24" />

      <Suspense fallback={null}>
        <WoodenPlank />
        <Environment preset="warehouse" />
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.8}
      />
    </Canvas>
  );
}
