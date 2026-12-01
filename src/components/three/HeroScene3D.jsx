import { memo, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PointMaterial, Points, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

function createHeroParticles(count) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2;
    const radius = 2.1 + ((i * 7) % 10) * 0.14;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = (((i * 13) % 11) - 5) * 0.42;
    positions[i * 3 + 2] = Math.sin(angle) * radius * 0.65 - 0.8;
  }
  return positions;
}

function CameraRig() {
  useFrame((state) => {
    const targetX = state.pointer.x * 0.45;
    const targetY = state.pointer.y * 0.35;
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX,
      0.045
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      0.045
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

function AnimatedLights() {
  const lightRef = useRef(null);

  useFrame(({ clock }) => {
    if (!lightRef.current) return;
    const t = clock.getElapsedTime();
    lightRef.current.position.x = Math.cos(t * 0.6) * 4;
    lightRef.current.position.y = Math.sin(t * 0.4) * 3;
  });

  return (
    <>
      <ambientLight intensity={0.95} color="#FFFFFF" />
      <directionalLight position={[4, 5, 5]} intensity={1.1} color="#4F46E5" />
      <pointLight
        ref={lightRef}
        position={[-3, 2, 3]}
        intensity={2.2}
        color="#38BDF8"
      />
      <pointLight position={[3, -2, 2]} intensity={1.6} color="#8B5CF6" />
    </>
  );
}

function GeometricCluster({ isMobile }) {
  const groupRef = useRef(null);
  const cubeRef = useRef(null);
  const torusRef = useRef(null);
  const particleCount = isMobile ? 16 : 36;
  const particlePositions = useMemo(
    () => createHeroParticles(particleCount),
    [particleCount]
  );

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.25,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.2,
        0.04
      );
    }
    if (cubeRef.current) {
      cubeRef.current.rotation.x += delta * 0.35;
      cubeRef.current.rotation.y += delta * 0.45;
    }
    if (torusRef.current) {
      torusRef.current.rotation.z += delta * 0.28;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Orbiting Torus Ring */}
      <mesh ref={torusRef} rotation={[Math.PI / 3, 0.2, 0]} position={[0, 0, -0.7]}>
        <torusGeometry args={[2.15, 0.035, 16, 64]} />
        <meshStandardMaterial
          color="#4F46E5"
          transparent
          opacity={0.35}
          metalness={0.3}
          roughness={0.25}
        />
      </mesh>

      {/* Rotating Rounded Cube (Top Left) */}
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
        <RoundedBox
          ref={cubeRef}
          args={[0.68, 0.68, 0.68]}
          radius={0.12}
          smoothness={3}
          position={[-2.05, 1.35, -0.4]}
        >
          <meshStandardMaterial
            color="#4F46E5"
            metalness={0.25}
            roughness={0.2}
          />
        </RoundedBox>
      </Float>

      {/* Soft Sky-Blue Sphere (Bottom Right) */}
      <Float speed={2.1} rotationIntensity={0.3} floatIntensity={0.75}>
        <mesh position={[2.1, -1.15, -0.2]}>
          <sphereGeometry args={[0.48, 24, 24]} />
          <meshStandardMaterial
            color="#38BDF8"
            metalness={0.2}
            roughness={0.18}
          />
        </mesh>
      </Float>

      {/* Violet Geometric Icosahedron (Top Right) */}
      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={0.65}>
        <mesh position={[1.95, 1.45, -0.8]}>
          <icosahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#8B5CF6"
            metalness={0.25}
            roughness={0.25}
          />
        </mesh>
      </Float>

      {/* Wireframe Cube Accent (Bottom Left) */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[-1.95, -1.35, -0.6]} rotation={[0.4, 0.5, 0]}>
          <boxGeometry args={[0.52, 0.52, 0.52]} />
          <meshStandardMaterial
            color="#38BDF8"
            wireframe
            transparent
            opacity={0.7}
          />
        </mesh>
      </Float>

      {/* Soft Blue & Violet Particles */}
      <Points positions={particlePositions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#4F46E5"
          size={0.07}
          sizeAttenuation
          depthWrite={false}
          opacity={0.6}
        />
      </Points>
    </group>
  );
}

const HeroScene3D = memo(function HeroScene3D({
  isActive = true,
  isMobile = false,
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={isActive ? 'always' : 'demand'}
      camera={{ position: [0, 0, 5.8], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          'webglcontextlost',
          (event) => event.preventDefault(),
          { passive: false }
        );
      }}
    >
      <CameraRig />
      <AnimatedLights />
      <GeometricCluster isMobile={isMobile} />
    </Canvas>
  );
});

export default HeroScene3D;
