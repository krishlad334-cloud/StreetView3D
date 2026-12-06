"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

interface DroneModelProps {
  targetPosition: React.MutableRefObject<THREE.Vector3>;
  lookAtTarget: React.MutableRefObject<THREE.Vector3>;
  shadowsEnabled: boolean;
}

const ARM_ANGLES = [
  Math.PI * 0.25,
  Math.PI * 0.75,
  -Math.PI * 0.75,
  -Math.PI * 0.25,
];

export function DroneModel({
  targetPosition,
  lookAtTarget,
  shadowsEnabled,
}: DroneModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const rotorRefs = useRef<(THREE.Group | null)[]>([]);
    const prevPos = useRef(new THREE.Vector3(-1.4, 3.1, 18.6));
  const velocity = useRef(new THREE.Vector3());

  const materials = useMemo(() => {
    const pearlShell = new THREE.MeshStandardMaterial({
      color: "#e2e8f0",
      roughness: 0.22,
      metalness: 0.65,
    });
    const carbon = new THREE.MeshStandardMaterial({
      color: "#1e2630",
      roughness: 0.32,
      metalness: 0.65,
    });
    const copper = new THREE.MeshStandardMaterial({
      color: "#c86d44",
      roughness: 0.22,
      metalness: 0.85,
    });
    const lensGlass = new THREE.MeshPhysicalMaterial({
      color: "#0b1116",
      roughness: 0.05,
      metalness: 0.1,
      clearcoat: 1,
      reflectivity: 1,
    });
    const rotorBlur = new THREE.MeshBasicMaterial({
      color: "#f4b89c",
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const ledCopper = new THREE.MeshStandardMaterial({
      color: "#ff9b6a",
      emissive: "#ff723b",
      emissiveIntensity: 3.5,
    });
    const ledStatus = new THREE.MeshStandardMaterial({
      color: "#93e9ff",
      emissive: "#5ec8e5",
      emissiveIntensity: 2.6,
    });
    return {
      pearlShell,
      carbon,
      copper,
      lensGlass,
      rotorBlur,
      ledCopper,
      ledStatus,
    };
  }, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Smooth spline tracking + lively organic hover breathing so drone always feels alive
    const desired = targetPosition.current.clone();
    desired.y += Math.sin(t * 2.4) * 0.06;
    desired.x += Math.cos(t * 1.3) * 0.04;

    group.position.lerp(desired, 1 - Math.exp(-dt * 9));

    velocity.current
      .subVectors(group.position, prevPos.current)
      .divideScalar(Math.max(dt, 0.001));
    prevPos.current.copy(group.position);

    const forward = new THREE.Vector3()
      .subVectors(lookAtTarget.current, group.position)
      .setY(0);
    if (forward.lengthSq() > 0.0001) {
      forward.normalize();
      const targetYaw = Math.atan2(forward.x, forward.z);
      const currentYaw = group.rotation.y;
      let diff = targetYaw - currentYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      group.rotation.y += diff * (1 - Math.exp(-dt * 8));
    }

    const speed = Math.min(velocity.current.length(), 18);
    const desiredPitch = THREE.MathUtils.clamp(
      speed * 0.018 + Math.sin(t * 1.8) * 0.025,
      -0.18,
      0.24
    );
    const lateral =
      velocity.current.x * Math.cos(group.rotation.y) -
      velocity.current.z * Math.sin(group.rotation.y);
    const desiredRoll = THREE.MathUtils.clamp(
      -lateral * 0.025 + Math.cos(t * 1.5) * 0.025,
      -0.22,
      0.22
    );

    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, desiredPitch, dt * 7);
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, desiredRoll, dt * 7);

    // Fast continuous counter-rotating propellers
    rotorRefs.current.forEach((rotor, idx) => {
      if (!rotor) return;
      const dir = idx % 2 === 0 ? 1 : -1;
      rotor.rotation.y += dir * dt * (44 + speed * 1.4);
    });
  });

  return (
    <group ref={groupRef} position={[-1.4, 3.1, 18.6]} scale={0.96}>
      {/* Main Lower Carbon Body + Pearl Titanium Upper Shell */}
      <mesh material={materials.carbon} castShadow={shadowsEnabled}>
        <boxGeometry args={[0.28, 0.08, 0.44]} />
      </mesh>
      <mesh position={[0, 0.055, -0.01]} material={materials.pearlShell} castShadow={shadowsEnabled}>
        <boxGeometry args={[0.22, 0.04, 0.36]} />
      </mesh>
      <mesh position={[0, 0.08, -0.02]} material={materials.copper}>
        <boxGeometry args={[0.1, 0.012, 0.24]} />
      </mesh>

      {/* Nose Cowling */}
      <mesh
        position={[0, 0.01, 0.23]}
        rotation={[Math.PI / 2, 0, 0]}
        material={materials.pearlShell}
      >
        <cylinderGeometry args={[0.045, 0.095, 0.1, 16]} />
      </mesh>

      {/* 3-Axis Gimbal & Cinema Camera */}
      <group position={[0, -0.08, 0.16]}>
        <mesh material={materials.copper}>
          <boxGeometry args={[0.09, 0.06, 0.06]} />
        </mesh>
        <mesh position={[0, -0.04, 0.03]} material={materials.carbon} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.11, 0.08, 0.12]} />
        </mesh>
        <mesh position={[0, -0.04, 0.095]} rotation={[Math.PI / 2, 0, 0]} material={materials.copper}>
          <cylinderGeometry args={[0.038, 0.038, 0.03, 20]} />
        </mesh>
        <mesh position={[0, -0.04, 0.112]} rotation={[Math.PI / 2, 0, 0]} material={materials.lensGlass}>
          <cylinderGeometry args={[0.031, 0.031, 0.01, 20]} />
        </mesh>
      </group>

      {/* Drone Headlamp illuminating interior details */}
      <pointLight
        position={[0, -0.08, 0.35]}
        color="#ffe8c9"
        intensity={2.2}
        distance={9}
        decay={2}
      />

      {/* Landing Skids */}
      {[-0.12, 0.12].map((xPos, i) => (
        <group key={i} position={[xPos, -0.11, 0]}>
          <mesh material={materials.carbon}>
            <boxGeometry args={[0.016, 0.016, 0.36]} />
          </mesh>
          <mesh position={[0, 0.05, 0.1]} rotation={[0.25, 0, 0]} material={materials.carbon}>
            <boxGeometry args={[0.014, 0.1, 0.014]} />
          </mesh>
          <mesh position={[0, 0.05, -0.1]} rotation={[-0.25, 0, 0]} material={materials.carbon}>
            <boxGeometry args={[0.014, 0.1, 0.014]} />
          </mesh>
        </group>
      ))}

      {/* 4 Diagonal Arms + Motors + Spinning Rotors */}
      {ARM_ANGLES.map((angle, idx) => {
        const armLength = 0.4;
        const tipX = Math.sin(angle) * armLength;
        const tipZ = Math.cos(angle) * armLength;
        const isFront = Math.cos(angle) > 0;

        return (
          <group key={idx}>
            <mesh
              position={[tipX * 0.5, 0.01, tipZ * 0.5]}
              rotation={[0, angle, 0]}
              material={materials.copper}
              castShadow={shadowsEnabled}
            >
              <boxGeometry args={[0.032, 0.022, armLength]} />
            </mesh>

            <group position={[tipX, 0.03, tipZ]}>
              <mesh material={materials.pearlShell} castShadow={shadowsEnabled}>
                <cylinderGeometry args={[0.044, 0.048, 0.048, 18]} />
              </mesh>
              <mesh
                position={[0, -0.026, 0]}
                material={isFront ? materials.ledCopper : materials.ledStatus}
              >
                <sphereGeometry args={[0.016, 10, 10]} />
              </mesh>

              <group
                position={[0, 0.034, 0]}
                ref={(el) => {
                  rotorRefs.current[idx] = el;
                }}
              >
                <mesh material={materials.copper}>
                  <cylinderGeometry args={[0.018, 0.018, 0.016, 12]} />
                </mesh>
                <mesh material={materials.pearlShell}>
                  <boxGeometry args={[0.36, 0.005, 0.03]} />
                </mesh>
                <mesh rotation={[0, Math.PI / 2, 0]} material={materials.pearlShell}>
                  <boxGeometry args={[0.36, 0.005, 0.03]} />
                </mesh>
                <mesh rotation={[-Math.PI / 2, 0, 0]} material={materials.rotorBlur}>
                  <ringGeometry args={[0.04, 0.185, 28]} />
                </mesh>
              </group>
            </group>
          </group>
        );
      })}
    </group>
  );
}
