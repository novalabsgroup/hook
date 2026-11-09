// Procedural 3D perfume bottles for the cinematic reels (react-three-fiber inside Remotion's <ThreeCanvas>).
// Real glass (MeshPhysicalMaterial transmission), brand-maroon liquid (opaque: three.js can't render a transmissive
// mesh inside transmissive glass), brushed-gold cap with an engraved
// monogram, a printed label (textures.ts) — 0 Higgsfield credits.
import React from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { B } from "../brand";

const glass = (tint = "#ffffff") => ({
  color: tint,
  transmission: 1,
  thickness: 0.6,
  roughness: 0.03,
  ior: 1.5,
  clearcoat: 1,
  clearcoatRoughness: 0.04,
  envMapIntensity: 2.2,
  attenuationColor: new THREE.Color(tint),
  attenuationDistance: 2.5,
});

const gold = { color: "#d9ab45", metalness: 1, roughness: 0.2, envMapIntensity: 1.8 };

export const LuxBottle: React.FC<{ scale?: number; label?: THREE.Texture; capFace?: THREE.Texture }> = ({ scale = 1, label, capFace }) => (
  <group scale={scale}>
    {/* glass body with bevelled edges */}
    <RoundedBox args={[1.3, 1.55, 0.78]} radius={0.14} smoothness={8} position={[0, 0.78, 0]} castShadow>
      <meshPhysicalMaterial {...glass("#fffaf4")} />
    </RoundedBox>
    {/* thick glass base */}
    <RoundedBox args={[1.26, 0.2, 0.74]} radius={0.08} smoothness={4} position={[0, 0.11, 0]}>
      <meshPhysicalMaterial {...glass("#ffffff")} thickness={1.2} />
    </RoundedBox>
    {/* liquid — brand maroon */}
    <RoundedBox args={[1.1, 1.22, 0.58]} radius={0.08} smoothness={4} position={[0, 0.82, 0]}>
      <meshPhysicalMaterial color={B.crimson} emissive="#3a050b" emissiveIntensity={0.6} roughness={0.06} clearcoat={1} clearcoatRoughness={0.03} sheen={0.4} sheenColor="#ff6a5a" envMapIntensity={2.4} />
    </RoundedBox>
    {/* printed label */}
    <mesh position={[0, 0.8, 0.393]}>
      <planeGeometry args={[0.78, 0.63]} />
      <meshStandardMaterial map={label} color="#ffffff" roughness={0.55} />
    </mesh>
    {/* gold collar with an olive line */}
    <mesh position={[0, 1.6, 0]}>
      <cylinderGeometry args={[0.2, 0.22, 0.14, 48]} />
      <meshStandardMaterial {...gold} />
    </mesh>
    <mesh position={[0, 1.67, 0]}>
      <torusGeometry args={[0.205, 0.012, 12, 64]} />
      <meshStandardMaterial color={B.olive} metalness={0.6} roughness={0.3} />
    </mesh>
    {/* brushed-gold cap, engraved monogram on the front */}
    <RoundedBox args={[0.8, 0.62, 0.8]} radius={0.06} smoothness={4} position={[0, 2.0, 0]} castShadow>
      <meshStandardMaterial {...gold} />
    </RoundedBox>
    <mesh position={[0, 2.0, 0.402]}>
      <planeGeometry args={[0.66, 0.5]} />
      <meshStandardMaterial map={capFace} metalness={1} roughness={0.25} envMapIntensity={1.8} />
    </mesh>
  </group>
);

export const CheapBottle: React.FC<{ scale?: number; label?: THREE.Texture }> = ({ scale = 1, label }) => (
  <group scale={scale}>
    <mesh position={[0, 0.8, 0]} castShadow>
      <cylinderGeometry args={[0.5, 0.5, 1.6, 64]} />
      <meshPhysicalMaterial {...glass("#f4f6f2")} thickness={0.25} />
    </mesh>
    <mesh position={[0, 0.72, 0]}>
      <cylinderGeometry args={[0.44, 0.44, 1.3, 48]} />
      <meshPhysicalMaterial color="#d8d0a0" emissive="#2e2c1c" emissiveIntensity={0.35} roughness={0.12} clearcoat={0.6} envMapIntensity={1.4} />
    </mesh>
    {/* plain white wrap label */}
    <mesh position={[0, 0.8, 0]} rotation={[0, Math.PI, 0]}>
      <cylinderGeometry args={[0.505, 0.505, 0.62, 64, 1, true, -0.9, 1.8]} />
      <meshStandardMaterial map={label} color="#ffffff" roughness={0.8} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, 1.66, 0]}>
      <cylinderGeometry args={[0.13, 0.15, 0.14, 32]} />
      <meshStandardMaterial color="#9aa0a6" metalness={0.6} roughness={0.4} />
    </mesh>
    <mesh position={[0, 1.95, 0]} castShadow>
      <cylinderGeometry args={[0.3, 0.3, 0.46, 48]} />
      <meshStandardMaterial color="#111111" roughness={0.45} />
    </mesh>
  </group>
);

/** Thin glowing ring (gold or olive) — «اللي حوالين الزجاجة»: packaging / identity / photography. */
export const GoldRing: React.FC<{ radius: number; opacity: number; tilt: [number, number, number]; spin: number; color?: string }> = ({ radius, opacity, tilt, spin, color = B.gold }) => (
  <group rotation={tilt}>
    <mesh rotation={[Math.PI / 2, 0, spin]}>
      <torusGeometry args={[radius, 0.014, 16, 160]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6 * opacity} transparent opacity={opacity} metalness={0.5} roughness={0.3} />
    </mesh>
  </group>
);
