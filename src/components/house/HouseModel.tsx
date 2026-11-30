'use client';

import { useMemo, useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as THREE from 'three';

type V3 = [number, number, number];
function Box({
  at,
  size,
  mat,
  rotation,
  rounded = false,
}: {
  at: V3;
  size: V3;
  mat: THREE.Material;
  rotation?: V3;
  rounded?: boolean;
}) {
  const round = useMemo(
    () => (rounded ? new RoundedBoxGeometry(1, 1, 1, 2, 0.09) : null),
    [rounded],
  );
  return (
    <mesh position={at} scale={size} rotation={rotation} material={mat}>
      {round ? <primitive object={round} attach="geometry" /> : <boxGeometry args={[1, 1, 1]} />}
    </mesh>
  );
}
function floorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#afa18b';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 64; i++) {
    const x = (i * 83) % 512,
      y = (i * 61) % 512;
    ctx.strokeStyle = `rgba(62,51,38,${0.025 + (i % 4) * 0.008})`;
    ctx.lineWidth = 0.5 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + Math.sin(i) * 70, y, x - 40, 512 - y, x + 15, 512);
    ctx.stroke();
  }
  ctx.strokeStyle = '#938775';
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 128, 0);
    ctx.lineTo(i * 128, 512);
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 3);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function softShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(32, 32, 3, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(14,20,12,.5)');
  gradient.addColorStop(0.45, 'rgba(14,20,12,.25)');
  gradient.addColorStop(1, 'rgba(14,20,12,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}
function Pot({
  at,
  materials,
  scale = 1,
}: {
  at: V3;
  materials: Record<string, THREE.MeshStandardMaterial>;
  scale?: number;
}) {
  return (
    <group position={at} scale={scale}>
      <mesh position={[0, 0.27, 0]} material={materials.stone}>
        <cylinderGeometry args={[0.3, 0.22, 0.55, 14]} />
      </mesh>
      <mesh position={[0, 0.85, 0]} material={materials.wood}>
        <cylinderGeometry args={[0.035, 0.05, 1.1, 6]} />
      </mesh>
      {Array.from({ length: 14 }, (_, i) => (
        <mesh
          key={i}
          position={[Math.sin(i * 2.4) * 0.25, 0.72 + i * 0.057, Math.cos(i * 2.4) * 0.25]}
          scale={[0.34, 0.045, 0.16]}
          rotation={[i * 0.1, i * 2.4, 0.28]}
          material={materials.green}
        >
          <sphereGeometry args={[1, 9, 6]} />
        </mesh>
      ))}
    </group>
  );
}
function Seat({
  at,
  m,
  rotation = 0,
}: {
  at: V3;
  m: Record<string, THREE.MeshStandardMaterial>;
  rotation?: number;
}) {
  return (
    <group position={at} rotation={[0, rotation, 0]}>
      {[-0.9, 0.9].flatMap((x) =>
        [-0.34, 0.34].map((z) => (
          <Box key={`${x}-${z}`} at={[x, 0.09, z]} size={[0.1, 0.18, 0.1]} mat={m.gold} />
        )),
      )}
      <Box at={[0, 0.28, 0]} size={[2.4, 0.25, 1.05]} mat={m.wood} rounded />
      <Box at={[0, 0.53, 0]} size={[2.38, 0.27, 1.06]} mat={m.fabric} rounded />
      <Box at={[0, 0.97, -0.48]} size={[2.4, 0.82, 0.25]} mat={m.fabric} rounded />
      {[-1.16, 1.16].map((x) => (
        <Box key={x} at={[x, 0.77, 0]} size={[0.25, 0.65, 1.16]} mat={m.fabric} rounded />
      ))}
      <Box at={[-0.6, 0.89, -0.23]} size={[0.54, 0.5, 0.18]} mat={m.gold} rounded />
      <Box at={[0.38, 0.87, -0.23]} size={[0.65, 0.42, 0.18]} mat={m.stone} rounded />
    </group>
  );
}
function Table({
  at,
  m,
  scale = 1,
}: {
  at: V3;
  m: Record<string, THREE.MeshStandardMaterial>;
  scale?: number;
}) {
  return (
    <group position={at} scale={scale}>
      <mesh position={[0, 0.42, 0]} material={m.marble}>
        <cylinderGeometry args={[0.86, 0.86, 0.12, 32]} />
      </mesh>
      <mesh position={[0, 0.2, 0]} material={m.gold}>
        <cylinderGeometry args={[0.32, 0.42, 0.4, 20]} />
      </mesh>
      <mesh position={[0.12, 0.6, 0]} material={m.stone}>
        <sphereGeometry args={[0.12, 16, 12]} />
      </mesh>
      <Box at={[-0.25, 0.51, 0.18]} size={[0.38, 0.045, 0.28]} mat={m.book} />
    </group>
  );
}
function Art({
  at,
  m,
  texture,
  wide = 1.7,
}: {
  at: V3;
  m: Record<string, THREE.MeshStandardMaterial>;
  texture?: THREE.Texture;
  wide?: number;
}) {
  return (
    <group position={at}>
      <Box at={[0, 0, 0]} size={[wide + 0.11, 1.4, 0.08]} mat={m.gold} />
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={[wide, 1.29]} />
        <meshBasicMaterial map={texture} color={texture ? 'white' : '#39564a'} toneMapped={false} />
      </mesh>
      {!texture && (
        <>
          <Box
            at={[-0.22, 0.1, 0.065]}
            size={[0.035, 0.73, 0.01]}
            mat={m.gold}
            rotation={[0, 0, -0.7]}
          />
          <Box
            at={[0.18, -0.12, 0.065]}
            size={[0.035, 0.73, 0.01]}
            mat={m.gold}
            rotation={[0, 0, 0.7]}
          />
        </>
      )}
    </group>
  );
}
function Pendant({ at, m }: { at: V3; m: Record<string, THREE.MeshStandardMaterial> }) {
  return (
    <group position={at}>
      <Box at={[0, 0.6, 0]} size={[0.025, 1.2, 0.025]} mat={m.gold} />
      <mesh rotation={[Math.PI / 2, 0, 0]} material={m.gold}>
        <torusGeometry args={[0.85, 0.025, 8, 48]} />
      </mesh>
      <mesh position={[0, -0.025, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.glow}>
        <torusGeometry args={[0.81, 0.014, 6, 48]} />
      </mesh>
    </group>
  );
}

export function HouseModel({ progress, dark }: { progress: RefObject<number>; dark: boolean }) {
  const roomGroups = useRef<(THREE.Group | null)[]>([]),
    leftDoor = useRef<THREE.Group>(null),
    rightDoor = useRef<THREE.Group>(null);
  const textures = useTexture([
    '/images/damascus.webp',
    '/images/platform-home.jpg',
    '/images/buyutat-mark.png',
  ]);
  useMemo(() => {
    textures.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
    });
  }, [textures]);
  const grain = useMemo(() => floorTexture(), []);
  const softShadow = useMemo(() => softShadowTexture(), []);
  const m = useMemo(
    () => ({
      wall: new THREE.MeshStandardMaterial({
        color: dark ? '#53594f' : '#d8ceba',
        roughness: 0.88,
      }),
      stone: new THREE.MeshStandardMaterial({ color: '#bfb69e', roughness: 0.72 }),
      floor: new THREE.MeshStandardMaterial({
        color: dark ? '#b8b4a3' : '#e5e1d5',
        map: grain,
        roughness: 0.35,
        metalness: 0.05,
      }),
      wood: new THREE.MeshStandardMaterial({ color: '#574431', roughness: 0.62 }),
      gold: new THREE.MeshStandardMaterial({ color: '#bfa46e', metalness: 0.78, roughness: 0.25 }),
      fabric: new THREE.MeshStandardMaterial({
        color: dark ? '#6b7766' : '#d3c8ae',
        roughness: 0.98,
      }),
      green: new THREE.MeshStandardMaterial({ color: '#496447', roughness: 0.8 }),
      marble: new THREE.MeshStandardMaterial({
        color: '#e1dbcd',
        roughness: 0.24,
        metalness: 0.08,
      }),
      book: new THREE.MeshStandardMaterial({ color: '#aa794f', roughness: 0.8 }),
      glass: new THREE.MeshStandardMaterial({
        color: '#749790',
        transparent: true,
        opacity: 0.24,
        roughness: 0.18,
        metalness: 0.15,
      }),
      glow: new THREE.MeshStandardMaterial({
        color: '#ffe4a5',
        emissive: '#ffe4a5',
        emissiveIntensity: 2,
        toneMapped: false,
      }),
      shade: new THREE.MeshStandardMaterial({ color: '#1c2920', roughness: 1 }),
    }),
    [dark, grain],
  );
  useFrame(() => {
    roomGroups.current.forEach((g, i) => {
      if (g) g.visible = Math.abs(i - progress.current) < 2.3;
    });
    const angle = THREE.MathUtils.smoothstep(progress.current, 0, 0.55) * Math.PI * 0.48;
    if (leftDoor.current) leftDoor.current.rotation.y = -0.12 - angle;
    if (rightDoor.current) rightDoor.current.rotation.y = 0.12 + angle;
  });
  return (
    <group>
      {Array.from({ length: 8 }, (_, i) => (
        <group
          key={i}
          position={[0, 0, -i * 14]}
          ref={(el) => {
            roomGroups.current[i] = el;
          }}
        >
          {/* A continuous real interior: wide doors connect physically furnished rooms. */}
          <Box at={[0, -0.12, 0]} size={[17, 0.24, 14]} mat={m.floor} />
          <Box at={[0, 4.55, 0]} size={[17, 0.18, 14]} mat={m.wall} />
          <Box at={[8.5, 2.2, 0]} size={[0.2, 4.5, 14]} mat={m.wall} />
          <Box at={[-8.5, 2.2, 0]} size={[0.2, 4.5, 14]} mat={m.wall} />
          {[-5.35, 5.35].map((x) => (
            <Box key={x} at={[x, 2.2, -7]} size={[6.5, 4.5, 0.25]} mat={m.wall} />
          ))}
          <Box at={[0, 4.08, -7]} size={[4.25, 0.95, 0.25]} mat={m.wall} />
          {[-2.15, 2.15].map((x) => (
            <Box key={x} at={[x, 1.8, -6.82]} size={[0.11, 3.6, 0.16]} mat={m.gold} />
          ))}
          <Box at={[0, 3.62, -6.82]} size={[4.4, 0.12, 0.16]} mat={m.gold} />
          <Box at={[0, 0.015, -6.85]} size={[4.4, 0.035, 0.35]} mat={m.gold} />
          {[-7.9, 7.9].map((x) => (
            <Box key={x} at={[x, 4.37, 0]} size={[0.055, 0.04, 13.7]} mat={m.glow} />
          ))}
          {/* Large framed city windows and a warm walnut ceiling rhythm. */}
          <group position={[-8.36, 2.25, 0]} rotation={[0, Math.PI / 2, 0]}>
            <mesh>
              <planeGeometry args={[10.3, 3.5]} />
              <meshBasicMaterial
                map={textures[0]}
                color={dark ? '#89968b' : '#ffffff'}
                toneMapped={false}
              />
            </mesh>
            {[-5.2, -2.6, 0, 2.6, 5.2].map((x) => (
              <Box key={x} at={[x, 0, 0.055]} size={[0.065, 3.65, 0.09]} mat={m.gold} />
            ))}
            <Box at={[0, -1.8, 0.05]} size={[10.5, 0.12, 0.09]} mat={m.gold} />
            <Box at={[0, 1.8, 0.05]} size={[10.5, 0.12, 0.09]} mat={m.gold} />
          </group>
          {Array.from({ length: 9 }, (_, k) => (
            <Box key={k} at={[4.6, 4.35, -5.7 + k * 1.4]} size={[6.2, 0.18, 0.16]} mat={m.wood} />
          ))}
          <Box at={[8.32, 0.16, 0]} size={[0.08, 0.24, 13.7]} mat={m.gold} />
          <pointLight
            position={[-3, 3.7, -2]}
            color="#ffe4bb"
            intensity={dark ? 12 : 8}
            distance={13}
            decay={2}
          />
          <Pendant at={[3.7, 3.25, -1.4]} m={m} />
          <Pot at={[-6.7, 0, -4.9]} materials={m} scale={1.5} />
          <Pot at={[6.9, 0, -5.1]} materials={m} scale={1.3} />
          {i === 0 && (
            <>
              <group position={[4.8, 2.1, -6.75]}>
                <Art at={[0, 0, 0]} m={m} wide={2.4} />
                <mesh position={[0, 0, 0.1]}>
                  <planeGeometry args={[0.87, 0.98]} />
                  <meshBasicMaterial map={textures[2]} transparent toneMapped={false} />
                </mesh>
              </group>
              <Box at={[4.8, 0.72, -5.8]} size={[3.5, 0.1, 0.65]} mat={m.marble} />
              <Box at={[4.8, 0.35, -5.8]} size={[2, 0.7, 0.4]} mat={m.wood} />
              <Box at={[0, 0.02, 1]} size={[3.2, 0.035, 7]} mat={m.shade} />
            </>
          )}
          {i === 1 && (
            <>
              <Seat at={[4.4, 0, -1.8]} m={m} rotation={-0.28} />
              <Seat at={[6.7, 0, 0.7]} m={m} rotation={-Math.PI / 2} />
              <Table at={[3.9, 0, 0.9]} m={m} />
              <Box at={[4.5, 0.015, 0.5]} size={[5.6, 0.018, 5.3]} mat={m.shade} />
              <Art at={[4.8, 2.5, -6.76]} m={m} wide={3.7} />
            </>
          )}
          {i === 2 && (
            <>
              {[-5.4, 4.7].map((x) => (
                <group key={x}>
                  <Art at={[x, 2.4, -6.76]} m={m} wide={2.3} />
                  <Box at={[x, 0.6, -4.4]} size={[1.1, 1.2, 1.1]} mat={m.stone} />
                  <mesh position={[x, 1.45, -4.4]} material={m.gold}>
                    <torusKnotGeometry args={[0.23, 0.065, 56, 10]} />
                  </mesh>
                </group>
              ))}
              <Table at={[5.2, 0, 1.2]} m={m} scale={1.6} />
            </>
          )}
          {i === 3 && (
            <>
              {[-5.4, 4.7, 6].map((x, j) => (
                <Pot key={x} at={[x, 0, j * 2 - 2]} materials={m} scale={2.1 - j * 0.2} />
              ))}
              <Seat at={[5.3, 0, -3.7]} m={m} />
              <Table at={[4.8, 0, -1.6]} m={m} />
              <Box at={[-5.2, 0.02, 0]} size={[3.2, 0.04, 8]} mat={m.green} />
            </>
          )}
          {i === 4 && (
            <>
              <Box at={[4.8, 0.9, -1.2]} size={[4, 0.14, 1.7]} mat={m.wood} />
              {[3.25, 6.35].map((x) => (
                <Box key={x} at={[x, 0.42, -1.2]} size={[0.12, 0.85, 1.4]} mat={m.gold} />
              ))}
              <Seat at={[4.9, 0, 0.5]} m={m} rotation={Math.PI} />
              <Box at={[4.8, 1.02, -1.15]} size={[1.1, 0.04, 0.7]} mat={m.marble} />
              <Art at={[4.9, 2.55, -6.77]} m={m} wide={3.5} />
            </>
          )}
          {i === 5 && (
            <>
              <Box at={[5.1, 2.25, -6.73]} size={[5.4, 2.9, 0.15]} mat={m.shade} />
              <mesh position={[5.1, 2.25, -6.62]}>
                <planeGeometry args={[5.16, 2.48]} />
                <meshBasicMaterial map={textures[1]} toneMapped={false} />
              </mesh>
              <Seat at={[4.7, 0, 0.4]} m={m} />
              <Table at={[4.8, 0, -1.55]} m={m} />
            </>
          )}
          {i === 6 && (
            <>
              {[-5, 5.1].map((x) => (
                <group key={x}>
                  <Box at={[x, 1.8, -6.5]} size={[4.8, 3.6, 0.48]} mat={m.wood} />
                  {[0.45, 1.3, 2.15, 3].map((y, k) => (
                    <group key={y}>
                      <Box at={[x, y, -6.13]} size={[4.9, 0.08, 0.72]} mat={m.gold} />
                      {Array.from({ length: 13 }, (_, b) => (
                        <Box
                          key={b}
                          at={[x - 2.06 + b * 0.32, y + 0.2 + ((b + k) % 3) * 0.02, -6.05]}
                          size={[0.12 + ((b + k) % 3) * 0.045, 0.42 + ((b + k) % 4) * 0.08, 0.32]}
                          mat={(b + k) % 3 ? m.book : m.stone}
                        />
                      ))}
                    </group>
                  ))}
                </group>
              ))}
              <Seat at={[5.4, 0, -1.6]} m={m} />
              <Table at={[4.7, 0, 0.1]} m={m} />
            </>
          )}
          {i === 7 && (
            <>
              <group position={[0, 0, -6.7]}>
                <mesh position={[0, 2.2, 0]}>
                  <planeGeometry args={[16.5, 4.2]} />
                  <meshBasicMaterial map={textures[0]} toneMapped={false} />
                </mesh>
                {[-7, -3.5, 0, 3.5, 7].map((x) => (
                  <Box key={x} at={[x, 2.2, 0.06]} size={[0.055, 4.4, 0.1]} mat={m.gold} />
                ))}
              </group>
              <Seat at={[5.2, 0, -2.8]} m={m} />
              <Table at={[4.7, 0, -0.5]} m={m} scale={1.35} />
              <Pot at={[-5, 0, -3]} materials={m} scale={2.3} />
            </>
          )}
          {[
            [4.7, 0.031, -2],
            [5.5, 0.032, 0.5],
          ].map((at, s) => (
            <mesh key={s} position={at as V3} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[s ? 4 : 6, s ? 4 : 5]} />
              <meshBasicMaterial map={softShadow} transparent depthWrite={false} opacity={0.7} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Entry façade and two physically hinged doors open as the visitor moves in. */}
      <group position={[0, 0, 7]}>
        {[-5.35, 5.35].map((x) => (
          <Box key={x} at={[x, 2.6, 0]} size={[6.5, 5.3, 0.4]} mat={m.wood} />
        ))}
        <Box at={[0, 4.55, 0]} size={[4.3, 1.4, 0.4]} mat={m.wood} />
        {[-2.2, 2.2].map((x) => (
          <Box key={x} at={[x, 1.9, 0.25]} size={[0.1, 3.8, 0.1]} mat={m.gold} />
        ))}
        <Box at={[0, 3.85, 0.25]} size={[4.5, 0.1, 0.1]} mat={m.gold} />
        <group position={[-2.1, 0, 0]} ref={leftDoor}>
          <Box at={[1.04, 1.9, 0]} size={[2.08, 3.8, 0.16]} mat={m.glass} />
          <Box at={[1.8, 1.6, 0.13]} size={[0.05, 0.72, 0.06]} mat={m.gold} />
        </group>
        <group position={[2.1, 0, 0]} ref={rightDoor}>
          <Box at={[-1.04, 1.9, 0]} size={[2.08, 3.8, 0.16]} mat={m.glass} />
          <Box at={[-1.8, 1.6, 0.13]} size={[0.05, 0.72, 0.06]} mat={m.gold} />
        </group>
      </group>
    </group>
  );
}
