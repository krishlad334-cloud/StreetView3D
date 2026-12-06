"use client";

import { useMemo } from "react";
import { getProceduralTexture } from "@/src/lib/three/textures";

interface RoomProps {
  shadowsEnabled: boolean;
}

export function BathroomScene({ shadowsEnabled }: RoomProps) {
  const textures = useMemo(
    () => ({
      nero: getProceduralTexture("nero-marquina", 2, 2),
      calacatta: getProceduralTexture("calacatta", 2, 2),
      travertine: getProceduralTexture("travertine", 2, 2),
    }),
    []
  );

  return (
    <group position={[10.2, 4.78, -2.5]}>
      {/* Premium Nero Marquina & Travertine Feature Walls */}
      <mesh position={[0, 2.1, -6.9]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[10.5, 4.2, 0.16]} />
        <meshStandardMaterial map={textures.nero} roughness={0.22} metalness={0.08} />
      </mesh>
      <mesh position={[5.4, 2.1, -1.0]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[0.16, 4.2, 12.0]} />
        <meshStandardMaterial map={textures.travertine} roughness={0.38} />
      </mesh>

      {/* Floating Double Washbasin Vanity + Backlit Halo Circular Mirrors */}
      <group position={[-1.4, 0, -6.1]}>
        <mesh position={[0, 0.72, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[4.4, 0.46, 0.78]} />
          <meshStandardMaterial color="#3c2a1d" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.97, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[4.46, 0.06, 0.82]} />
          <meshStandardMaterial map={textures.calacatta} roughness={0.16} />
        </mesh>
        {[-1.2, 1.2].map((vx, idx) => (
          <group key={idx} position={[vx, 0, 0]}>
            {/* Vessel Stone Basin */}
            <mesh position={[0, 1.08, 0.05]} castShadow={shadowsEnabled}>
              <cylinderGeometry args={[0.32, 0.24, 0.16, 24]} />
              <meshStandardMaterial map={textures.calacatta} roughness={0.14} />
            </mesh>
            {/* Brushed Brass Faucet */}
            <mesh position={[0, 1.15, -0.24]}>
              <cylinderGeometry args={[0.02, 0.02, 0.26, 10]} />
              <meshStandardMaterial color="#cfa963" metalness={0.92} roughness={0.2} />
            </mesh>
            {/* Backlit Halo Circular Mirror */}
            <mesh position={[0, 2.15, -0.68]}>
              <torusGeometry args={[0.65, 0.035, 14, 42]} />
              <meshStandardMaterial
                color="#fff3d9"
                emissive="#ffd084"
                emissiveIntensity={2.6}
              />
            </mesh>
            <mesh position={[0, 2.15, -0.64]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.62, 0.62, 0.03, 32]} />
              <meshStandardMaterial color="#9aa4aa" metalness={0.95} roughness={0.05} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Frameless Glass Walk-In Rain Shower Enclosure */}
      <group position={[3.4, 0, -4.4]}>
        {/* Shower Floor Plinth */}
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[3.4, 0.08, 3.8]} />
          <meshStandardMaterial map={textures.nero} roughness={0.25} />
        </mesh>
        {/* Frameless Tempered Glass Panel */}
        <mesh position={[-1.68, 1.45, 0]}>
          <boxGeometry args={[0.04, 2.8, 3.6]} />
          <meshPhysicalMaterial
            color="#d8e4e8"
            transparent
            opacity={0.26}
            roughness={0.05}
          />
        </mesh>
        {/* Brass Overhead Rain Showerhead */}
        <mesh position={[0, 3.25, -0.6]}>
          <cylinderGeometry args={[0.26, 0.26, 0.04, 24]} />
          <meshStandardMaterial color="#cfa963" metalness={0.92} roughness={0.2} />
        </mesh>
        {/* Illuminated Shower Wall Niche */}
        <mesh position={[1.85, 1.5, -0.6]}>
          <boxGeometry args={[0.12, 0.7, 1.4]} />
          <meshStandardMaterial color="#ffe4b5" emissive="#ffc672" emissiveIntensity={1.9} />
        </mesh>
      </group>

      {/* Sculptural Freestanding Matte Stone Bathtub + Floor Brass Filler */}
      <group position={[1.6, 0, 2.2]} rotation={[0, 0.3, 0]}>
        <mesh position={[0, 0.36, 0]} scale={[1.55, 0.78, 0.82]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.72, 0.56, 0.82, 32]} />
          <meshStandardMaterial color="#f2ede4" roughness={0.25} />
        </mesh>
        {/* Floor-Mounted Brass Tub Filler */}
        <mesh position={[1.22, 0.5, 0]}>
          <cylinderGeometry args={[0.025, 0.03, 1.0, 12]} />
          <meshStandardMaterial color="#cfa963" metalness={0.92} roughness={0.2} />
        </mesh>
      </group>

      <pointLight position={[0.4, 3.2, -1.6]} color="#ffe2ba" intensity={2.1} distance={13} decay={2} />
    </group>
  );
}
