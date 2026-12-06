"use client";

import { useMemo } from "react";
import { getProceduralTexture } from "@/src/lib/three/textures";

interface RoomProps {
  shadowsEnabled: boolean;
}

export function LivingRoomScene({ shadowsEnabled }: RoomProps) {
  const textures = useMemo(
    () => ({
      calacatta: getProceduralTexture("calacatta", 3, 3),
      flutedWalnut: getProceduralTexture("fluted-walnut", 3, 1),
      linen: getProceduralTexture("linen", 2, 2),
      travertine: getProceduralTexture("travertine", 2, 2),
    }),
    []
  );

  return (
    <group position={[-7.5, 0, 1.5]}>
      {/* Warm Area Rug on Calacatta Marble */}
      <mesh position={[0, 0.025, 0.2]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[7.4, 0.03, 6.2]} />
        <meshStandardMaterial map={textures.linen} color="#dfd6c7" roughness={0.95} />
      </mesh>

      {/* Modern Luxury L-Shaped Bouclé Sofa */}
      <group position={[-1.4, 0, -0.4]}>
        {/* Main Seat Base */}
        <mesh position={[0, 0.24, 0]} castShadow={shadowsEnabled} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[4.4, 0.34, 1.25]} />
          <meshStandardMaterial map={textures.linen} color="#ece5da" roughness={0.85} />
        </mesh>
        {/* Chaise Lounge Extension */}
        <mesh position={[-1.55, 0.24, 1.2]} castShadow={shadowsEnabled} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[1.3, 0.34, 2.3]} />
          <meshStandardMaterial map={textures.linen} color="#ece5da" roughness={0.85} />
        </mesh>
        {/* Backrest & Armrests */}
        <mesh position={[0, 0.62, -0.5]} castShadow={shadowsEnabled}>
          <boxGeometry args={[4.4, 0.56, 0.26]} />
          <meshStandardMaterial color="#e4dbcd" roughness={0.88} />
        </mesh>
        <mesh position={[2.1, 0.48, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.24, 0.42, 1.25]} />
          <meshStandardMaterial color="#e4dbcd" roughness={0.88} />
        </mesh>
        {/* Accent Throw Pillows */}
        {[-1.4, -0.4, 0.8, 1.5].map((x, idx) => (
          <mesh
            key={idx}
            position={[x, 0.54, -0.26]}
            rotation={[-0.2, idx * 0.15, 0.1]}
            castShadow={shadowsEnabled}
          >
            <boxGeometry args={[0.48, 0.38, 0.14]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#b89558" : "#6c5846"}
              roughness={0.8}
            />
          </mesh>
        ))}
        {/* Brushed Brass Plinth Legs */}
        {[-2.0, 2.0].map((x) => (
          <mesh key={x} position={[x, 0.05, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.1, 10]} />
            <meshStandardMaterial color="#c9a562" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Designer Travertine & Smoked Glass Coffee Table */}
      <group position={[-0.4, 0, 1.4]}>
        <mesh position={[-0.45, 0.19, 0]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.38, 0.42, 0.38, 24]} />
          <meshStandardMaterial map={textures.travertine} roughness={0.45} />
        </mesh>
        <mesh position={[0.45, 0.19, 0.1]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.6, 0.38, 0.5]} />
          <meshStandardMaterial map={textures.travertine} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.4, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[2.1, 0.05, 1.15]} />
          <meshStandardMaterial map={textures.calacatta} roughness={0.18} metalness={0.05} />
        </mesh>
        {/* Sculptural Ceramic Vase & Coffee Table Books */}
        <mesh position={[0.45, 0.56, 0.15]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.09, 0.14, 0.28, 18]} />
          <meshStandardMaterial color="#2c2926" roughness={0.4} />
        </mesh>
        <mesh position={[-0.4, 0.46, -0.15]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.46, 0.06, 0.34]} />
          <meshStandardMaterial color="#c9a562" roughness={0.5} />
        </mesh>
      </group>

      {/* Sculptural Bouclé Accent Armchair & Side Table */}
      <group position={[2.2, 0, 1.6]} rotation={[0, -0.7, 0]}>
        <mesh position={[0, 0.26, 0]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.5, 0.44, 0.34, 24]} />
          <meshStandardMaterial color="#e8dfd1" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.56, -0.28]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.85, 0.48, 0.22]} />
          <meshStandardMaterial color="#dfd4c3" roughness={0.9} />
        </mesh>
      </group>

      {/* Decorative Fluted Walnut Wall Paneling + Brass Reveals (West Wall Inner) */}
      <group position={[-7.1, 2.2, -1.5]}>
        <mesh receiveShadow={shadowsEnabled}>
          <boxGeometry args={[0.16, 4.3, 6.2]} />
          <meshStandardMaterial map={textures.flutedWalnut} roughness={0.5} />
        </mesh>
        {[-2.0, 0, 2.0].map((zOff) => (
          <mesh key={zOff} position={[0.1, 0, zOff]}>
            <boxGeometry args={[0.03, 4.2, 0.05]} />
            <meshStandardMaterial color="#c8a464" metalness={0.92} roughness={0.22} />
          </mesh>
        ))}
        {/* Minimalist Wall Sconce Glow */}
        <mesh position={[0.14, 0.4, 0]}>
          <boxGeometry args={[0.04, 1.6, 0.06]} />
          <meshStandardMaterial
            color="#ffe5b4"
            emissive="#ffca7a"
            emissiveIntensity={2.5}
          />
        </mesh>
      </group>

      {/* Pleated Linen Curtains Flanking Tall Windows (South & West Glazing) */}
      {[-5.6, -1.2, 3.6].map((xPos, cIdx) => (
        <group key={cIdx} position={[xPos, 2.2, 8.2]}>
          {Array.from({ length: 5 }).map((_, fold) => (
            <mesh key={fold} position={[(fold - 2) * 0.14, 0, 0]} castShadow={shadowsEnabled}>
              <cylinderGeometry args={[0.08, 0.09, 4.2, 10]} />
              <meshStandardMaterial map={textures.linen} color="#e5ddd0" roughness={0.92} />
            </mesh>
          ))}
        </group>
      ))}

      {/* False Ceiling with Cove Lighting & Architectural Linear Chandelier */}
      <group position={[-0.6, 4.28, 0.4]}>
        <mesh>
          <boxGeometry args={[8.6, 0.18, 8.2]} />
          <meshStandardMaterial color="#f1ebe0" roughness={0.7} />
        </mesh>
        {/* Glowing Warm Cove Strip */}
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[6.4, 0.04, 6.0]} />
          <meshStandardMaterial
            color="#ffdfb0"
            emissive="#ffc878"
            emissiveIntensity={1.9}
          />
        </mesh>
        {/* Brass Linear Chandelier */}
        <mesh position={[0, -0.55, 0.4]}>
          <boxGeometry args={[3.2, 0.05, 0.06]} />
          <meshStandardMaterial color="#cfa963" metalness={0.92} roughness={0.2} />
        </mesh>
        {[-1.2, -0.4, 0.4, 1.2].map((lx, idx) => (
          <mesh key={idx} position={[lx, -0.62, 0.4]}>
            <sphereGeometry args={[0.09, 14, 14]} />
            <meshStandardMaterial
              color="#fff4db"
              emissive="#ffd48a"
              emissiveIntensity={2.6}
            />
          </mesh>
        ))}
      </group>

      {/* Warm Living Room Illumination */}
      <pointLight position={[-0.6, 3.5, 0.6]} color="#ffe2ba" intensity={2.4} distance={14} decay={2} />
      <pointLight position={[-5.2, 2.5, -1.2]} color="#ffd599" intensity={1.4} distance={10} decay={2} />
    </group>
  );
}
