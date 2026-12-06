"use client";

import { useMemo } from "react";
import { getProceduralTexture } from "@/src/lib/three/textures";

interface RoomProps {
  shadowsEnabled: boolean;
}

export function ModularKitchenScene({ shadowsEnabled }: RoomProps) {
  const textures = useMemo(
    () => ({
      calacatta: getProceduralTexture("calacatta", 2, 2),
      flutedWalnut: getProceduralTexture("fluted-walnut", 2, 1),
    }),
    []
  );

  return (
    <group position={[10.0, 0, -7.2]}>
      {/* Perimeter Countertop & Matte Charcoal Modular Lower Cabinets */}
      <group position={[0, 0, -4.6]}>
        <mesh position={[0, 0.45, 0]} castShadow={shadowsEnabled} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[9.4, 0.9, 0.85]} />
          <meshStandardMaterial color="#252321" roughness={0.45} metalness={0.2} />
        </mesh>
        {/* Premium Calacatta Countertop */}
        <mesh position={[0, 0.93, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[9.5, 0.06, 0.92]} />
          <meshStandardMaterial map={textures.calacatta} roughness={0.18} />
        </mesh>
        {/* Integrated Induction Cooktop */}
        <mesh position={[0, 0.97, 0]}>
          <boxGeometry args={[1.4, 0.015, 0.62]} />
          <meshStandardMaterial color="#101010" roughness={0.08} metalness={0.6} />
        </mesh>
        {/* Premium Veined Marble Backsplash */}
        <mesh position={[0, 2.0, -0.4]}>
          <boxGeometry args={[9.4, 2.1, 0.06]} />
          <meshStandardMaterial map={textures.calacatta} roughness={0.2} />
        </mesh>
        {/* Under-Cabinet Warm LED Wash */}
        <mesh position={[0, 2.35, -0.22]}>
          <boxGeometry args={[8.8, 0.03, 0.04]} />
          <meshStandardMaterial color="#ffe4b5" emissive="#ffc875" emissiveIntensity={2.6} />
        </mesh>
        {/* Walnut Upper Modular Cabinets */}
        <mesh position={[-2.4, 3.05, -0.15]} castShadow={shadowsEnabled}>
          <boxGeometry args={[3.6, 1.35, 0.55]} />
          <meshStandardMaterial map={textures.flutedWalnut} roughness={0.45} />
        </mesh>
        <mesh position={[2.4, 3.05, -0.15]} castShadow={shadowsEnabled}>
          <boxGeometry args={[3.6, 1.35, 0.55]} />
          <meshStandardMaterial map={textures.flutedWalnut} roughness={0.45} />
        </mesh>
        {/* Sculptural Brass & Charcoal Range Hood */}
        <mesh position={[0, 3.1, -0.12]} castShadow={shadowsEnabled}>
          <boxGeometry args={[1.5, 1.3, 0.56]} />
          <meshStandardMaterial color="#1d1c1a" roughness={0.35} metalness={0.65} />
        </mesh>
      </group>

      {/* Tall Appliance Tower & Illuminated Smoked Glass Pantry (East Wall) */}
      <group position={[5.2, 0, -1.6]}>
        {/* Built-in Double Oven & Espresso Tower */}
        <mesh position={[0, 2.0, -1.6]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.9, 4.0, 2.4]} />
          <meshStandardMaterial color="#23211f" roughness={0.45} />
        </mesh>
        {[1.4, 2.25].map((yPos, idx) => (
          <mesh key={idx} position={[-0.46, yPos, -1.6]}>
            <boxGeometry args={[0.04, 0.65, 0.85]} />
            <meshStandardMaterial color="#0e0f10" roughness={0.1} metalness={0.85} />
          </mesh>
        ))}

        {/* Glass-Front Illuminated Storage Pantry */}
        <mesh position={[0, 2.0, 1.2]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.85, 4.0, 2.6]} />
          <meshStandardMaterial color="#2b251f" roughness={0.5} />
        </mesh>
        {[0.8, 1.5, 2.2, 2.9].map((shelfY, i) => (
          <mesh key={i} position={[-0.38, shelfY, 1.2]}>
            <boxGeometry args={[0.12, 0.03, 2.2]} />
            <meshStandardMaterial
              color="#ffe5be"
              emissive="#ffca7a"
              emissiveIntensity={1.6}
            />
          </mesh>
        ))}
        <mesh position={[-0.44, 2.0, 1.2]}>
          <boxGeometry args={[0.03, 3.7, 2.4]} />
          <meshPhysicalMaterial
            color="#302b25"
            transparent
            opacity={0.35}
            roughness={0.08}
          />
        </mesh>
      </group>

      {/* Monolithic Waterfall Marble Island */}
      <group position={[0.2, 0, -1.0]}>
        <mesh position={[0, 0.46, 0]} castShadow={shadowsEnabled} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[5.4, 0.92, 1.45]} />
          <meshStandardMaterial map={textures.flutedWalnut} roughness={0.48} />
        </mesh>
        {/* Waterfall Calacatta Top + Sides */}
        <mesh position={[0, 0.95, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[5.56, 0.08, 1.65]} />
          <meshStandardMaterial map={textures.calacatta} roughness={0.15} />
        </mesh>
        <mesh position={[-2.74, 0.48, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.08, 0.96, 1.65]} />
          <meshStandardMaterial map={textures.calacatta} roughness={0.15} />
        </mesh>
        <mesh position={[2.74, 0.48, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.08, 0.96, 1.65]} />
          <meshStandardMaterial map={textures.calacatta} roughness={0.15} />
        </mesh>

        {/* Brass Faucet & Undermount Sink */}
        <mesh position={[-1.4, 1.0, 0.1]}>
          <boxGeometry args={[0.9, 0.03, 0.55]} />
          <meshStandardMaterial color="#181715" roughness={0.3} metalness={0.5} />
        </mesh>
        <mesh position={[-1.4, 1.22, -0.18]}>
          <cylinderGeometry args={[0.02, 0.02, 0.42, 10]} />
          <meshStandardMaterial color="#cba765" metalness={0.92} roughness={0.2} />
        </mesh>

        {/* 3 Designer Velvet & Brass Bar Stools */}
        {[-1.5, 0, 1.5].map((sx, idx) => (
          <group key={idx} position={[sx, 0, 1.15]}>
            <mesh position={[0, 0.34, 0]}>
              <cylinderGeometry args={[0.025, 0.025, 0.68, 10]} />
              <meshStandardMaterial color="#c9a562" metalness={0.9} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.68, 0]} castShadow={shadowsEnabled}>
              <cylinderGeometry args={[0.24, 0.22, 0.09, 20]} />
              <meshStandardMaterial color="#d9cebe" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.84, 0.16]} castShadow={shadowsEnabled}>
              <boxGeometry args={[0.38, 0.24, 0.08]} />
              <meshStandardMaterial color="#d9cebe" roughness={0.85} />
            </mesh>
          </group>
        ))}

        {/* Linear Designer Brass Island Pendant */}
        <mesh position={[0, 2.95, 0]}>
          <boxGeometry args={[4.2, 0.06, 0.09]} />
          <meshStandardMaterial color="#cfa963" metalness={0.92} roughness={0.2} />
        </mesh>
        <mesh position={[0, 2.9, 0]}>
          <boxGeometry args={[4.0, 0.03, 0.05]} />
          <meshStandardMaterial color="#fff3d6" emissive="#ffd185" emissiveIntensity={2.8} />
        </mesh>
      </group>

      {/* Kitchen Lighting */}
      <pointLight position={[0.2, 3.2, -1.0]} color="#ffdfb3" intensity={2.4} distance={13} decay={2} />
      <pointLight position={[3.5, 2.6, -2.5]} color="#ffd599" intensity={1.3} distance={9} decay={2} />
    </group>
  );
}
