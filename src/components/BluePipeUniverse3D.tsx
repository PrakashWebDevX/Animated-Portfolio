import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useIsTouchDevice } from '../hooks/useIsTouchDevice';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface PipeWorldProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isMobile: boolean;
}

function BluePipeSpline({ scrollProgressRef, reducedMotion, isMobile }: PipeWorldProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseOrbRef = useRef<THREE.Mesh>(null);
  const pulseLightRef = useRef<THREE.PointLight>(null);

  const { curve, mainGeo, innerGeo, haloGeo } = useMemo(() => {
    const points = [
      new THREE.Vector3(-4.5, 5.2, -1.8),
      new THREE.Vector3(-1.4, 3.6, -0.6),
      new THREE.Vector3(2.8, 2.2, 0.7),
      new THREE.Vector3(4.2, 0.2, -1.2),
      new THREE.Vector3(1.2, -2.4, 0.9),
      new THREE.Vector3(-3.4, -4.8, -0.5),
      new THREE.Vector3(-4.2, -7.8, 0.8),
      new THREE.Vector3(0.4, -10.5, -1.0),
      new THREE.Vector3(4.0, -13.4, 0.6),
      new THREE.Vector3(1.2, -16.8, -0.8),
      new THREE.Vector3(-3.5, -19.8, 0.9),
      new THREE.Vector3(-1.0, -23.0, -0.6),
      new THREE.Vector3(3.2, -26.2, 0.4),
      new THREE.Vector3(0.5, -29.8, -1.5),
    ];

    const spline = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.5);
    const tubularSegments = isMobile ? 160 : 300;
    const radialSegments = isMobile ? 14 : 24;

    const outer = new THREE.TubeGeometry(spline, tubularSegments, 0.42, radialSegments, false);
    const inner = new THREE.TubeGeometry(spline, tubularSegments, 0.13, 10, false);
    const halo = new THREE.TubeGeometry(spline, tubularSegments, 0.66, 12, false);

    return { curve: spline, mainGeo: outer, innerGeo: inner, haloGeo: halo };
  }, [isMobile]);

  useEffect(() => {
    return () => {
      mainGeo.dispose();
      innerGeo.dispose();
      haloGeo.dispose();
    };
  }, [haloGeo, innerGeo, mainGeo]);

  useFrame((state, delta) => {
    const progress = scrollProgressRef.current;

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.14 + Math.sin(state.clock.elapsedTime * 0.35) * 0.04,
        0.045
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.07,
        0.045
      );
    }

    const t = THREE.MathUtils.clamp(
      progress * 0.88 + ((state.clock.elapsedTime * 0.03) % 0.12),
      0.01,
      0.99
    );
    const pt = curve.getPointAt(t);

    if (pulseOrbRef.current) {
      pulseOrbRef.current.position.lerp(pt, reducedMotion ? 1 : Math.min(1, delta * 8));
    }
    if (pulseLightRef.current) {
      pulseLightRef.current.position.lerp(pt, reducedMotion ? 1 : Math.min(1, delta * 8));
    }
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={mainGeo}>
        <meshPhysicalMaterial
          color="#1d4ed8"
          emissive="#0f2f8f"
          emissiveIntensity={0.45}
          roughness={0.12}
          metalness={0.28}
          clearcoat={1}
          clearcoatRoughness={0.06}
          reflectivity={0.95}
          transparent
          opacity={0.86}
        />
      </mesh>

      <mesh geometry={innerGeo}>
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.58} />
      </mesh>

      <mesh geometry={haloGeo}>
        <meshBasicMaterial
          color="#2563eb"
          transparent
          opacity={0.12}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={pulseOrbRef}>
        <sphereGeometry args={[0.26, 18, 18]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.92} />
      </mesh>
      <pointLight ref={pulseLightRef} color="#22d3ee" intensity={5.5} distance={9} />
    </group>
  );
}

/**
 * Continuous scroll-synchronized 3D electric-blue pipe & floating accents.
 * Sits cleanly above the GPU liquid water background (z-[1]).
 */

function FloatingAccents({ reducedMotion, isMobile }: { reducedMotion: boolean; isMobile: boolean }) {
  const particleRef = useRef<THREE.Points>(null);
  const count = isMobile ? 150 : 380;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const blue = new THREE.Color('#2563eb');
    const cyan = new THREE.Color('#22d3ee');
    const indigo = new THREE.Color('#6366f1');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 18;
      pos[i3 + 1] = 7 - Math.random() * 38;
      pos[i3 + 2] = (Math.random() - 0.5) * 8 - 1.5;

      const r = Math.random();
      const c = r < 0.45 ? cyan : r < 0.8 ? blue : indigo;
      col[i3] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useEffect(() => {
    return () => {
      if (particleRef.current) {
        particleRef.current.geometry.dispose();
        (particleRef.current.material as THREE.Material).dispose();
      }
    };
  }, []);

  useFrame((_, delta) => {
    if (!particleRef.current || reducedMotion) return;
    particleRef.current.rotation.y += delta * 0.015;
  });

  return (
    <>
      <points ref={particleRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          size={0.048}
          vertexColors
          transparent
          opacity={0.62}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <Float speed={reducedMotion ? 0 : 1.4} rotationIntensity={0.35} floatIntensity={0.7}>
        <mesh position={[-3.2, 2.4, -1.6]}>
          <sphereGeometry args={[0.45, 28, 28]} />
          <meshPhysicalMaterial
            color="#0ea5e9"
            roughness={0.08}
            metalness={0.18}
            clearcoat={1}
            transparent
            opacity={0.48}
          />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh position={[3.8, -6.5, -1.8]}>
          <icosahedronGeometry args={[0.65, 0]} />
          <meshStandardMaterial
            color="#2563eb"
            wireframe
            emissive="#22d3ee"
            emissiveIntensity={0.4}
            transparent
            opacity={0.42}
          />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 1.3} rotationIntensity={0.3} floatIntensity={0.75}>
        <mesh position={[-3.5, -18.5, -1.4]}>
          <torusGeometry args={[0.85, 0.08, 16, 48]} />
          <meshPhysicalMaterial
            color="#1d4ed8"
            roughness={0.12}
            metalness={0.3}
            clearcoat={1}
            transparent
            opacity={0.58}
          />
        </mesh>
      </Float>
    </>
  );
}

function ScrollCameraRig({
  scrollProgressRef,
  reducedMotion,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();

  useFrame((state) => {
    const p = scrollProgressRef.current;
    const targetY = 3.2 - p * 30.7;
    const targetX = reducedMotion ? 0 : state.pointer.x * 0.55 + Math.sin(p * Math.PI * 3) * 0.55;
    const targetZ = 7.4 - Math.sin(p * Math.PI * 2) * 0.8;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.08);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.06);

    camera.lookAt(
      THREE.MathUtils.lerp(0, state.pointer.x * 0.25, 0.4),
      camera.position.y - 0.35,
      -0.8
    );
  });

  return null;
}

export function BluePipeUniverse3D() {
  const isTouch = useIsTouchDevice();
  const reducedMotion = usePrefersReducedMotion();
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, isTouch ? 1.25 : 1.75]}
        camera={{ position: [0, 3.2, 7.4], fov: 46 }}
        gl={{
          antialias: !isTouch,
          powerPreference: 'high-performance',
          alpha: true,
        }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[6, 8, 6]} intensity={1.8} color="#ffffff" />
        <pointLight position={[5, 4, 5]} intensity={3.2} color="#22d3ee" distance={24} />
        <pointLight position={[-6, -12, 4]} intensity={2.8} color="#2563eb" distance={24} />
        <pointLight position={[4, -22, 4]} intensity={2.6} color="#7c3aed" distance={24} />

        <ScrollCameraRig scrollProgressRef={scrollProgressRef} reducedMotion={reducedMotion} />
        <BluePipeSpline
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
          isMobile={isTouch}
        />
        <FloatingAccents reducedMotion={reducedMotion} isMobile={isTouch} />
      </Canvas>
    </div>
  );
}
