'use client';
import { useState } from 'react';
function Block({
  position,
  size,
  color,
}: {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
  );
}
export function BuildingModel() {
  const [floor, setFloor] = useState<number | null>(null);
  return (
    <group position={[0, -0.3, 0]}>
      <Block position={[0, 0, 0]} size={[9, 0.22, 7]} color="#b9b5a6" />
      <Block position={[0, 0.16, 0]} size={[7.8, 0.12, 5.8]} color="#dad6c8" />
      {[0, 1, 2, 3].map((i) => (
        <group
          key={i}
          position={[0, 0.45 + i * 1.12, 0]}
          onPointerOver={(e) => {
            e.stopPropagation();
            setFloor(i);
          }}
          onPointerOut={() => setFloor(null)}
        >
          <Block
            position={[0, 0.4, 0]}
            size={[5.4, 0.95, 3.7]}
            color={floor === i ? '#d8bf72' : '#e5dfcd'}
          />
          <Block position={[0, 0.93, 0]} size={[6, 0.16, 4.4]} color="#f8f4e9" />
          {[-1.8, -0.6, 0.6, 1.8].map((x) => (
            <group key={x}>
              <Block position={[x, 0.4, 1.87]} size={[0.88, 0.67, 0.04]} color="#314a4e" />
              <Block position={[2.72, 0.4, x * 0.65]} size={[0.04, 0.67, 0.64]} color="#3d5355" />
            </group>
          ))}
          <Block position={[0, 0.28, 2.14]} size={[5.8, 0.055, 0.06]} color="#b59657" />
          {[-2.75, -1.4, 0, 1.4, 2.75].map((x) => (
            <Block key={x} position={[x, 0.15, 2.14]} size={[0.04, 0.34, 0.04]} color="#b59657" />
          ))}
        </group>
      ))}
      <Block position={[-1.8, 4.7, 0]} size={[1.2, 0.5, 2.4]} color="#c3bba5" />
      <Block position={[0, 5.05, 0]} size={[6.3, 0.1, 4.5]} color="#a68b58" />
      {[-2.4, -1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8, 2.4].map((x) => (
        <Block key={x} position={[x, 5.14, 0]} size={[0.11, 0.08, 4.5]} color="#ccb887" />
      ))}
      <Block position={[3.5, 0.25, 1]} size={[1, 0.15, 3.5]} color="#7f9c94" />
      {[-3.4, 3.4].map((x, i) => (
        <group key={x} position={[x, 0.4, i === 0 ? -2.1 : -2.3]}>
          <mesh>
            <cylinderGeometry args={[0.15, 0.18, 1.4, 6]} />
            <meshStandardMaterial color="#867657" />
          </mesh>
          <mesh position={[0, 1.05, 0]}>
            <icosahedronGeometry args={[0.8, 1]} />
            <meshStandardMaterial color="#74836a" roughness={1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
