import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import styles from './Scene3D.module.css';

function ParticleField() {
  const pointsRef = useRef();
  const count = 400;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }
    return pos;
  }, []);

  const colors = useMemo(() => {
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#1cf2b4'),
      new THREE.Color('#4da6ff'),
      new THREE.Color('#ffffff'),
    ];
    for (let i = 0; i < count; i++) {
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return col;
  }, []);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.015;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function WireframeShape({ geometry, position, rotationSpeed, scale }) {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += rotationSpeed[0] * delta;
      meshRef.current.rotation.y += rotationSpeed[1] * delta;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      {geometry}
      <meshBasicMaterial
        color="#1cf2b4"
        wireframe
        transparent
        opacity={0.06}
      />
    </mesh>
  );
}

export default function Scene3D() {
  return (
    <div className={styles.sceneContainer}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.2]}
        gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        style={{ background: 'transparent' }}
        frameloop="always"
      >
        <ambientLight intensity={0.03} />

        <WireframeShape
          geometry={<icosahedronGeometry args={[2, 0]} />}
          position={[-5, 3, -6]}
          rotationSpeed={[0.08, 0.1]}
          scale={1}
        />
        <WireframeShape
          geometry={<octahedronGeometry args={[1.5, 0]} />}
          position={[6, -3, -8]}
          rotationSpeed={[0.06, 0.09]}
          scale={1}
        />
        <WireframeShape
          geometry={<tetrahedronGeometry args={[1.2, 0]} />}
          position={[-3, -4, -7]}
          rotationSpeed={[0.1, 0.06]}
          scale={0.8}
        />

        <ParticleField />
      </Canvas>
    </div>
  );
}
