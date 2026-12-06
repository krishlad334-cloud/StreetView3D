"use client";

import { useMemo } from "react";
import { getProceduralTexture } from "@/src/lib/three/textures";

interface RoomProps {
  shadowsEnabled: boolean;
}

/**
 * Scene 6: Architectural Ceiling & Wall Design Showcase
 * Positioned across the upper gallery (x: 0..10, y: 4.8..9.0, z: 4..9.5)
 * for intimate close-up fly-by of coffers, cove lighting, fluted wood, marble & brass reveals.
 */
export function CeilingWallShowcase({ shadowsEnabled }: RoomProps) {
  const textures = useMemo(
    () => ({
      flutedWalnut: getProceduralTexture("fluted-walnut", 3, 1),
      calacatta: getProceduralTexture("calacatta", 2, 2),
      plaster: getProceduralTexture("venetian-plaster", 2, 2),
    }),
    []
  );

  return (
    <group position={[4.5, 4.78, 6.2]}>
      {/* Multi-Tier Geometric Coffered Timber False Ceiling (y = 3.95 relative -> 8.73 world) */}
      <group position={[0, 3.98, 0]}>
        <mesh>
          <boxGeometry args={[11.2, 0.14, 6.8]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.7} />
        </mesh>

        {/* 3 Architectural Timber Coffer Bays with Integrated Warm LED Cove Strips */}
        {[-3.4, 0, 3.4].map((cx, idx) => (
          <group key={idx} position={[cx, -0.1, 0]}>
            <mesh castShadow={shadowsEnabled}>
              <boxGeometry args={[2.8, 0.16, 5.2]} />
              <meshStandardMaterial map={textures.flutedWalnut} roughness={0.42} />
            </mesh>
            {/* Glowing Warm 2700K Cove Reveal */}
            <mesh position={[0, -0.09, 0]}>
              <boxGeometry args={[2.4, 0.03, 4.8]} />
              <meshStandardMaterial
                color="#ffe7bf"
                emissive="#ffc975"
                emissiveIntensity={2.4}
              />
            </mesh>
          </group>
        ))}

        {/* Crisp Recessed Linear Architectural LED Strip Lines */}
        {[-2.4, 2.4].map((lz, idx) => (
          <mesh key={idx} position={[0, -0.18, lz]}>
            <boxGeometry args={[10.4, 0.025, 0.05]} />
            <meshStandardMaterial
              color="#fff4db"
              emissive="#ffd48a"
              emissiveIntensity={3.0}
            />
          </mesh>
        ))}
      </group>

      {/* Feature Gallery Partition Wall showcasing Bookmatched Marble, Fluted Wood & Brass Reveals */}
      <group position={[5.6, 2.1, 0]}>
        {/* Venetian Plaster Base */}
        <mesh receiveShadow={shadowsEnabled}>
          <boxGeometry args={[0.18, 4.2, 6.4]} />
          <meshStandardMaterial map={textures.plaster} roughness={0.65} />
        </mesh>
        {/* Bookmatched Calacatta Marble Slab */}
        <mesh position={[-0.12, 0, -1.5]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[0.06, 3.9, 2.6]} />
          <meshStandardMaterial map={textures.calacatta} roughness={0.14} metalness={0.05} />
        </mesh>
        {/* 3D Fluted Walnut Wall Panel */}
        <mesh position={[-0.12, 0, 1.5]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[0.08, 3.9, 2.6]} />
          <meshStandardMaterial map={textures.flutedWalnut} roughness={0.45} />
        </mesh>
        {/* Vertical Brushed Brass Shadow-Gap Strips + Vertical LED Wash */}
        {[-0.15, 0.05].map((zOff, i) => (
          <mesh key={i} position={[-0.16, 0, zOff]}>
            <boxGeometry args={[0.03, 4.0, 0.04]} />
            <meshStandardMaterial
              color={i === 0 ? "#cfa963" : "#ffe6bc"}
              emissive={i === 1 ? "#ffc66d" : "#000000"}
              emissiveIntensity={i === 1 ? 2.6 : 0}
              metalness={i === 0 ? 0.92 : 0}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>

      {/* Architectural Sculptural Lounge Bench & Pedestal */}
      <mesh position={[1.2, 0.28, 0.4]} castShadow={shadowsEnabled}>
        <boxGeometry args={[2.6, 0.42, 0.85]} />
        <meshStandardMaterial map={textures.calacatta} roughness={0.2} />
      </mesh>

      <pointLight position={[1.0, 3.3, 0]} color="#ffe2b5" intensity={2.2} distance={12} decay={2} />
    </group>
  );
}
