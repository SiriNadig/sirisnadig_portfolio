import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface QuantumParticlesProps {
  darkMode: boolean;
}

const QuantumParticles: React.FC<QuantumParticlesProps> = ({ darkMode }) => {
  const ref = useRef<THREE.Points>(null);
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(2000 * 3);
    for (let i = 0; i < 2000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.05;
      ref.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <Points ref={ref} positions={particlesPosition} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={darkMode ? '#60a5fa' : '#8b5cf6'}
        size={0.05}
        sizeAttenuation={true}
        opacity={0.6}
      />
    </Points>
  );
};

interface QuantumBackgroundProps {
  darkMode: boolean;
}

const QuantumBackground: React.FC<QuantumBackgroundProps> = ({ darkMode }) => {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <QuantumParticles darkMode={darkMode} />
      </Canvas>
    </div>
  );
};

export default QuantumBackground;