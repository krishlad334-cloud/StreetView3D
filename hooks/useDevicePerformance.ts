"use client";

import { useEffect, useState } from "react";

export interface DevicePerformanceProfile {
  isMobile: boolean;
  isLowPower: boolean;
  prefersReducedMotion: boolean;
  dpr: [number, number];
  shadowsEnabled: boolean;
  particleCount: number;
}

export function useDevicePerformance(): DevicePerformanceProfile {
  const [profile, setProfile] = useState<DevicePerformanceProfile>({
    isMobile: false,
    isLowPower: false,
    prefersReducedMotion: false,
    dpr: [1, 1.75],
    shadowsEnabled: true,
    particleCount: 120,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const computeProfile = () => {
      const width = window.innerWidth;
      const isMobile = width < 768;
      const cores = navigator.hardwareConcurrency || 4;
      const deviceMem = (navigator as Navigator & { deviceMemory?: number })
        .deviceMemory;
      const isLowPower =
        isMobile || cores <= 4 || (typeof deviceMem === "number" && deviceMem <= 4);
      const prefersReducedMotion = motionQuery.matches;

      setProfile({
        isMobile,
        isLowPower,
        prefersReducedMotion,
        dpr: isMobile ? [1, 1.25] : isLowPower ? [1, 1.5] : [1, 2],
        shadowsEnabled: !isMobile,
        particleCount: isMobile ? 35 : isLowPower ? 65 : 130,
      });
    };

    computeProfile();
    window.addEventListener("resize", computeProfile);
    motionQuery.addEventListener("change", computeProfile);

    return () => {
      window.removeEventListener("resize", computeProfile);
      motionQuery.removeEventListener("change", computeProfile);
    };
  }, []);

  return profile;
}
