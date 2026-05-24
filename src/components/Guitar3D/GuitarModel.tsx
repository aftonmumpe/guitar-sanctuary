import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { useThemeStore } from '@/stores/themeStore';

function AcousticGuitar() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ mouse, viewport }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
      groupRef.current.rotation.x = (mouse.y * viewport.height) / 2000;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Guitar body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2, 4, 0.3]} />
        <meshStandardMaterial color="#D4A574" roughness={0.5} metalness={0.2} />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <boxGeometry args={[0.4, 2.5, 0.1]} />
        <meshStandardMaterial color="#8B7355" roughness={0.6} />
      </mesh>

      {/* Headstock */}
      <mesh position={[0, 3.2, 0]} castShadow>
        <boxGeometry args={[0.5, 0.8, 0.1]} />
        <meshStandardMaterial color="#8B7355" roughness={0.6} />
      </mesh>

      {/* Strings */}
      {[...Array(6)].map((_, i) => {
        const offset = (i - 2.5) * 0.3;
        return (
          <line key={i} position={[offset, 0, 0.2]}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([0, -2.5, 0, 0, 2.5, 0])}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#E8E8E8" linewidth={2} />
          </line>
        );
      })}

      {/* Sound hole */}
      <mesh position={[0, 0.5, 0.15]}>
        <circleGeometry args={[0.6, 32]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
    </group>
  );
}

export default function GuitarModel() {
  const { isDarkMode } = useThemeStore();

  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 5], fov: 50 }}
      style={{ background: 'transparent' }}
    >
      <PerspectiveCamera makeDefault position={[0, 0, 5]} />
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[5, 10, 7]}
        intensity={0.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[-5, 5, 5]} intensity={0.4} color="#D4AF37" />
      
      <AcousticGuitar />
      
      <OrbitControls
        autoRotate
        autoRotateSpeed={3}
        enableZoom={false}
        enablePan={false}
      />
    </Canvas>
  );
}
