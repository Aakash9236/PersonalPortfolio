import { Component, ReactNode, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function TelemetryLattice() {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const count = 260;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return positions;
  }, []);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.25 + t * 0.06, 0.04);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -pointer.y * 0.16, 0.04);
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.025;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={1.8} color="#22d3ee" />
      <pointLight position={[-4, -2, 3]} intensity={1.5} color="#818cf8" />

      <group ref={groupRef} position={[2.6, 0.2, -1.2]}>
        <mesh>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshStandardMaterial color="#6366f1" wireframe transparent opacity={0.22} />
        </mesh>
        <mesh rotation={[0.5, 0.8, 0]}>
          <torusGeometry args={[2.25, 0.015, 16, 100]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.35} />
        </mesh>
      </group>

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={particles.length / 3} array={particles} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.032} color="#a5b4fc" transparent opacity={0.55} sizeAttenuation />
      </points>
    </>
  );
}

class WebGLErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function HeroScene3D() {
  return (
    <WebGLErrorBoundary>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0 opacity-75">
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 50 }} gl={{ alpha: true, antialias: true }}>
          <TelemetryLattice />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
