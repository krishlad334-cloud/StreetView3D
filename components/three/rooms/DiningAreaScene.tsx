"use client";

import { useMemo } from "react";
import { getProceduralTexture } from "@/src/lib/three/textures";

interface RoomProps {
  shadowsEnabled: boolean;
}

export function DiningAreaScene({ shadowsEnabled }: RoomProps) {
  const textures = useMemo(
    () => ({
      calacatta: getProceduralTexture("calacatta", 2, 2),
      oak: getProceduralTexture("oak-floor", 2, 2),
      linen: getProceduralTexture("linen", 2, 2),
    }),
    []
  );

  return (
    <group position={[10.2, 0, 5.2]}>
      {/* Warm Oak Dining Inlay Rug/Plinth */}
      <mesh position={[0, 0.02, 0]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[6.8, 0.03, 5.4]} />
        <meshStandardMaterial map={textures.linen} color="#d6ccbc" roughness={0.95} />
      </mesh>

      {/* Sculptural Oval Marble & Walnut Pedestal Dining Table */}
      <group position={[0, 0, 0]}>
        {/* Dual Fluted Pedestals */}
        {[-1.15, 1.15].map((px, idx) => (
          <mesh key={idx} position={[px, 0.38, 0]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.32, 0.4, 0.74, 24]} />
            <meshStandardMaterial map={textures.oak} color="#5e4128" roughness={0.5} />
          </mesh>
        ))}
        {/* Honed Marble Tabletop */}
        <mesh position={[0, 0.78, 0]} scale={[1.6, 1, 0.75]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[1.45, 1.45, 0.07, 40]} />
          <meshStandardMaterial map={textures.calacatta} roughness={0.16} />
        </mesh>
        {/* Centerpiece Sculptural Bowl */}
        <mesh position={[0, 0.9, 0]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.28, 0.14, 0.16, 20]} />
          <meshStandardMaterial color="#c9a562" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      {/* 6 Upholstered Designer Dining Chairs */}
      {[
        [-1.3, 1.05, Math.PI],
        [0, 1.05, Math.PI],
        [1.3, 1.05, Math.PI],
        [-1.3, -1.05, 0],
        [0, -1.05, 0],
        [1.3, -1.05, 0],
      ].map(([cx, cz, rotY], idx) => (
        <group key={idx} position={[cx, 0, cz]} rotation={[0, rotY, 0]}>
          <mesh position={[0, 0.46, 0]} castShadow={shadowsEnabled}>
            <boxGeometry args={[0.56, 0.09, 0.54]} />
            <meshStandardMaterial color="#e8dfd2" roughness={0.86} />
          </mesh>
          <mesh position={[0, 0.72, -0.22]} castShadow={shadowsEnabled}>
            <boxGeometry args={[0.56, 0.44, 0.08]} />
            <meshStandardMaterial color="#dfd4c4" roughness={0.88} />
          </mesh>
          {[
            [-0.22, -0.22],
            [0.22, -0.22],
            [-0.22, 0.22],
            [0.22, 0.22],
          ].map(([lx, lz], lIdx) => (
            <mesh key={lIdx} position={[lx, 0.22, lz]}>
              <cylinderGeometry args={[0.018, 0.014, 0.44, 8]} />
              <meshStandardMaterial color="#3c2a1a" roughness={0.5} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Layered Golden Ring Pendant Chandelier */}
      <group position={[0, 3.15, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.15, 0.03, 14, 48]} />
          <meshStandardMaterial
            color="#d8b572"
            emissive="#ffca78"
            emissiveIntensity={1.5}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, 0.28, 0]} rotation={[Math.PI / 2 + 0.12, 0, 0]}>
          <torusGeometry args={[0.72, 0.025, 14, 40]} />
          <meshStandardMaterial
            color="#d8b572"
            emissive="#ffca78"
            emissiveIntensity={1.6}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Large Framed Wall Artwork & Sideboard Credenza (East Wall) */}
      <group position={[5.45, 0, 0]}>
        {/* Credenza */}
        <mesh position={[-0.35, 0.42, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.62, 0.84, 3.6]} />
          <meshStandardMaterial color="#4b3423" roughness={0.48} />
        </mesh>
        {/* Framed Canvas Artworks */}
        {[-0.95, 0.95].map((az, idx) => (
          <group key={idx} position={[-0.08, 2.3, az]}>
            <mesh>
              <boxGeometry args={[0.06, 1.7, 1.35]} />
              <meshStandardMaterial color="#c8a464" metalness={0.88} roughness={0.25} />
            </mesh>
            <mesh position={[-0.03, 0, 0]}>
              <boxGeometry args={[0.02, 1.56, 1.2]} />
              <meshStandardMaterial
                color={idx === 0 ? "#2b2723" : "#d8cbb8"}
                roughness={0.8}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Warm Dining Lighting */}
      <pointLight position={[0, 2.9, 0]} color="#ffe1b0" intensity={2.2} distance={12} decay={2} />
    </group>
  );
}
