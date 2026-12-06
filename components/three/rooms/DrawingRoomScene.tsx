"use client";

import { useMemo } from "react";
import { getProceduralTexture } from "@/src/lib/three/textures";

interface RoomProps {
  shadowsEnabled: boolean;
}

/**
 * Room 4: Drawing Room
 * Formal reception salon with deep emerald-slate tufted seating, sculpted marble
 * fireplace mantel, decorative wall wainscoting, and crystal-brass chandelier.
 */
export function DrawingRoomScene({ shadowsEnabled }: RoomProps) {
  const textures = useMemo(
    () => ({
      calacatta: getProceduralTexture("calacatta", 2, 2),
      plaster: getProceduralTexture("venetian-plaster", 2, 2),
      linen: getProceduralTexture("linen", 2, 2),
      flutedWalnut: getProceduralTexture("fluted-walnut", 2, 1),
    }),
    []
  );

  return (
    <group position={[-8.4, 0, -8.2]}>
      {/* Rich Persian-Inspired Neutral Silk Area Rug */}
      <mesh position={[0, 0.025, 0.2]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[7.2, 0.03, 6.2]} />
        <meshStandardMaterial map={textures.linen} color="#cfd6de" roughness={0.94} />
      </mesh>

      {/* Formal Decorative Wainscoting & Fireplace Mantel Feature Wall (North Rear) */}
      <group position={[0, 2.2, -5.2]}>
        <mesh receiveShadow={shadowsEnabled}>
          <boxGeometry args={[11.8, 4.4, 0.16]} />
          <meshStandardMaterial map={textures.plaster} color="#e5e8ec" roughness={0.65} />
        </mesh>
        {/* Architectural Molded Frame Trim */}
        {[-3.6, 3.6].map((px) => (
          <mesh key={px} position={[px, 0.15, 0.1]}>
            <boxGeometry args={[2.6, 3.0, 0.06]} />
            <meshStandardMaterial color="#d2d7de" roughness={0.55} />
          </mesh>
        ))}
        {/* Sculpted Calacatta Marble Fireplace Hearth & Mantel */}
        <mesh position={[0, -1.25, 0.35]} castShadow={shadowsEnabled}>
          <boxGeometry args={[3.1, 1.7, 0.6]} />
          <meshStandardMaterial map={textures.calacatta} roughness={0.18} />
        </mesh>
        {/* Warm Glowing Linear Firebox */}
        <mesh position={[0, -1.45, 0.66]}>
          <boxGeometry args={[1.85, 0.42, 0.08]} />
          <meshStandardMaterial
            color="#ff9944"
            emissive="#ff6b2b"
            emissiveIntensity={2.6}
          />
        </mesh>
        {/* Framed Gilded Mirror Over Mantel */}
        <mesh position={[0, 0.65, 0.14]}>
          <cylinderGeometry args={[0.92, 0.92, 0.06, 32]} />
          <meshStandardMaterial color="#B89772" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.65, 0.16]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.84, 0.84, 0.04, 32]} />
          <meshStandardMaterial color="#9aa4b0" metalness={0.95} roughness={0.05} />
        </mesh>
      </group>

      {/* Fluted Walnut Decorative Wall Columns (West Wall) */}
      <mesh position={[-6.2, 2.2, 0]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[0.16, 4.3, 8.2]} />
        <meshStandardMaterial map={textures.flutedWalnut} roughness={0.48} />
      </mesh>

      {/* Dual Formal Drawing Room Sofas Facing Across Center Table */}
      {[-1.9, 1.9].map((zOff, idx) => (
        <group
          key={idx}
          position={[0, 0, zOff]}
          rotation={[0, idx === 0 ? 0 : Math.PI, 0]}
        >
          <mesh position={[0, 0.25, 0]} castShadow={shadowsEnabled}>
            <boxGeometry args={[3.8, 0.36, 1.05]} />
            <meshStandardMaterial color="#2f4542" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.62, -0.4]} castShadow={shadowsEnabled}>
            <boxGeometry args={[3.8, 0.54, 0.24]} />
            <meshStandardMaterial color="#273a37" roughness={0.88} />
          </mesh>
          {[-1.78, 1.78].map((ax) => (
            <mesh key={ax} position={[ax, 0.48, 0]} castShadow={shadowsEnabled}>
              <boxGeometry args={[0.24, 0.44, 1.05]} />
              <meshStandardMaterial color="#273a37" roughness={0.88} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Sculpted Brass & Marble Cocktail Table */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.22, 0]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.9, 0.72, 0.36, 28]} />
          <meshStandardMaterial color="#B89772" metalness={0.85} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.42, 0]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[1.15, 1.15, 0.06, 36]} />
          <meshStandardMaterial map={textures.calacatta} roughness={0.16} />
        </mesh>
      </group>

      {/* Accent Lounge Armchairs */}
      {[-3.0, 3.0].map((xPos, i) => (
        <group
          key={i}
          position={[xPos, 0, 0]}
          rotation={[0, i === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
        >
          <mesh position={[0, 0.26, 0]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.48, 0.42, 0.34, 22]} />
            <meshStandardMaterial color="#d8cec0" roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.56, -0.26]} castShadow={shadowsEnabled}>
            <boxGeometry args={[0.82, 0.46, 0.2]} />
            <meshStandardMaterial color="#cfc3b2" roughness={0.88} />
          </mesh>
        </group>
      ))}

      {/* Tiered Crystal & Burnished Brass Chandelier */}
      <group position={[0, 3.45, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.1, 0.035, 14, 48]} />
          <meshStandardMaterial
            color="#d89b6c"
            emissive="#ffca80"
            emissiveIntensity={1.6}
            metalness={0.88}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, 0.32, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.68, 0.028, 14, 36]} />
          <meshStandardMaterial
            color="#d89b6c"
            emissive="#ffca80"
            emissiveIntensity={1.6}
            metalness={0.88}
            roughness={0.2}
          />
        </mesh>
      </group>

      <pointLight position={[0, 3.2, 0]} color="#ffe1b8" intensity={2.5} distance={14} decay={2} />
      <pointLight position={[0, 1.4, -3.8]} color="#ff9d5c" intensity={1.4} distance={9} decay={2} />
    </group>
  );
}
