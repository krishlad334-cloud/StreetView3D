"use client";

import { useMemo } from "react";
import { getProceduralTexture } from "@/src/lib/three/textures";

interface RoomProps {
  shadowsEnabled: boolean;
}

/**
 * Room 7: Home Office / Study Room
 * Minimal luxury executive study with smoked-oak workstation desk, architectural
 * backlit bookshelves, travertine wall panels, lounge chair, and linear lighting.
 */
export function HomeOfficeScene({ shadowsEnabled }: RoomProps) {
  const textures = useMemo(
    () => ({
      oak: getProceduralTexture("oak-floor", 3, 2),
      flutedWalnut: getProceduralTexture("fluted-walnut", 3, 1),
      travertine: getProceduralTexture("travertine", 2, 2),
      calacatta: getProceduralTexture("calacatta", 2, 2),
    }),
    []
  );

  return (
    <group position={[10.0, 4.78, 5.2]}>
      {/* Warm Woven Neutral Studio Rug */}
      <mesh position={[0, 0.02, 0]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[7.4, 0.03, 6.0]} />
        <meshStandardMaterial color="#d8dde4" roughness={0.94} />
      </mesh>

      {/* Floor-to-Ceiling Backlit Architectural Bookshelves (East Wall) */}
      <group position={[5.15, 2.1, 0]}>
        <mesh receiveShadow={shadowsEnabled}>
          <boxGeometry args={[0.7, 4.2, 7.6]} />
          <meshStandardMaterial color="#3c2a1c" roughness={0.48} />
        </mesh>
        {/* Warm Backlit Shelf Bays */}
        {[-2.4, 0, 2.4].map((bz, idx) => (
          <group key={idx} position={[-0.25, 0, bz]}>
            {[-1.2, -0.35, 0.5, 1.35].map((sy, sIdx) => (
              <group key={sIdx} position={[0, sy, 0]}>
                <mesh>
                  <boxGeometry args={[0.4, 0.04, 2.0]} />
                  <meshStandardMaterial
                    color="#ffe3ba"
                    emissive="#ffc978"
                    emissiveIntensity={1.35}
                  />
                </mesh>
                {/* Curated Architectural Books & Sculptures */}
                <mesh position={[0, 0.16, -0.45]}>
                  <boxGeometry args={[0.24, 0.28, 0.42]} />
                  <meshStandardMaterial color="#1f2937" roughness={0.6} />
                </mesh>
                <mesh position={[0, 0.14, 0.35]}>
                  <cylinderGeometry args={[0.09, 0.11, 0.24, 14]} />
                  <meshStandardMaterial color="#B89772" metalness={0.75} roughness={0.28} />
                </mesh>
              </group>
            ))}
          </group>
        ))}
      </group>

      {/* Executive Workstation Desk & Ultrawide Studio Display */}
      <group position={[-0.6, 0, -0.4]}>
        {/* Smoked Oak Desktop & Brass Inlay */}
        <mesh position={[0, 0.76, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[3.2, 0.08, 1.35]} />
          <meshStandardMaterial map={textures.oak} color="#583c26" roughness={0.42} />
        </mesh>
        {/* Sculpted Travertine Monolith Pedestal Legs */}
        {[-1.15, 1.15].map((dx) => (
          <mesh key={dx} position={[dx, 0.37, 0]} castShadow={shadowsEnabled}>
            <boxGeometry args={[0.42, 0.74, 1.05]} />
            <meshStandardMaterial map={textures.travertine} roughness={0.45} />
          </mesh>
        ))}
        {/* Curved Studio Display */}
        <mesh position={[0, 1.16, -0.28]} castShadow={shadowsEnabled}>
          <boxGeometry args={[1.35, 0.62, 0.04]} />
          <meshStandardMaterial color="#11161d" roughness={0.2} metalness={0.7} />
        </mesh>
        <mesh position={[0, 1.16, -0.25]}>
          <boxGeometry args={[1.28, 0.55, 0.01]} />
          <meshStandardMaterial
            color="#e2e8f0"
            emissive="#f8fafc"
            emissiveIntensity={0.65}
          />
        </mesh>
        {/* Burnished Copper Architectural Desk Lamp */}
        <mesh position={[-1.1, 0.98, -0.25]}>
          <cylinderGeometry args={[0.02, 0.03, 0.42, 10]} />
          <meshStandardMaterial color="#B89772" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[-1.02, 1.2, -0.25]}>
          <boxGeometry args={[0.32, 0.03, 0.08]} />
          <meshStandardMaterial
            color="#ffe5be"
            emissive="#ffd085"
            emissiveIntensity={2.2}
          />
        </mesh>
      </group>

      {/* Executive Saddle-Leather Task Chair */}
      <group position={[-0.6, 0, -1.65]}>
        <mesh position={[0, 0.48, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.66, 0.1, 0.62]} />
          <meshStandardMaterial color="#734b30" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.92, -0.26]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.62, 0.76, 0.1]} />
          <meshStandardMaterial color="#734b30" roughness={0.6} />
        </mesh>
      </group>

      {/* Reading Corner Armchair & Calacatta Side Table */}
      <group position={[-2.8, 0, 2.2]} rotation={[0, 0.7, 0]}>
        <mesh position={[0, 0.28, 0]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.48, 0.42, 0.34, 24]} />
          <meshStandardMaterial color="#dfe4ea" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.58, -0.26]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.84, 0.46, 0.2]} />
          <meshStandardMaterial color="#d4dae2" roughness={0.88} />
        </mesh>
        <mesh position={[0.92, 0.26, 0.2]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.32, 0.32, 0.52, 22]} />
          <meshStandardMaterial map={textures.calacatta} roughness={0.18} />
        </mesh>
      </group>

      {/* Linear Architectural Pendant Over Executive Desk */}
      <mesh position={[-0.6, 3.05, -0.4]}>
        <boxGeometry args={[2.8, 0.05, 0.08]} />
        <meshStandardMaterial color="#B89772" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-0.6, 3.01, -0.4]}>
        <boxGeometry args={[2.6, 0.025, 0.04]} />
        <meshStandardMaterial color="#fff3d6" emissive="#ffd185" emissiveIntensity={2.5} />
      </mesh>

      <pointLight position={[-0.5, 3.1, 0]} color="#ffe2ba" intensity={2.3} distance={13} decay={2} />
      <pointLight position={[3.6, 2.5, 0]} color="#ffd599" intensity={1.4} distance={9} decay={2} />
    </group>
  );
}
