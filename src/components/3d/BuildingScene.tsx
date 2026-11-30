'use client';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { BuildingModel } from './BuildingModel';
export default function BuildingScene({ fallback }: { fallback: string }) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{ position: [10, 8, 11], fov: 37 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'low-power' }}
      fallback={
        <p role="status" className="scene-error">
          {fallback}
        </p>
      }
    >
      <color attach="background" args={['#e6e3da']} />
      <ambientLight intensity={1.8} />
      <directionalLight position={[5, 9, 4]} intensity={3} />
      <directionalLight position={[-4, 5, -2]} intensity={1} />
      <BuildingModel />
      <OrbitControls
        target={[0, 2.1, 0]}
        enablePan={false}
        minDistance={9}
        maxDistance={22}
        minPolarAngle={0.45}
        maxPolarAngle={Math.PI / 2.2}
        enableDamping={false}
      />
    </Canvas>
  );
}
