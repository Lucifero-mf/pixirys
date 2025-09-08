"use client";
import { Canvas } from '@react-three/fiber';
import { Stars, OrbitControls } from '@react-three/drei';
import { ReactNode } from 'react';

export default function ThreeBackground({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <Canvas className="absolute inset-0">
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} />
        <Stars radius={100} depth={50} count={2000} factor={4} fade />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.2} />
      </Canvas>
      <div className="relative z-10 flex justify-center items-start min-h-screen px-4 pt-24">
        {children}
      </div>
    </div>
  );
}