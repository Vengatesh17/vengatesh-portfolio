import { memo, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PointMaterial, Points } from '@react-three/drei';
import * as THREE from 'three';

function createParticlePositions(count, spreadX, spreadY, spreadZ) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    // Deterministic pseudo-random distribution for clean initial layout
    const seed = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    const rand1 = seed - Math.floor(seed);
    const rand2 = Math.sin(i * 45.164 + 11.17) * 43758.5453;
    const r2 = rand2 - Math.floor(rand2);
    const rand3 = Math.sin(i * 93.989 + 37.71) * 43758.5453;
    const r3 = rand3 - Math.floor(rand3);

    positions[i * 3] = (rand1 - 0.5) * spreadX;
    positions[i * 3 + 1] = (r2 - 0.5) * spreadY;
    positions[i * 3 + 2] = (r3 - 0.5) * spreadZ;
  }
  return positions;
}

function AmbientParticles({ count = 28 }) {
  const pointsRef = useRef(null);
  const positions = useMemo(
    () => createParticlePositions(count, 16, 10, 6),
    [count]
  );

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.025;
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      state.pointer.x * 0.35,
      0.03
    );
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      state.pointer.y * 0.25,
      0.03
    );
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#8B5CF6"
        size={0.075}
        sizeAttenuation
        depthWrite={false}
        opacity={0.45}
      />
    </Points>
  );
}

function AmbientSpheres() {
  return (
    <group>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
        <mesh position={[-4.8, 2.2, -2.5]}>
          <sphereGeometry args={[0.9, 20, 20]} />
          <meshStandardMaterial
            color="#38BDF8"
            transparent
            opacity={0.16}
            roughness={0.35}
          />
        </mesh>
      </Float>

      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.7}>
        <mesh position={[5.2, -1.8, -3]}>
          <sphereGeometry args={[1.15, 20, 20]} />
          <meshStandardMaterial
            color="#8B5CF6"
            transparent
            opacity={0.14}
            roughness={0.35}
          />
        </mesh>
      </Float>

      <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh position={[1.5, 3.1, -3.5]}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial
            color="#4F46E5"
            transparent
            opacity={0.14}
            wireframe
          />
        </mesh>
      </Float>
    </group>
  );
}

const AmbientBackground3D = memo(function AmbientBackground3D({
  isActive = true,
}) {
  return (
    <Canvas
      dpr={[1, 1.25]}
      frameloop={isActive ? 'always' : 'demand'}
      camera={{ position: [0, 0, 7], fov: 45 }}
      gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          'webglcontextlost',
          (event) => event.preventDefault(),
          { passive: false }
        );
      }}
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 5, 4]} intensity={0.6} color="#4F46E5" />
      <directionalLight position={[-4, -3, 3]} intensity={0.5} color="#38BDF8" />
      <AmbientParticles count={28} />
      <AmbientSpheres />
    </Canvas>
  );
});

export default AmbientBackground3D;
