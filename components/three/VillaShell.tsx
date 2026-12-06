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
      lawn: getProceduralTexture("lawn", 12, 12),
      poolTile: getProceduralTexture("pool-tile", 6, 3),
    };
  }, []);

  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#d9e4e8",
        transparent: true,
        opacity: 0.22,
        roughness: 0.06,
        metalness: 0.12,
        reflectivity: 0.95,
      }),
    []
  );

  const bronzeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#22262d",
        roughness: 0.32,
        metalness: 0.85,
      }),
    []
  );

  const copperMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c86d44",
        roughness: 0.25,
        metalness: 0.88,
      }),
    []
  );

  useFrame((state) => {
    const open = doorOpenProgress.current;
    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.y = THREE.MathUtils.lerp(0, -1.25, open);
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.y = THREE.MathUtils.lerp(0, 1.25, open);
    }
    if (waterRef.current) {
      const mat = waterRef.current.material as THREE.MeshPhysicalMaterial;
      mat.roughness = 0.06 + Math.sin(state.clock.elapsedTime * 1.6) * 0.02;
    }
  });

  return (
    <group>
      {/* Manicured Estate Lawn & Ground Plane */}
      <mesh position={[0, -0.25, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow={shadowsEnabled}>
        <planeGeometry args={[150, 150]} />
        <meshStandardMaterial map={textures.lawn} roughness={0.95} />
      </mesh>

      {/* Architectural Twilight Horizon Sky Backdrop */}
      <mesh position={[0, 18, -60]}>
        <planeGeometry args={[200, 60]} />
        <meshBasicMaterial color="#273346" />
      </mesh>
      <mesh position={[0, 4, -59]}>
        <planeGeometry args={[200, 18]} />
        <meshBasicMaterial color="#4b3c39" transparent opacity={0.5} />
      </mesh>

      {/* Exterior Facade Architectural Uplights */}
      <pointLight position={[-8, 1.5, 12.5]} color="#ffd0a8" intensity={1.9} distance={16} decay={2} />
      <pointLight position={[8, 1.5, 12.5]} color="#ffd0a8" intensity={1.9} distance={16} decay={2} />
      <pointLight position={[0, 6.2, 12.5]} color="#ffdfb8" intensity={1.7} distance={18} decay={2} />

      {/* Travertine Outdoor Terrace Deck & Stepped Villa Plinth */}
      <mesh position={[0, -0.08, 3]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[38, 0.16, 40]} />
        <meshStandardMaterial map={textures.travertine} roughness={0.55} />
      </mesh>

      {/* Infinity Reflecting Pool with Tiled Basin & Underwater Strip Light */}
      <mesh position={[0, -0.02, 18.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[28, 10]} />
        <meshStandardMaterial map={textures.poolTile} roughness={0.35} />
      </mesh>
      <mesh ref={waterRef} position={[0, 0.03, 18.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[27.6, 9.6]} />
        <meshPhysicalMaterial
          color="#1e4959"
          transparent
          opacity={0.78}
          roughness={0.06}
          metalness={0.15}
          clearcoat={1}
          reflectivity={0.95}
        />
      </mesh>
      {/* Underwater Warm-Cyan Pool Perimeter Glow */}
      <mesh position={[0, 0.02, 13.8]}>
        <boxGeometry args={[27.2, 0.04, 0.08]} />
        <meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" emissiveIntensity={1.6} />
      </mesh>

      {/* Stepping Stone Walkway over Pool with Recessed Step LEDs */}
      {[14.5, 16.5, 18.5, 20.5, 22.5].map((z, idx) => (
        <group key={idx} position={[0, 0.05, z]}>
          <mesh receiveShadow={shadowsEnabled}>
            <boxGeometry args={[2.8, 0.08, 1.35]} />
            <meshStandardMaterial map={textures.travertine} roughness={0.48} />
          </mesh>
          <mesh position={[0, -0.02, 0]}>
            <boxGeometry args={[2.6, 0.03, 1.15]} />
            <meshStandardMaterial color="#ffe4b5" emissive="#ffc978" emissiveIntensity={1.4} />
          </mesh>
        </group>
      ))}

      {/* Poolside Teak & Linen Sun Loungers + Outdoor Fire Bowl */}
      {[-9.5, -7.2].map((lx, idx) => (
        <group key={idx} position={[lx, 0.04, 15.2]}>
          <mesh position={[0, 0.18, 0]} castShadow={shadowsEnabled}>
            <boxGeometry args={[0.95, 0.14, 2.2]} />
            <meshStandardMaterial map={textures.oak} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.29, 0.1]}>
            <boxGeometry args={[0.85, 0.09, 1.9]} />
            <meshStandardMaterial color="#f1ede6" roughness={0.85} />
          </mesh>
        </group>
      ))}
      <group position={[8.6, 0.04, 15.2]}>
        <mesh position={[0, 0.25, 0]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.8, 0.55, 0.45, 24]} />
          <meshStandardMaterial color="#2a2d34" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.52, 0]}>
          <sphereGeometry args={[0.24, 12, 12]} />
          <meshStandardMaterial color="#ff9944" emissive="#ff6b2b" emissiveIntensity={2.8} />
        </mesh>
      </group>

      {/* Layered Architectural Courtyard Trees in Stone Planters */}
      {[
        [-14.5, 14.5],
        [14.5, 14.5],
        [-15.5, 22],
        [15.5, 22],
      ].map(([x, z], idx) => (
        <group key={idx} position={[x, 0, z]}>
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[2.2, 0.8, 2.2]} />
            <meshStandardMaterial map={textures.travertine} roughness={0.65} />
          </mesh>
          {/* Tapered Organic Trunk */}
          <mesh position={[0, 1.8, 0]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.1, 0.18, 2.6, 10]} />
            <meshStandardMaterial color="#4a3728" roughness={0.85} />
          </mesh>
          {/* Layered Olive/Cypress Foliage Clusters */}
          {[
            [0, 3.4, 0, 1.05],
            [-0.45, 3.0, 0.3, 0.72],
            [0.45, 3.1, -0.25, 0.78],
            [0, 4.1, 0, 0.68],
          ].map(([fx, fy, fz, rad], fIdx) => (
            <mesh key={fIdx} position={[fx, fy, fz]} castShadow={shadowsEnabled}>
              <sphereGeometry args={[rad, 12, 12]} />
              <meshStandardMaterial color={fIdx % 2 === 0 ? "#2c3d29" : "#354a31"} roughness={0.88} />
            </mesh>
          ))}
        </group>
      ))}

      {/* GROUND FLOOR ENVELOPE (y = 0 to 4.4, z: -14..10) */}
      <mesh position={[0.5, -0.01, -2.0]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[31, 0.04, 24]} />
        <meshStandardMaterial map={textures.calacatta} roughness={0.18} metalness={0.08} />
      </mesh>
      <mesh position={[0.5, 4.5, -14]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[31, 9.2, 0.4]} />
        <meshStandardMaterial map={textures.plaster} roughness={0.65} />
      </mesh>

      {/* West Exterior Wall (x = -15) */}
      <mesh position={[-15, 2.2, -7.5]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[0.4, 4.4, 13]} />
        <meshStandardMaterial map={textures.travertine} roughness={0.55} />
      </mesh>
      <mesh position={[-15, 2.2, 4]} material={glassMat}>
        <boxGeometry args={[0.1, 4.2, 10]} />
      </mesh>
      <mesh position={[-15, 6.9, -6]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[0.4, 4.6, 16]} />
        <meshStandardMaterial map={textures.travertine} roughness={0.55} />
      </mesh>
      <mesh position={[-15, 6.9, 6]} material={glassMat}>
        <boxGeometry args={[0.1, 4.4, 8]} />
      </mesh>

      {/* East Exterior Wall (x = 16) */}
      <mesh position={[16, 4.5, -2.0]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[0.4, 9.2, 24]} />
        <meshStandardMaterial map={textures.travertine} roughness={0.55} />
      </mesh>

      {/* Front Glass Curtain Wall (z = 10) with Wide Open Pivot Entrance */}
      <mesh position={[-8.8, 2.2, 10]} material={glassMat}>
        <boxGeometry args={[12.2, 4.2, 0.1]} />
      </mesh>
      <mesh position={[9.3, 2.2, 10]} material={glassMat}>
        <boxGeometry args={[13.2, 4.2, 0.1]} />
      </mesh>
      {/* Architectural Bronze Mullions & Horizontal Transoms */}
      {[-14.8, -10.5, -6.5, -2.6, 2.6, 7.0, 11.5, 15.8].map((xPos, i) => (
        <mesh key={i} position={[xPos, 2.2, 10]} material={bronzeMat}>
          <boxGeometry args={[0.16, 4.4, 0.22]} />
        </mesh>
      ))}
      <mesh position={[0.5, 4.35, 10]} material={bronzeMat}>
        <boxGeometry args={[31.2, 0.16, 0.24]} />
      </mesh>

      {/* Animated Grand Pivot Entrance Doors */}
      <group ref={leftDoorRef} position={[-2.5, 2.1, 10]}>
        <mesh position={[1.22, 0, 0]} material={glassMat}>
          <boxGeometry args={[2.4, 4.1, 0.08]} />
        </mesh>
        <mesh position={[0.04, 0, 0]} material={bronzeMat}>
          <boxGeometry args={[0.08, 4.1, 0.12]} />
        </mesh>
        <mesh position={[2.2, 0, 0.08]} material={copperMat}>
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
        <mesh position={[-2.2, 0, 0.08]} material={copperMat}>
          <cylinderGeometry args={[0.02, 0.02, 1.4, 10]} />
        </mesh>
      </group>

      {/* Ground Floor Divider Stubs */}
      <mesh position={[2.6, 2.2, -11.5]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[0.25, 4.4, 5.0]} />
        <meshStandardMaterial map={textures.plaster} roughness={0.68} />
      </mesh>
      <mesh position={[2.6, 2.2, 8.2]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[0.25, 4.4, 3.5]} />
        <meshStandardMaterial map={textures.plaster} roughness={0.68} />
      </mesh>

      {/* UPPER FLOOR SLABS */}
      <mesh position={[-9.0, 4.6, -2.5]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[12.2, 0.36, 22.8]} />
        <meshStandardMaterial map={textures.oak} roughness={0.42} />
      </mesh>
      <mesh position={[9.5, 4.6, -2.0]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[13.0, 0.36, 24.0]} />
        <meshStandardMaterial map={textures.calacatta} roughness={0.22} />
      </mesh>
      <mesh position={[0.2, 4.6, 1.2]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[6.4, 0.36, 4.2]} />
        <meshStandardMaterial map={textures.calacatta} roughness={0.22} />
      </mesh>

      {/* Cantilevered Exterior Architectural Fascia & Warm Cedar Soffit + Downlights */}
      <mesh position={[0.5, 4.6, 11.2]} castShadow={shadowsEnabled}>
        <boxGeometry args={[32, 0.38, 2.6]} />
        <meshStandardMaterial map={textures.travertine} roughness={0.5} />
      </mesh>
      <mesh position={[0.5, 4.38, 11.2]}>
        <boxGeometry args={[31.8, 0.04, 2.4]} />
        <meshStandardMaterial map={textures.oak} roughness={0.45} />
      </mesh>
      {[-12, -6, 0, 6, 12].map((dx) => (
        <mesh key={dx} position={[dx, 4.35, 11.2]}>
          <cylinderGeometry args={[0.14, 0.14, 0.03, 14]} />
          <meshStandardMaterial color="#fff3d9" emissive="#ffd084" emissiveIntensity={2.6} />
        </mesh>
      ))}

      {/* Layered Architectural Roof Canopy + Wooden Pergola Louvers + Soffit Glow */}
      <mesh position={[0.5, 9.15, -1.4]} castShadow={shadowsEnabled}>
        <boxGeometry args={[33, 0.34, 27]} />
        <meshStandardMaterial color="#1f242c" roughness={0.55} />
      </mesh>
      <mesh position={[0.5, 9.38, -1.4]}>
        <boxGeometry args={[30.5, 0.16, 24.5]} />
        <meshStandardMaterial map={textures.travertine} roughness={0.6} />
      </mesh>
      <mesh position={[0.5, 8.95, 10.8]}>
        <boxGeometry args={[31, 0.06, 3.0]} />
        <meshStandardMaterial map={textures.oak} roughness={0.45} />
      </mesh>
      {/* Timber Pergola Slats along Front Overhang */}
      {Array.from({ length: 16 }).map((_, sIdx) => (
        <mesh key={sIdx} position={[-13.5 + sIdx * 1.85, 9.0, 11.4]}>
          <boxGeometry args={[0.14, 0.14, 2.2]} />
          <meshStandardMaterial color="#6e4b30" roughness={0.5} />
        </mesh>
      ))}

      {/* Upper Front Terrace Glazing + Glass Guardrail with Brushed Steel Stanchions */}
      <mesh position={[-9.0, 6.8, 10]} material={glassMat}>
        <boxGeometry args={[12.0, 4.2, 0.1]} />
      </mesh>
      <mesh position={[10.8, 6.8, 10]} material={glassMat}>
        <boxGeometry args={[10.4, 4.2, 0.1]} />
      </mesh>
      <mesh position={[0.5, 5.25, 12.4]} material={glassMat}>
        <boxGeometry args={[31.5, 1.0, 0.06]} />
      </mesh>
      <mesh position={[0.5, 5.76, 12.4]} material={bronzeMat}>
        <boxGeometry args={[31.6, 0.06, 0.1]} />
      </mesh>

      {/* SCULPTURAL FLOATING STAIRCASE */}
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
        <mesh position={[1.3, 2.7, -4.4]} rotation={[0.72, 0, 0]} material={glassMat}>
          <boxGeometry args={[0.05, 1.1, 6.4]} />
        </mesh>
      </group>
    </group>
  );
}
