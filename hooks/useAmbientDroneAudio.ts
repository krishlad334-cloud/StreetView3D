"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Generates a gentle ambient architectural drone soundscape using Web Audio API
 * (no external audio assets required; respects browser autoplay policy).
 */
export function useAmbientDroneAudio() {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  const startAudio = useCallback(() => {
    if (typeof window === "undefined") return;
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);

      // Soft warm harmonic pad + low subtle drone hum
      const freqs = [110, 164.81, 220];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;
        filter.type = "lowpass";
        filter.frequency.value = idx === 0 ? 220 : 380;
        gain.gain.value = idx === 0 ? 0.16 : 0.05;

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(master);
        osc.start();
      });

      ctxRef.current = ctx;
      masterGainRef.current = master;
    }

    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume().catch(() => {});
    }

    if (masterGainRef.current && ctxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        0.18,
        ctxRef.current.currentTime,
        0.25
      );
    }
  }, []);

  const stopAudio = useCallback(() => {
    if (masterGainRef.current && ctxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        0.0001,
        ctxRef.current.currentTime,
        0.2
      );
    }
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) startAudio();
      else stopAudio();
      return next;
    });
  }, [startAudio, stopAudio]);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  return { soundEnabled, toggleSound };
}
