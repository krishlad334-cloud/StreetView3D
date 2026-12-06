"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronUp,
  Layers,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ensureGsapRegistered } from "@/animations/gsapConfig";
import { useAmbientDroneAudio } from "@/hooks/useAmbientDroneAudio";
import { useDevicePerformance } from "@/hooks/useDevicePerformance";
import { DRONE_STAGES } from "@/src/data/fallbackData";
import { SceneErrorBoundary } from "./SceneErrorBoundary";

const DroneSceneCanvas = dynamic(() => import("./DroneSceneCanvas"), {
  ssr: false,
});

let cachedWebGlSupport: boolean | null = null;
const emptySubscribe = () => () => {};

function getWebGlSnapshot(): boolean {
  if (cachedWebGlSupport !== null) return cachedWebGlSupport;
  try {
    const testCanvas = document.createElement("canvas");
    cachedWebGlSupport = Boolean(
      testCanvas.getContext("webgl2") || testCanvas.getContext("webgl")
    );
  } catch {
    cachedWebGlSupport = false;
  }
  return cachedWebGlSupport;
}

function getServerWebGlSnapshot(): boolean {
  return true;
}

function FallbackTourGrid() {
  return (
    <div className="relative mx-auto max-w-7xl px-6 py-28 md:py-36">
      <div className="mb-14 text-center">
        <h1 className="font-serif-display text-4xl font-light tracking-wide md:text-6xl">
          DESIGN BEYOND IMAGINATION
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-[#CBD5E1] md:text-base">
          Where architecture meets extraordinary living.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {DRONE_STAGES.slice(1).map(
          ({ id, index, label, category, headline, description, materials }) => (
            <div
              key={id}
              className="rounded-sm border border-[#C86D44]/25 bg-[#161B22] p-6"
            >
              <span className="text-xs tracking-[0.25em] text-[#C86D44]">
                {index} — {label} • {category}
              </span>
              <h2 className="font-serif-display mt-2 text-2xl text-[#F7F8FA]">
                {headline}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {materials.map((mat) => (
                  <span
                    key={mat}
                    className="border border-white/10 px-2 py-0.5 text-[10px] text-[#94A3B8]"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export function DroneExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageViewportRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [showOpeningHero, setShowOpeningHero] = useState(true);
  const [progressPct, setProgressPct] = useState(0);
  const [autoFly, setAutoFly] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [roomMenuOpen, setRoomMenuOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const performance = useDevicePerformance();
  const { soundEnabled, toggleSound } = useAmbientDroneAudio();
  const webGlSupported = useSyncExternalStore(
    emptySubscribe,
    getWebGlSnapshot,
    getServerWebGlSnapshot
  );

  // Safety timeout so loading badge never remains stuck
  useEffect(() => {
    const timer = window.setTimeout(() => setSceneReady(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const { ScrollTrigger } = ensureGsapRegistered();
    const container = containerRef.current;
    if (!container || !webGlSupported) return;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.4,
      onUpdate: ({ progress }) => {
        scrollProgressRef.current = progress;
        setProgressPct(Math.round(progress * 100));
        setShowOpeningHero(progress < 0.04);

        const stageIdx = DRONE_STAGES.findIndex(
          ({ scrollStart, scrollEnd }, idx) =>
            progress >= scrollStart &&
            (progress <= scrollEnd || idx === DRONE_STAGES.length - 1)
        );
        if (stageIdx !== -1) {
          setActiveStageIdx((prev) => (prev !== stageIdx ? stageIdx : prev));
        }
      },
    });

    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshId);
      trigger.kill();
    };
  }, [webGlSupported]);

  // Guided Auto-Fly Tour across all 7 rooms
  useEffect(() => {
    if (!autoFly) return;

    let rafId: number;
    let lastTime = window.performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const container = containerRef.current;
      if (!container) return;

      const maxScrollY =
        container.offsetTop + container.offsetHeight - window.innerHeight;
      if (window.scrollY >= maxScrollY - 4) {
        setAutoFly(false);
        return;
      }

      window.scrollBy(0, dt * 125);
      rafId = window.requestAnimationFrame(step);
    };

    const stopOnUserScroll = () => setAutoFly(false);
    window.addEventListener("wheel", stopOnUserScroll, { passive: true });
    window.addEventListener("touchstart", stopOnUserScroll, { passive: true });
    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", stopOnUserScroll);
      window.removeEventListener("touchstart", stopOnUserScroll);
    };
  }, [autoFly]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const jumpToStage = useCallback((stageIndex: number) => {
    setAutoFly(false);
    setRoomMenuOpen(false);
    const container = containerRef.current;
    const stage = DRONE_STAGES[stageIndex];
    if (!container || !stage) return;

    const targetRatio =
      stageIndex === 0 ? 0 : (stage.scrollStart + stage.scrollEnd) * 0.5;
    const maxScroll = container.offsetHeight - window.innerHeight;
    const targetY = container.offsetTop + maxScroll * targetRatio;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, []);

  const restartJourney = useCallback(() => {
    setAutoFly(false);
    setRoomMenuOpen(false);
    const container = containerRef.current;
    if (!container) return;
    window.scrollTo({ top: container.offsetTop, behavior: "smooth" });
  }, []);

  const toggleFullscreen = useCallback(() => {
    const el = stageViewportRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const handleFirstFrame = useCallback(() => {
    setSceneReady(true);
  }, []);

  const currentStage = DRONE_STAGES[activeStageIdx] || DRONE_STAGES[0];
  const {
    id,
    index,
    label,
    category,
    headline,
    description,
    highlights,
    materials,
  } = currentStage;

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full bg-[#1B2330] text-[#F7F8FA]"
      style={{
        height: !webGlSupported
          ? "auto"
          : performance.isMobile
          ? "620vh"
          : "780vh",
      }}
    >
      {!webGlSupported ? (
        <FallbackTourGrid />
      ) : (
        <div
          ref={stageViewportRef}
          className="sticky top-0 h-screen w-full overflow-hidden"
          style={{ height: "100vh" }}
        >
          <SceneErrorBoundary fallback={<FallbackTourGrid />}>
            <DroneSceneCanvas
              scrollProgressRef={scrollProgressRef}
              activeStageIdx={activeStageIdx}
              performance={performance}
              onFirstFrame={handleFirstFrame}
            />
          </SceneErrorBoundary>

          {/* Subtle centered loading indicator (fades immediately on first frame) */}
          <AnimatePresence>
            {!sceneReady && (
              <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-[#0D1117]/40 backdrop-blur-[2px]"
              >
                <div className="border border-[#C86D44]/40 bg-[#0D1117]/85 px-5 py-2.5 text-[11px] uppercase tracking-[0.26em] text-[#CBD5E1]">
                  Preparing 3D Residence...
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Soft bottom gradient for clean typography contrast */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#0D1117]/90 via-[#0D1117]/35 to-transparent" />

          {/* Minimal Editorial Hero OR Compact Active Room Card (Lower-Left) */}
          <AnimatePresence mode="wait">
            {showOpeningHero ? (
              <motion.div
                key="opening-hero"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute bottom-24 left-6 right-6 z-20 max-w-lg md:bottom-24 md:left-12"
              >
                <p className="text-[10px] uppercase tracking-[0.34em] text-[#C86D44]">
                  StreetView • 7-Room Drone Tour
                </p>
                <h1 className="font-serif-display mt-2.5 text-3xl font-light leading-[1.08] tracking-[0.04em] text-[#F7F8FA] drop-shadow sm:text-4xl md:text-5xl">
                  DESIGN BEYOND IMAGINATION
                </h1>
                <p className="mt-2.5 text-sm font-light text-[#CBD5E1]">
                  Where architecture meets extraordinary living.
                </p>

                <div className="pointer-events-auto mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setAutoFly(true)}
                    className="inline-flex items-center gap-2 bg-[#C86D44] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#0D1117] transition-colors hover:bg-[#DC8762]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Explore All Rooms
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToStage(1)}
                    className="border border-white/25 bg-[#0D1117]/60 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-[#F7F8FA] backdrop-blur-md transition-colors hover:border-[#C86D44]"
                  >
                    Enter Villa
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute bottom-24 left-6 right-6 z-20 max-w-md md:bottom-24 md:left-12"
              >
                <div className="pointer-events-auto border border-white/10 bg-[#0D1117]/75 p-5 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#C86D44]">
                      {index} / 07 • {label}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
                      {category}
                    </span>
                  </div>

                  <h2 className="font-serif-display mt-2 text-2xl font-light text-[#F7F8FA] sm:text-3xl">
                    {headline}
                  </h2>

                  <p className="mt-1.5 text-xs font-light leading-relaxed text-[#CBD5E1] sm:text-sm">
                    {description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-[#E6B89C]">
                    {highlights.map((hl) => (
                      <span key={hl}>• {hl}</span>
                    ))}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-2.5">
                    {materials.map((item) => (
                      <span
                        key={item}
                        className="bg-white/5 px-2 py-0.5 text-[10px] tracking-wider text-[#E1E6ED]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Ultra-Clean Minimal Right-Edge Step Indicator (Ticks Only + Hover Label) */}
          <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex">
            <span className="mb-1 text-[10px] tracking-[0.2em] text-[#94A3B8]">
              {progressPct}%
            </span>
            {DRONE_STAGES.map((stage, idx) => {
              const active = idx === activeStageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => jumpToStage(idx)}
                  aria-label={`Jump to ${stage.label}`}
                  className="group flex items-center gap-2.5"
                >
                  <span
                    className={`text-[10px] uppercase tracking-[0.2em] transition-all duration-200 ${
                      active
                        ? "text-[#F7F8FA] opacity-100"
                        : "text-[#CBD5E1] opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {stage.label}
                  </span>
                  <span
                    className={`block h-[2px] rounded-full transition-all duration-200 ${
                      active
                        ? "w-6 bg-[#C86D44]"
                        : "w-2.5 bg-white/30 group-hover:w-4 group-hover:bg-white/70"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Single Unified Bottom-Center Glass Control Dock */}
          <div className="absolute bottom-5 left-1/2 z-30 -translate-x-1/2">
            {/* Upward Room Navigation Popover */}
            <AnimatePresence>
              {roomMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="mb-2.5 grid w-72 grid-cols-2 gap-1.5 border border-white/15 bg-[#0D1117]/92 p-2.5 shadow-2xl backdrop-blur-xl sm:w-80"
                >
                  {DRONE_STAGES.map((stage, idx) => {
                    const active = idx === activeStageIdx;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => jumpToStage(idx)}
                        className={`px-2.5 py-2 text-left text-[10px] uppercase tracking-[0.16em] transition-colors ${
                          active
                            ? "bg-[#C86D44] font-medium text-[#0D1117]"
                            : "bg-white/5 text-[#CBD5E1] hover:bg-white/10 hover:text-[#F7F8FA]"
                        }`}
                      >
                        {stage.index} {stage.label}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center gap-1 border border-white/15 bg-[#0D1117]/80 px-2 py-1.5 shadow-2xl backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setRoomMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#F7F8FA] transition-colors hover:text-[#C86D44]"
              >
                <Layers className="h-3.5 w-3.5 text-[#C86D44]" />
                <span className="whitespace-nowrap">
                  {index} {label}
                </span>
                <ChevronUp
                  className={`h-3 w-3 transition-transform ${
                    roomMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <span className="h-4 w-[1px] bg-white/15" />

              <button
                type="button"
                onClick={() => setAutoFly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  autoFly
                    ? "bg-[#C86D44] text-[#0D1117] font-medium"
                    : "text-[#F7F8FA] hover:text-[#C86D44]"
                }`}
              >
                {autoFly ? (
                  <>
                    <Pause className="h-3 w-3" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" />
                    <span className="hidden sm:inline">Auto-Fly</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={restartJourney}
                title="Restart Tour"
                aria-label="Restart Tour"
                className="p-1.5 text-[#CBD5E1] transition-colors hover:text-[#C86D44]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={toggleSound}
                title={soundEnabled ? "Mute Sound" : "Play Ambient Sound"}
                aria-label="Toggle ambient sound"
                className="p-1.5 text-[#CBD5E1] transition-colors hover:text-[#C86D44]"
              >
                {soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5 text-[#C86D44]" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                aria-label="Toggle fullscreen"
                className="p-1.5 text-[#CBD5E1] transition-colors hover:text-[#C86D44]"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5 text-[#C86D44]" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
