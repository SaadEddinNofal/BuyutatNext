'use client';

import { Suspense, useEffect, useMemo, useRef, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { HouseModel } from './HouseModel';

function Walkthrough({ progress }: { progress: RefObject<number> }) {
  const { camera, invalidate } = useThree();
  const current = useRef(0);
  const started = useRef(false);
  const look = useRef(new THREE.Vector3());
  const path = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        Array.from({ length: 16 }, (_, i) => {
          const room = i / 2;
          return new THREE.Vector3(
            i % 2 === 0 ? Math.sin(room * 1.7) * 1.1 : 0,
            1.76,
            9 - room * 14 - Math.min(room, 1) * 4,
          );
        }),
      ),
    [],
  );
  useEffect(() => {
    const wake = () => invalidate();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => {
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
    };
  }, [invalidate]);
  useFrame((_, delta) => {
    const target = THREE.MathUtils.clamp(progress.current / 7.5, 0, 0.98);
    if (!started.current) {
      current.current = target;
      started.current = true;
    }
    current.current = THREE.MathUtils.damp(current.current, target, 5.2, Math.min(delta, 0.05));
    const point = path.getPoint(current.current);
    camera.position.copy(point);
    const room = progress.current;
    look.current.set(Math.sin(room * 1.35) * 1.45, 1.58, point.z - 10);
    camera.lookAt(look.current);
    if (Math.abs(current.current - target) > 0.00005) invalidate();
  });
  return null;
}
function Ready({ onReady }: { onReady: () => void }) {
  useEffect(() => onReady(), [onReady]);
  return null;
}
export default function HouseScene({
  progress,
  dark,
  onReady,
  onFailure,
}: {
  progress: RefObject<number>;
  dark: boolean;
  onReady: () => void;
  onFailure: () => void;
}) {
  return (
    <Canvas
      className="house-canvas"
      frameloop="demand"
      dpr={[1, 1.35]}
      camera={{ position: [0, 1.76, 9], fov: 62, near: 0.08, far: 48 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'low-power' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', onFailure);
      }}
      fallback={<span />}
    >
      <color attach="background" args={[dark ? '#18211d' : '#d7cbb8']} />
      <fog attach="fog" args={[dark ? '#17211c' : '#c9c0ae', 24, 48]} />
      <ambientLight intensity={dark ? 0.6 : 1.05} />
      <hemisphereLight args={['#e5ece2', '#69513a', dark ? 1.2 : 1.7]} />
      <directionalLight position={[7, 10, 7]} intensity={dark ? 1.5 : 2.8} color="#fff1d5" />
      <Suspense fallback={null}>
        <Environment resolution={64} frames={1}>
          <Lightformer
            form="rect"
            intensity={3}
            color="#fff1d0"
            scale={[16, 8, 1]}
            position={[0, 10, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2}
            color="#d9e8eb"
            scale={[10, 6, 1]}
            position={[-10, 3, 0]}
            rotation={[0, Math.PI / 2, 0]}
          />
        </Environment>
        <HouseModel progress={progress} dark={dark} />
        <Ready onReady={onReady} />
      </Suspense>
      <Walkthrough progress={progress} />
    </Canvas>
  );
}
