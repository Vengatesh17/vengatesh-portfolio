import { memo, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PointMaterial, Points } from '@react-three/drei';
import * as THREE from 'three';

function Coin3D({ position, color, speed = 1, scale = 1 }) {
  const coinRef = useRef(null);

  useFrame((_, delta) => {
    if (!coinRef.current) return;
    coinRef.current.rotation.y += delta * 0.85 * speed;
  });

  return (
    <Float speed={1.8 * speed} rotationIntensity={0.35} floatIntensity={0.65}>
      <group
        ref={coinRef}
        position={position}
        rotation={[Math.PI / 2.2, 0.2, 0.25]}
        scale={scale}
      >
        <mesh>
          <cylinderGeometry args={[0.42, 0.42, 0.1, 28]} />
          <meshStandardMaterial
            color={color}
            metalness={0.45}
            roughness={0.22}
          />
        </mesh>
        <mesh position={[0, 0.055, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.24, 0.34, 24]} />
          <meshStandardMaterial
            color="#FFFFFF"
            transparent
            opacity={0.55}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </Float>
  );
}

function AnimatedChartBars() {
  const barsRef = useRef([]);
  const barConfigs = useMemo(
    () => [
      { x: -1.1, baseHeight: 0.75, color: '#38BDF8', phase: 0 },
      { x: -0.55, baseHeight: 1.15, color: '#4F46E5', phase: 0.9 },
      { x: 0, baseHeight: 0.95, color: '#8B5CF6', phase: 1.8 },
      { x: 0.55, baseHeight: 1.45, color: '#38BDF8', phase: 2.7 },
      { x: 1.1, baseHeight: 1.7, color: '#4F46E5', phase: 3.6 },
    ],
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    barsRef.current.forEach((bar, idx) => {
      if (!bar) return;
      const cfg = barConfigs[idx];
      const pulse = 1 + Math.sin(t * 1.4 + cfg.phase) * 0.14;
      bar.scale.y = pulse;
      bar.position.y = (cfg.baseHeight * pulse) / 2 - 0.85;
    });
  });

  return (
    <group position={[0, -0.1, 0]}>
      {/* Base Platform */}
      <mesh position={[0, -0.92, 0]}>
        <boxGeometry args={[3.1, 0.08, 1.1]} />
        <meshStandardMaterial
          color="#E2E8F0"
          metalness={0.1}
          roughness={0.4}
        />
      </mesh>

      {barConfigs.map((cfg, idx) => (
        <mesh
          key={cfg.x}
          ref={(el) => {
            barsRef.current[idx] = el;
          }}
          position={[cfg.x, cfg.baseHeight / 2 - 0.85, 0]}
        >
          <boxGeometry args={[0.34, cfg.baseHeight, 0.34]} />
          <meshStandardMaterial
            color={cfg.color}
            metalness={0.22}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

function FinanceSceneContent({ isMobile }) {
  const stageRef = useRef(null);
  const particleCount = isMobile ? 12 : 24;

  const particles = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const a = (i / particleCount) * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * (1.8 + (i % 3) * 0.35);
      pos[i * 3 + 1] = ((i % 5) - 2) * 0.55;
      pos[i * 3 + 2] = Math.sin(a) * 1.1 - 0.5;
    }
    return pos;
  }, [particleCount]);

  useFrame((state) => {
    if (!stageRef.current) return;
    stageRef.current.rotation.y = THREE.MathUtils.lerp(
      stageRef.current.rotation.y,
      state.pointer.x * 0.28,
      0.04
    );
    stageRef.current.rotation.x = THREE.MathUtils.lerp(
      stageRef.current.rotation.x,
      -state.pointer.y * 0.16,
      0.04
    );
  });

  return (
    <group ref={stageRef}>
      <AnimatedChartBars />

      {/* 3D Floating Coin Objects */}
      <Coin3D position={[-1.55, 1.05, 0.35]} color="#4F46E5" speed={1} scale={0.92} />
      <Coin3D position={[1.5, 1.25, 0.25]} color="#38BDF8" speed={1.15} scale={0.85} />
      <Coin3D position={[1.65, -0.45, 0.55]} color="#8B5CF6" speed={0.9} scale={0.74} />

      {/* Subtle Orbital Accent Ring */}
      <Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh position={[0, 0.15, -0.9]} rotation={[Math.PI / 2.6, 0.15, 0]}>
          <torusGeometry args={[1.95, 0.028, 14, 56]} />
          <meshStandardMaterial
            color="#8B5CF6"
            transparent
            opacity={0.32}
            roughness={0.3}
          />
        </mesh>
      </Float>

      <Points positions={particles} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#38BDF8"
          size={0.075}
          sizeAttenuation
          depthWrite={false}
          opacity={0.65}
        />
      </Points>
    </group>
  );
}

const FinanceProjectScene = memo(function FinanceProjectScene({
  isActive = true,
  isMobile = false,
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={isActive ? 'always' : 'demand'}
      camera={{ position: [0, 0.35, 5.2], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          'webglcontextlost',
          (event) => event.preventDefault(),
          { passive: false }
        );
      }}
    >
      <ambientLight intensity={1} color="#FFFFFF" />
      <directionalLight position={[4, 5, 5]} intensity={1.15} color="#4F46E5" />
      <pointLight position={[-3, 3, 3]} intensity={2} color="#38BDF8" />
      <pointLight position={[3, -2, 2]} intensity={1.5} color="#8B5CF6" />
      <FinanceSceneContent isMobile={isMobile} />
    </Canvas>
  );
});

export default FinanceProjectScene;
