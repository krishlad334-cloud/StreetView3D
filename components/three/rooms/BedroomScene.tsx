"use client";

import { useMemo } from "react";
import { getProceduralTexture } from "@/src/lib/three/textures";

interface RoomProps {
  shadowsEnabled: boolean;
}

export function BedroomScene({ shadowsEnabled }: RoomProps) {
  const textures = useMemo(
    () => ({
      oak: getProceduralTexture("oak-floor", 3, 3),
      flutedWalnut: getProceduralTexture("fluted-walnut", 3, 1),
      travertine: getProceduralTexture("travertine", 2, 2),
      linen: getProceduralTexture("linen", 2, 2),
    }),
    []
  );

  return (
    <group position={[-8.8, 4.78, 0.2]}>
      {/* Plush Woven Wool Area Rug over Oak Floor */}
      <mesh position={[0, 0.02, 0]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[6.4, 0.03, 5.4]} />
        <meshStandardMaterial map={textures.linen} color="#e2d9cb" roughness={0.95} />
      </mesh>

      {/* Luxury Wall Texture & Designer Channeled Headboard Wing Wall (West) */}
      <group position={[-5.7, 2.1, 0]}>
        <mesh receiveShadow={shadowsEnabled}>
          <boxGeometry args={[0.16, 4.2, 7.6]} />
          <meshStandardMaterial map={textures.travertine} roughness={0.65} />
        </mesh>
        {/* Fluted Walnut Wing Panels */}
        {[-2.4, 2.4].map((zOff, i) => (
          <mesh key={i} position={[0.12, 0, zOff]}>
            <boxGeometry args={[0.08, 4.0, 2.2]} />
            <meshStandardMaterial map={textures.flutedWalnut} roughness={0.48} />
          </mesh>
        ))}
        {/* Tall Upholstered Velvet Headboard */}
        <mesh position={[0.16, -0.5, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.14, 2.0, 2.8]} />
          <meshStandardMaterial color="#d8cfc0" roughness={0.88} />
        </mesh>
      </group>

      {/* Premium King-Size Bed */}
      <group position={[-3.5, 0, 0]}>
        <mesh position={[0, 0.2, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[2.6, 0.36, 2.45]} />
          <meshStandardMaterial color="#4b3524" roughness={0.5} />
        </mesh>
        {/* Mattress & Layered Duvet */}
        <mesh position={[0.04, 0.5, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[2.45, 0.28, 2.25]} />
          <meshStandardMaterial map={textures.linen} color="#f3eee6" roughness={0.85} />
        </mesh>
        {/* Throw Blanket */}
        <mesh position={[0.55, 0.65, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[1.15, 0.06, 2.28]} />
          <meshStandardMaterial color="#b79663" roughness={0.88} />
        </mesh>
        {/* Pillows */}
        {[-0.58, 0.58].map((pz, idx) => (
          <mesh key={idx} position={[-0.85, 0.72, pz]} rotation={[0, 0, -0.25]} castShadow={shadowsEnabled}>
            <boxGeometry args={[0.45, 0.16, 0.88]} />
            <meshStandardMaterial color="#f5f1ea" roughness={0.85} />
          </mesh>
        ))}
      </group>

      {/* Floating Modern Nightstands + Warm Table Lamps */}
      {[-1.75, 1.75].map((nz, idx) => (
        <group key={idx} position={[-4.65, 0.45, nz]}>
          <mesh castShadow={shadowsEnabled}>
            <boxGeometry args={[0.68, 0.24, 0.68]} />
            <meshStandardMaterial map={textures.oak} color="#583c26" roughness={0.48} />
          </mesh>
          {/* Lamp Base & Warm Linen Shade */}
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.07, 0.09, 0.2, 16]} />
            <meshStandardMaterial color="#c8a464" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.44, 0]}>
            <cylinderGeometry args={[0.14, 0.19, 0.24, 20]} />
            <meshStandardMaterial
              color="#fff1d8"
              emissive="#ffc978"
              emissiveIntensity={1.5}
              roughness={0.9}
            />
          </mesh>
        </group>
      ))}

      {/* Designer Smoked-Glass Walk-In Wardrobe (North Wall) */}
      <group position={[-0.6, 2.1, -6.2]}>
        <mesh castShadow={shadowsEnabled}>
          <boxGeometry args={[7.4, 4.1, 1.2]} />
          <meshStandardMaterial color="#211e1b" roughness={0.5} />
        </mesh>
        {/* Backlit Interior Warm Shelves */}
        {[-2.2, 0, 2.2].map((wx, idx) => (
          <group key={idx} position={[wx, 0, 0.4]}>
            {[0.8, 0.0, -0.8].map((sy, sIdx) => (
              <mesh key={sIdx} position={[0, sy, 0]}>
                <boxGeometry args={[1.9, 0.04, 0.6]} />
                <meshStandardMaterial
                  color="#ffe4b5"
                  emissive="#ffca78"
                  emissiveIntensity={1.3}
                />
              </mesh>
            ))}
          </group>
        ))}
        {/* Smoked Tempered Glass Doors */}
        <mesh position={[0, 0, 0.62]}>
          <boxGeometry args={[7.2, 3.95, 0.04]} />
          <meshPhysicalMaterial
            color="#2b2620"
            transparent
            opacity={0.38}
            roughness={0.08}
            metalness={0.2}
          />
        </mesh>
      </group>

      {/* Recessed Tray Ceiling with Ambient Cove Light */}
      <group position={[-1.0, 4.15, 0]}>
        <mesh>
          <boxGeometry args={[9.2, 0.16, 8.8]} />
          <meshStandardMaterial color="#f2ece2" roughness={0.75} />
        </mesh>
        <mesh position={[0, -0.09, 0]}>
          <boxGeometry args={[7.0, 0.04, 6.6]} />
          <meshStandardMaterial color="#ffe5b9" emissive="#ffc775" emissiveIntensity={1.8} />
        </mesh>
      </group>

      <pointLight position={[-2.2, 3.3, 0]} color="#ffe0b2" intensity={2.2} distance={13} decay={2} />
      <pointLight position={[-0.6, 2.8, -4.5]} color="#ffd595" intensity={1.3} distance={8} decay={2} />
    </group>
  );
}
