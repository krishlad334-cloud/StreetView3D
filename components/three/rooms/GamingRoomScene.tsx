"use client";

import { useMemo } from "react";
import { getProceduralTexture } from "@/src/lib/three/textures";

interface RoomProps {
  shadowsEnabled: boolean;
}

/**
 * Room 5: Gaming Room
 * Nocturnal acoustic gaming studio with dark geometric wall panels, dual RGB
 * cyan/violet LED strips, curved carbon desk, triple curved monitors, illuminated
 * tempered-glass gaming PC, and ergonomic esports chair.
 */
export function GamingRoomScene({ shadowsEnabled }: RoomProps) {
  const textures = useMemo(
    () => ({
      nero: getProceduralTexture("nero-marquina", 2, 2),
    }),
    []
  );

  return (
    <group position={[10.0, 4.78, -8.2]}>
      {/* Dark Matte Acoustic Floor Mat */}
      <mesh position={[0, 0.02, 0]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[8.8, 0.03, 7.6]} />
        <meshStandardMaterial map={textures.nero} color="#12161d" roughness={0.65} />
      </mesh>

      {/* Rear Acoustic Wall with 3D Geometric Panels & RGB LED Strips */}
      <group position={[0, 2.1, -5.2]}>
        <mesh receiveShadow={shadowsEnabled}>
          <boxGeometry args={[11.2, 4.2, 0.16]} />
          <meshStandardMaterial color="#11151c" roughness={0.8} />
        </mesh>
        {/* 3D Acoustic Hex/Rib Panels */}
        {[-3.6, -1.8, 0, 1.8, 3.6].map((ax, idx) => (
          <mesh key={idx} position={[ax, 0.35, 0.12]} castShadow={shadowsEnabled}>
            <boxGeometry args={[1.35, 2.2, 0.08]} />
            <meshStandardMaterial color="#1d2430" roughness={0.75} />
          </mesh>
        ))}
        {/* Vertical Cyan & Magenta RGB LED Light Strips */}
        {[-4.5, -2.7, -0.9, 0.9, 2.7, 4.5].map((lx, idx) => (
          <mesh key={idx} position={[lx, 0.35, 0.14]}>
            <boxGeometry args={[0.04, 2.8, 0.04]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#38bdf8" : "#c084fc"}
              emissive={idx % 2 === 0 ? "#0ea5e9" : "#a855f7"}
              emissiveIntensity={3.0}
            />
          </mesh>
        ))}
      </group>

      {/* Carbon-Fiber L-Shaped Gaming Workstation Desk */}
      <group position={[0, 0, -2.6]}>
        <mesh position={[0, 0.74, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[4.4, 0.07, 1.15]} />
          <meshStandardMaterial color="#1a1f28" roughness={0.3} metalness={0.45} />
        </mesh>
        {/* Desk Under-Glow RGB Strip */}
        <mesh position={[0, 0.69, 0.56]}>
          <boxGeometry args={[4.3, 0.025, 0.03]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0ea5e9"
            emissiveIntensity={2.8}
          />
        </mesh>
        {/* Steel Desk Legs */}
        {[-1.95, 1.95].map((lx) => (
          <mesh key={lx} position={[lx, 0.36, 0]}>
            <boxGeometry args={[0.08, 0.72, 0.9]} />
            <meshStandardMaterial color="#0d1117" metalness={0.8} roughness={0.3} />
          </mesh>
        ))}

        {/* Triple Ultrawide Gaming Monitors */}
        {/* Center Display */}
        <mesh position={[0, 1.18, -0.22]} castShadow={shadowsEnabled}>
          <boxGeometry args={[1.38, 0.68, 0.05]} />
          <meshStandardMaterial color="#0b0f14" roughness={0.2} />
        </mesh>
        <mesh position={[0, 1.18, -0.19]}>
          <boxGeometry args={[1.3, 0.6, 0.01]} />
          <meshStandardMaterial
            color="#1e3a5f"
            emissive="#38bdf8"
            emissiveIntensity={1.6}
          />
        </mesh>
        {/* Left & Right Angled Wing Monitors */}
        {[
          [-1.22, -0.02, 0.38],
          [1.22, -0.02, -0.38],
        ].map(([mx, mz, rotY], idx) => (
          <group key={idx} position={[mx, 1.18, mz]} rotation={[0, rotY, 0]}>
            <mesh castShadow={shadowsEnabled}>
              <boxGeometry args={[0.98, 0.58, 0.04]} />
              <meshStandardMaterial color="#0b0f14" roughness={0.2} />
            </mesh>
            <mesh position={[0, 0, 0.025]}>
              <boxGeometry args={[0.9, 0.5, 0.01]} />
              <meshStandardMaterial
                color="#311c47"
                emissive="#a855f7"
                emissiveIntensity={1.4}
              />
            </mesh>
          </group>
        ))}

        {/* RGB Mechanical Keyboard & Desk Pad */}
        <mesh position={[0, 0.79, 0.2]}>
          <boxGeometry args={[1.25, 0.01, 0.48]} />
          <meshStandardMaterial color="#141923" roughness={0.9} />
        </mesh>
        <mesh position={[-0.08, 0.81, 0.2]}>
          <boxGeometry args={[0.56, 0.025, 0.2]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#22d3ee"
            emissiveIntensity={1.5}
          />
        </mesh>

        {/* Tempered Glass RGB Gaming PC Tower */}
        <group position={[1.82, 1.08, -0.05]}>
          <mesh castShadow={shadowsEnabled}>
            <boxGeometry args={[0.38, 0.62, 0.56]} />
            <meshStandardMaterial color="#11161f" metalness={0.7} roughness={0.25} />
          </mesh>
          {/* Glowing Liquid Cooling / RGB Fans */}
          <mesh position={[-0.2, 0, 0]}>
            <boxGeometry args={[0.02, 0.5, 0.44]} />
            <meshStandardMaterial
              color="#c084fc"
              emissive="#9333ea"
              emissiveIntensity={2.1}
            />
          </mesh>
        </group>
      </group>

      {/* Ergonomic Esports Gaming Chair */}
      <group position={[0, 0, -0.8]} rotation={[0, Math.PI, 0]}>
        <mesh position={[0, 0.46, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.66, 0.12, 0.64]} />
          <meshStandardMaterial color="#1b222c" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.98, -0.26]} rotation={[-0.1, 0, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.62, 0.96, 0.14]} />
          <meshStandardMaterial color="#1b222c" roughness={0.65} />
        </mesh>
        {/* Copper/Neon Trim Stripe on Chair */}
        <mesh position={[0, 0.98, -0.18]} rotation={[-0.1, 0, 0]}>
          <boxGeometry args={[0.16, 0.82, 0.02]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={1.2} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.44, 12]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Ceiling Futuristic Hexagon / Frame Neon Cove */}
      <mesh position={[0, 3.98, -1.0]}>
        <boxGeometry args={[7.2, 0.05, 5.4]} />
        <meshStandardMaterial color="#a855f7" emissive="#7e22ce" emissiveIntensity={1.5} />
      </mesh>

      <pointLight position={[-1.5, 2.8, -1.8]} color="#38bdf8" intensity={2.2} distance={12} decay={2} />
      <pointLight position={[2.2, 2.8, -1.8]} color="#c084fc" intensity={2.0} distance={12} decay={2} />
    </group>
  );
}
