import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Environment, Float, ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const SuitPart = ({ color, position, rotation, scale, progress }: any) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetPos = position;
  const startPos = [position[0] * 5, position[1] * 5 + 10, position[2] * 5];
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.position.x = THREE.MathUtils.lerp(startPos[0], targetPos[0], progress);
      meshRef.current.position.y = THREE.MathUtils.lerp(startPos[1], targetPos[1], progress);
      meshRef.current.position.z = THREE.MathUtils.lerp(startPos[2], targetPos[2], progress);
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={meshRef} position={startPos as any} rotation={rotation} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} emissive={color} emissiveIntensity={0.2} />
    </mesh>
  );
};

const IronManFallback = ({ progress }: { progress: number }) => (
  <group>
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[1.5, 0.05, 16, 100]} />
        <meshStandardMaterial color="#4FC3F7" emissive="#4FC3F7" emissiveIntensity={2} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#4FC3F7" emissive="#4FC3F7" emissiveIntensity={5} />
      </mesh>
    </Float>
    <SuitPart color="#8B0000" position={[-2, 2, 0]} rotation={[0.5, 0.5, 0]} scale={[1.2, 0.8, 0.1]} progress={progress} />
    <SuitPart color="#8B0000" position={[2, 2, 0]} rotation={[0.5, -0.5, 0]} scale={[1.2, 0.8, 0.1]} progress={progress} />
    <SuitPart color="#D4AF37" position={[0, 2.5, -1]} rotation={[0, 0, 0]} scale={[1, 1.5, 0.1]} progress={progress} />
    <SuitPart color="#8B0000" position={[-1.5, -2, 0]} rotation={[-0.5, 0.2, 0]} scale={[0.8, 2, 0.2]} progress={progress} />
    <SuitPart color="#8B0000" position={[1.5, -2, 0]} rotation={[-0.5, -0.2, 0]} scale={[0.8, 2, 0.2]} progress={progress} />
    <ContactShadows opacity={0.4} scale={20} blur={2.4} far={4.5} />
  </group>
);

const IronManCanvas = ({ progress }: { progress: number }) => (
  <div className="relative h-full w-full bg-iron-black">
    <div className="absolute inset-0 z-0">
      <Canvas shadows gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={45} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
        <pointLight position={[-10, -10, -10]} color="#4FC3F7" intensity={1} />
        <IronManFallback progress={progress} />
        <Environment preset="city" />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 z-0 overflow-hidden">
      <img src="/hero-fallback.png" alt="Iron Man" className="h-full w-full object-cover opacity-30 mix-blend-screen" />
    </motion.div>
    <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-iron-black via-transparent to-transparent" />
    <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-iron-black/50 via-transparent to-transparent" />
  </div>
);

export default IronManCanvas;
