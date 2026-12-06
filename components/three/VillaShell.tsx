"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { getProceduralTexture } from "@/src/lib/three/textures";

interface VillaShellProps {
  doorOpenProgress: React.MutableRefObject<number>;
  shadowsEnabled: boolean;
}

export function VillaShell({ doorOpenProgress, shadowsEnabled }: VillaShellProps) {
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const waterRef = useRef<THREE.Mesh>(null);

  const textures = useMemo(() => {
    return {
      travertine: getProceduralTexture("travertine", 6, 4),
      calacatta: getProceduralTexture("calacatta", 4, 3),
      oak: getProceduralTexture("oak-floor", 4, 4),
      plaster: getProceduralTexture("venetian-plaster", 3, 2),
    };
  }, []);

  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#d9e4e8",
        transparent: true,
        opacity: 0.24,
        roughness: 0.08,
        metalness: 0.1,
        reflectivity: 0.9,
      }),
    []
  );

  const bronzeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#2b2621",
        roughness: 0.35,
        metalness: 0.85,
      }),
    []
  );

  const brassMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c8a464",
        roughness: 0.25,
        metalness: 0.9,
      }),
    []
  );

  useFrame((state) => {
    const open = doorOpenProgress.current;
    // Pivot doors swing inward smoothly as drone approaches
    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.y = THREE.MathUtils.lerp(0, -1.25, open);
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.y = THREE.MathUtils.lerp(0, 1.25, open);
    }
    if (waterRef.current) {
      const mat = waterRef.current.material as THREE.MeshStandardMaterial;
      mat.roughness = 0.08 + Math.sin(state.clock.elapsedTime * 1.4) * 0.02;
    }
  });

  return (
    <group>
      {/* Evening Architectural Landscape Ground */}
      <mesh position={[0, -0.25, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow={shadowsEnabled}>
        <planeGeometry args={[140, 140]} />
        <meshStandardMaterial color="#1a212c" roughness={0.95} />
      </mesh>

      {/* Architectural Twilight Horizon Glow Backdrop */}
      <mesh position={[0, 18, -55]}>
        <planeGeometry args={[180, 55]} />
        <meshBasicMaterial color="#273244" />
      </mesh>
      <mesh position={[0, 4, -54]}>
        <planeGeometry args={[180, 16]} />
        <meshBasicMaterial color="#423635" transparent opacity={0.55} />
      </mesh>

      {/* Exterior Facade Architectural Uplights */}
      <pointLight position={[-8, 1.5, 12.5]} color="#ffcaa0" intensity={1.8} distance={16} decay={2} />
      <pointLight position={[8, 1.5, 12.5]} color="#ffcaa0" intensity={1.8} distance={16} decay={2} />
      <pointLight position={[0, 6.2, 12.5]} color="#ffd8b8" intensity={1.6} distance={18} decay={2} />

      {/* Travertine Outdoor Deck & Villa Plinth */}
      <mesh position={[0, -0.08, 4]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[38, 0.16, 36]} />
        <meshStandardMaterial map={textures.travertine} roughness={0.65} />
      </mesh>

      {/* Infinity Reflecting Pool in front of Villa */}
      <mesh ref={waterRef} position={[0, 0.02, 18.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[28, 10]} />
        <meshStandardMaterial
          color="#13252c"
          roughness={0.08}
          metalness={0.85}
        />
      </mesh>
      {/* Stepping Stone Walkway over Pool */}
      {[14.5, 16.5, 18.5, 20.5, 22.5].map((z, idx) => (
        <mesh key={idx} position={[0, 0.05, z]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[2.6, 0.06, 1.35]} />
          <meshStandardMaterial map={textures.travertine} roughness={0.55} />
        </mesh>
      ))}

      {/* Architectural Courtyard Planters & Minimalist Cypress Trees */}
      {[
        [-14, 15],
        [14, 15],
        [-15, 22],
        [15, 22],
      ].map(([x, z], idx) => (
        <group key={idx} position={[x, 0, z]}>
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[2.2, 0.8, 2.2]} />
            <meshStandardMaterial map={textures.travertine} roughness={0.7} />
          </mesh>
          <mesh position={[0, 3.2, 0]} castShadow={shadowsEnabled}>
            <coneGeometry args={[0.75, 4.8, 10]} />
            <meshStandardMaterial color="#243022" roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* GROUND FLOOR ENVELOPE (y = 0 to 4.4, extended z: -14..10) */}
      {/* Ground Floor Slab */}
      <mesh position={[0.5, -0.01, -2.0]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[31, 0.04, 24]} />
        <meshStandardMaterial map={textures.calacatta} roughness={0.22} metalness={0.08} />
      </mesh>

      {/* Rear Villa Wall (z = -14) */}
      <mesh position={[0.5, 4.5, -14]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[31, 9.2, 0.4]} />
        <meshStandardMaterial map={textures.plaster} roughness={0.7} />
      </mesh>

      {/* West Exterior Wall (x = -15) with Large Living, Drawing & Bedroom Windows */}
      <mesh position={[-15, 2.2, -7.5]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[0.4, 4.4, 13]} />
        <meshStandardMaterial map={textures.travertine} roughness={0.65} />
      </mesh>
      <mesh position={[-15, 2.2, 4]} material={glassMat}>
        <boxGeometry args={[0.1, 4.2, 10]} />
      </mesh>
      <mesh position={[-15, 6.9, -6]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[0.4, 4.6, 16]} />
        <meshStandardMaterial map={textures.travertine} roughness={0.65} />
      </mesh>
      <mesh position={[-15, 6.9, 6]} material={glassMat}>
        <boxGeometry args={[0.1, 4.4, 8]} />
      </mesh>

      {/* East Exterior Wall (x = 16) */}
      <mesh position={[16, 4.5, -2.0]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[0.4, 9.2, 24]} />
        <meshStandardMaterial map={textures.travertine} roughness={0.65} />
      </mesh>

      {/* Front Glass Curtain Wall (z = 10) with Wide Open Pivot Entrance (x in -2.6..2.6) */}
      <mesh position={[-8.8, 2.2, 10]} material={glassMat}>
        <boxGeometry args={[12.2, 4.2, 0.1]} />
      </mesh>
      <mesh position={[9.3, 2.2, 10]} material={glassMat}>
        <boxGeometry args={[13.2, 4.2, 0.1]} />
      </mesh>
      {/* Mullions */}
      {[-14.8, -10.5, -6.5, -2.6, 2.6, 7.0, 11.5, 15.8].map((xPos, i) => (
        <mesh key={i} position={[xPos, 2.2, 10]} material={bronzeMat}>
          <boxGeometry args={[0.14, 4.4, 0.18]} />
        </mesh>
      ))}

      {/* Animated Grand Pivot Entrance Doors */}
      <group ref={leftDoorRef} position={[-2.5, 2.1, 10]}>
        <mesh position={[1.22, 0, 0]} material={glassMat}>
          <boxGeometry args={[2.4, 4.1, 0.08]} />
        </mesh>
        <mesh position={[0.04, 0, 0]} material={bronzeMat}>
          <boxGeometry args={[0.08, 4.1, 0.12]} />
        </mesh>
        <mesh position={[2.2, 0, 0.08]} material={brassMat}>
          <cylinderGeometry args={[0.02, 0.02, 1.4, 10]} />
        </mesh>
      </group>
      <group ref={rightDoorRef} position={[2.5, 2.1, 10]}>
        <mesh position={[-1.22, 0, 0]} material={glassMat}>
          <boxGeometry args={[2.4, 4.1, 0.08]} />
        </mesh>
        <mesh position={[-0.04, 0, 0]} material={bronzeMat}>
          <boxGeometry args={[0.08, 4.1, 0.12]} />
        </mesh>
        <mesh position={[-2.2, 0, 0.08]} material={brassMat}>
          <cylinderGeometry args={[0.02, 0.02, 1.4, 10]} />
        </mesh>
      </group>

      {/* Architectural Partition Walls (leaving generous open portals for drone flight) */}
      {/* GF divider x=2.6 between Living and Kitchen/Dining: only back-edge and front stub */}
      <mesh position={[2.6, 2.2, -8.5]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[0.25, 4.4, 3.0]} />
        <meshStandardMaterial map={textures.plaster} roughness={0.7} />
      </mesh>
      <mesh position={[2.6, 2.2, 8.2]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[0.25, 4.4, 3.5]} />
        <meshStandardMaterial map={textures.plaster} roughness={0.7} />
      </mesh>

      {/* UPPER FLOOR SLAB (y = 4.6) — deliberately leaves stairwell void (x:-2.5..3, z:-8.5..-1)
          and double-height living atrium (x:-4..2.6, z:3.5..9.8) OPEN! */}
      {/* Upper West Wing Floor (Bedroom) */}
      <mesh position={[-9.0, 4.6, -2.5]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[12.2, 0.36, 22.8]} />
        <meshStandardMaterial map={textures.oak} roughness={0.45} />
      </mesh>
      {/* Upper East Wing Floor (Gaming Room + Home Office) */}
      <mesh position={[9.5, 4.6, -2.0]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[13.0, 0.36, 24.0]} />
        <meshStandardMaterial map={textures.calacatta} roughness={0.28} />
      </mesh>
      {/* Upper Gallery Bridge connecting West & East */}
      <mesh position={[0.2, 4.6, 1.2]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[6.4, 0.36, 4.2]} />
        <meshStandardMaterial map={textures.calacatta} roughness={0.25} />
      </mesh>

      {/* Cantilevered Exterior Architectural Fascia & Balconies */}
      <mesh position={[0.5, 4.6, 11.2]} castShadow={shadowsEnabled}>
        <boxGeometry args={[32, 0.38, 2.6]} />
        <meshStandardMaterial map={textures.travertine} roughness={0.55} />
      </mesh>
      {/* Roof Cantilever Canopy (y = 9.1) */}
      <mesh position={[0.5, 9.15, -1.4]} castShadow={shadowsEnabled}>
        <boxGeometry args={[33, 0.42, 27]} />
        <meshStandardMaterial color="#25221f" roughness={0.6} />
      </mesh>
      {/* Warm Cedar Soffit under Roof Canopy */}
      <mesh position={[0.5, 8.92, 10.6]}>
        <boxGeometry args={[31, 0.06, 3.0]} />
        <meshStandardMaterial color="#7b5839" roughness={0.5} />
      </mesh>

      {/* Upper Front Terrace Glazing (open center x in -2.5..5.5 for drone exit!) */}
      <mesh position={[-9.0, 6.8, 10]} material={glassMat}>
        <boxGeometry args={[12.0, 4.2, 0.1]} />
      </mesh>
      <mesh position={[10.8, 6.8, 10]} material={glassMat}>
        <boxGeometry args={[10.4, 4.2, 0.1]} />
      </mesh>
      {/* Glass Balcony Guardrail along front terrace edge */}
      <mesh position={[0.5, 5.25, 12.4]} material={glassMat}>
        <boxGeometry args={[31.5, 1.0, 0.06]} />
      </mesh>

      {/* SCULPTURAL FLOATING STAIRCASE (Atrium: x in -1.5..2.5, z in -7..-2) */}
      <group>
        {Array.from({ length: 14 }).map((_, i) => {
          const progress = i / 13;
          const stepY = 0.35 + progress * 4.25;
          const stepZ = -2.2 - progress * 4.4;
          const stepX = 1.1 - progress * 1.4;
          return (
            <mesh
              key={i}
              position={[stepX, stepY, stepZ]}
              castShadow={shadowsEnabled}
              receiveShadow={shadowsEnabled}
            >
              <boxGeometry args={[1.65, 0.1, 0.42]} />
              <meshStandardMaterial map={textures.oak} roughness={0.4} />
            </mesh>
          );
        })}
        {/* Staircase Glass Balustrade */}
        <mesh position={[1.3, 2.7, -4.4]} rotation={[0.72, 0, 0]} material={glassMat}>
          <boxGeometry args={[0.05, 1.1, 6.4]} />
        </mesh>
      </group>
    </group>
  );
}
