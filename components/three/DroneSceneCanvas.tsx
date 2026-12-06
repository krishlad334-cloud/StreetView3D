"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { DevicePerformanceProfile } from "@/hooks/useDevicePerformance";
import { sampleFlightPath } from "@/src/lib/three/flightPath";
import { DroneModel } from "./DroneModel";
import { VillaShell } from "./VillaShell";
import { BedroomScene } from "./rooms/BedroomScene";
import { DiningAreaScene } from "./rooms/DiningAreaScene";
import { DrawingRoomScene } from "./rooms/DrawingRoomScene";
import { GamingRoomScene } from "./rooms/GamingRoomScene";
import { HomeOfficeScene } from "./rooms/HomeOfficeScene";
import { LivingRoomScene } from "./rooms/LivingRoomScene";
import { ModularKitchenScene } from "./rooms/ModularKitchenScene";

interface DroneSceneCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeStageIdx: number;
  performance: DevicePerformanceProfile;
  onFirstFrame?: () => void;
}

function ProceduralEnvironment() {
  const { gl } = useThree();

  const envMap = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const target = pmrem.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    pmrem.dispose();
    return target.texture;
  }, [gl]);

  useEffect(() => {
    return () => {
      envMap.dispose();
    };
  }, [envMap]);

  return <primitive object={envMap} attach="environment" />;
}

function AmbientMotes({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 30 - 15;
      arr[i * 3 + 1] = (((Math.sin(i * 78.233) * 19341.123) % 1) + 1) * 4.2 + 0.5;
      arr[i * 3 + 2] = ((Math.cos(i * 39.425) * 28411.71) % 1) * 26 - 4;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.012;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#f5d0b5"
        size={0.04}
        transparent
        opacity={0.32}
        sizeAttenuation
      />
    </points>
  );
}

function FlightRig({
  scrollProgressRef,
  activeStageIdx,
  performance: { shadowsEnabled, particleCount },
  onFirstFrame,
}: DroneSceneCanvasProps) {
  const { camera } = useThree();
  const droneTargetRef = useRef(new THREE.Vector3(-1.4, 3.1, 18.6));
  const lookAtRef = useRef(new THREE.Vector3(-0.78, 2.95, 12.18));
  const doorOpenRef = useRef(0);
  const smoothedLookAt = useRef(new THREE.Vector3(-0.78, 2.95, 12.18));
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const fogRef = useRef<THREE.FogExp2>(null);
  const signaledReady = useRef(false);

  useFrame((state, delta) => {
    if (!signaledReady.current) {
      signaledReady.current = true;
      onFirstFrame?.();
    }

    const dt = Math.min(delta, 0.05);
    const sample = sampleFlightPath(scrollProgressRef.current);

    droneTargetRef.current.copy(sample.dronePosition);
    lookAtRef.current.copy(sample.lookAtTarget);
    doorOpenRef.current = THREE.MathUtils.lerp(
      doorOpenRef.current,
      sample.doorOpenProgress,
      1 - Math.exp(-dt * 7)
    );

    const camGoal = sample.cameraPosition.clone();
    if (scrollProgressRef.current < 0.015) {
      camGoal.x += Math.sin(state.clock.elapsedTime * 0.45) * 0.35;
      camGoal.y += Math.cos(state.clock.elapsedTime * 0.38) * 0.1;
    }

    camera.position.lerp(camGoal, 1 - Math.exp(-dt * 6.5));
    smoothedLookAt.current.lerp(sample.lookAtTarget, 1 - Math.exp(-dt * 7.5));
    camera.lookAt(smoothedLookAt.current);

    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(
        ambientLightRef.current.intensity,
        sample.ambientWarmth,
        dt * 4
      );
    }

    if (fogRef.current) {
      fogRef.current.density = THREE.MathUtils.lerp(
        fogRef.current.density,
        sample.fogDensity,
        dt * 4
      );
    }
  });

  const showLiving = activeStageIdx <= 3;
  const showDrawing = activeStageIdx >= 1 && activeStageIdx <= 4;
  const showKitchen = activeStageIdx >= 2 && activeStageIdx <= 5;
  const showDining = activeStageIdx >= 3 && activeStageIdx <= 6;
  const showBedroom = activeStageIdx >= 4;
  const showGaming = activeStageIdx >= 5;
  const showOffice = activeStageIdx >= 5;

  return (
    <>
      <color attach="background" args={["#1b2330"]} />
      <fogExp2 ref={fogRef} attach="fog" args={["#1b2330", 0.0065]} />

      <ProceduralEnvironment />

      <ambientLight ref={ambientLightRef} intensity={0.85} color="#fff3e2" />
      <hemisphereLight args={["#ffe8cc", "#334155", 0.85]} />
      <directionalLight
        position={[18, 28, 24]}
        intensity={2.2}
        color="#ffe2bd"
        castShadow={shadowsEnabled}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={80}
        shadow-camera-left={-24}
        shadow-camera-right={24}
        shadow-camera-top={24}
        shadow-camera-bottom={-24}
      />
      <directionalLight position={[-16, 14, 18]} intensity={0.75} color="#cbd5e1" />

      <AmbientMotes count={particleCount} />

      <VillaShell doorOpenProgress={doorOpenRef} shadowsEnabled={shadowsEnabled} />

      <DroneModel
        targetPosition={droneTargetRef}
        lookAtTarget={lookAtRef}
        shadowsEnabled={shadowsEnabled}
      />

      {showLiving && <LivingRoomScene shadowsEnabled={shadowsEnabled} />}
      {showDrawing && <DrawingRoomScene shadowsEnabled={shadowsEnabled} />}
      {showKitchen && <ModularKitchenScene shadowsEnabled={shadowsEnabled} />}
      {showDining && <DiningAreaScene shadowsEnabled={shadowsEnabled} />}
      {showBedroom && <BedroomScene shadowsEnabled={shadowsEnabled} />}
      {showGaming && <GamingRoomScene shadowsEnabled={shadowsEnabled} />}
      {showOffice && <HomeOfficeScene shadowsEnabled={shadowsEnabled} />}
    </>
  );
}

export default function DroneSceneCanvas({
  scrollProgressRef,
  activeStageIdx,
  performance,
  onFirstFrame,
}: DroneSceneCanvasProps) {
  const { shadowsEnabled, dpr, isMobile } = performance;

  return (
    <div className="relative h-full w-full">
      <Canvas
        shadows={shadowsEnabled}
        dpr={dpr}
        camera={{ position: [-1.05, 3.25, 21.5], fov: 46, near: 0.1, far: 180 }}
        gl={{
          antialias: !isMobile,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <FlightRig
          scrollProgressRef={scrollProgressRef}
          activeStageIdx={activeStageIdx}
          performance={performance}
          onFirstFrame={onFirstFrame}
        />
      </Canvas>
    </div>
  );
}
