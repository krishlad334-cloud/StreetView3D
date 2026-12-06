"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Compass,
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
  const [isFullscreen, setIsFullscreen] = useState(false);

  const performance = useDevicePerformance();
  const { soundEnabled, toggleSound } = useAmbientDroneAudio();
  const webGlSupported = useSyncExternalStore(
    emptySubscribe,
    getWebGlSnapshot,
    getServerWebGlSnapshot
  );

  useEffect(() => {
    const { ScrollTrigger } = ensureGsapRegistered();
    const container = containerRef.current;
    if (!container || !webGlSupported) return;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.0,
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

      window.scrollBy(0, dt * 185);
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

  // Sync fullscreen state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const jumpToStage = useCallback((stageIndex: number) => {
    setAutoFly(false);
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
    align,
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

          {/* Subtle non-blocking initial WebGL loading indicator */}
          <AnimatePresence>
            {!sceneReady && (
              <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="pointer-events-none absolute inset-x-0 top-24 z-30 flex justify-center"
              >
                <div className="border border-[#C86D44]/40 bg-[#0D1117]/80 px-5 py-2 text-[11px] uppercase tracking-[0.26em] text-[#CBD5E1] backdrop-blur-md">
                  Loading 3D Architectural Villa...
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0D1117]/85 to-transparent" />

          {/* Top Control Bar: Auto-Tour, Restart, Sound, Fullscreen */}
          <div className="absolute right-6 top-20 z-30 flex flex-wrap items-center gap-2 lg:right-10">
            <button
              type="button"
              onClick={() => setAutoFly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 border px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] backdrop-blur-md transition-colors ${
                autoFly
                  ? "border-[#C86D44] bg-[#C86D44] text-[#0D1117]"
                  : "border-white/20 bg-[#0D1117]/65 text-[#F7F8FA] hover:border-[#C86D44]"
              }`}
            >
              {autoFly ? (
                <>
                  <Pause className="h-3 w-3" /> Pause Tour
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" /> Explore All Rooms
                </>
              )}
            </button>

            <button
              type="button"
              onClick={restartJourney}
              title="Restart Drone Journey"
              className="inline-flex items-center gap-1.5 border border-white/20 bg-[#0D1117]/65 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#CBD5E1] backdrop-blur-md hover:border-[#C86D44] hover:text-[#F7F8FA]"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden sm:inline">Restart</span>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              title={soundEnabled ? "Mute Ambient Audio" : "Enable Ambient Audio"}
              className="inline-flex items-center justify-center border border-white/20 bg-[#0D1117]/65 p-1.5 text-[#CBD5E1] backdrop-blur-md hover:border-[#C86D44] hover:text-[#F7F8FA]"
              aria-label="Toggle sound"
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
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Mode"}
              className="inline-flex items-center justify-center border border-white/20 bg-[#0D1117]/65 p-1.5 text-[#CBD5E1] backdrop-blur-md hover:border-[#C86D44] hover:text-[#F7F8FA]"
              aria-label="Toggle fullscreen"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5 text-[#C86D44]" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {/* Interactive 7-Room Navigation Strip (Desktop Top-Left) */}
          <div className="absolute left-6 top-20 z-30 hidden max-w-2xl flex-wrap gap-1.5 xl:flex lg:left-10">
            {DRONE_STAGES.map((stage, idx) => {
              const active = idx === activeStageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => jumpToStage(idx)}
                  className={`border px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] backdrop-blur-md transition-colors ${
                    active
                      ? "border-[#C86D44] bg-[#C86D44] text-[#0D1117] font-medium"
                      : "border-white/15 bg-[#0D1117]/60 text-[#CBD5E1] hover:border-[#C86D44]"
                  }`}
                >
                  {stage.index} {stage.label}
                </button>
              );
            })}
          </div>

          {/* Opening Hero OR Active Room Details Card */}
          <AnimatePresence mode="wait">
            {showOpeningHero ? (
              <motion.div
                key="opening-hero"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute bottom-12 left-6 right-6 z-20 max-w-xl md:bottom-16 md:left-12"
              >
                <h1 className="font-serif-display text-4xl font-light tracking-[0.06em] text-[#F7F8FA] drop-shadow-md sm:text-5xl md:text-6xl">
                  DESIGN BEYOND IMAGINATION
                </h1>
                <p className="mt-3 text-sm font-light tracking-wide text-[#E1E6ED] sm:text-base">
                  Where architecture meets extraordinary living — explore 7 curated
                  3D interior worlds.
                </p>

                <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setAutoFly(true)}
                    className="group inline-flex items-center gap-2.5 border border-[#C86D44] bg-[#C86D44] px-7 py-3 text-xs font-medium uppercase tracking-[0.24em] text-[#0D1117] transition-all duration-300 hover:bg-[#DC8762]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    EXPLORE ALL ROOMS
                  </button>

                  <button
                    type="button"
                    onClick={() => jumpToStage(1)}
                    className="inline-flex items-center gap-2 border border-white/30 bg-[#0D1117]/55 px-5 py-3 text-xs uppercase tracking-[0.22em] text-[#F7F8FA] backdrop-blur-md transition-colors hover:border-[#C86D44]"
                  >
                    Start in Living Room
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`pointer-events-none absolute bottom-10 inset-x-6 z-20 flex md:bottom-12 md:inset-x-12 ${
                  align === "right" ? "justify-end" : "justify-start"
                }`}
              >
                <div className="pointer-events-auto max-w-md border border-[#C86D44]/35 bg-[#0D1117]/80 p-6 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#C86D44]">
                      <span>{index} / 07</span>
                      <span className="h-[1px] w-4 bg-[#C86D44]/60" />
                      <span>{label}</span>
                    </div>
                    <span className="border border-white/15 px-2 py-0.5 text-[9px] uppercase tracking-[0.2em] text-[#CBD5E1]">
                      {category}
                    </span>
                  </div>

                  <h2 className="font-serif-display mt-3 text-3xl font-light tracking-wide text-[#F7F8FA]">
                    {headline}
                  </h2>

                  <p className="mt-2 text-sm font-light leading-relaxed text-[#CBD5E1]">
                    {description}
                  </p>

                  {/* Main Design Highlights */}
                  <div className="mt-3 flex flex-wrap gap-2 text-[10px] text-[#E6B89C]">
                    {highlights.map((hl) => (
                      <span key={hl}>• {hl}</span>
                    ))}
                  </div>

                  {/* Furniture & Materials */}
                  <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                    {materials.map((item) => (
                      <span
                        key={item}
                        className="border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#E1E6ED]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Right-side Active Room Indicator Rail */}
          <div className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-3 md:right-8 md:flex">
            <div className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#E1E6ED]">
              <Compass className="h-3 w-3 text-[#C86D44]" />
              <span>{progressPct}%</span>
            </div>

            {DRONE_STAGES.map((stage, idx) => {
              const isActive = idx === activeStageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => jumpToStage(idx)}
                  className="group flex items-center gap-3 text-right"
                  aria-label={`Fly to ${stage.label}`}
                >
                  <span
                    className={`text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                      isActive
                        ? "translate-x-0 text-[#F7F8FA] opacity-100"
                        : "translate-x-2 text-[#CBD5E1] opacity-65 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  >
                    {stage.index} {stage.label}
                  </span>
                  <span
                    className={`block h-[2px] transition-all duration-300 ${
                      isActive
                        ? "w-8 bg-[#C86D44]"
                        : "w-3.5 bg-white/35 group-hover:w-5 group-hover:bg-[#E1E6ED]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Mobile Room Selector + Progress */}
          <div className="absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between gap-3 md:hidden">
            <select
              value={activeStageIdx}
              onChange={(e) => jumpToStage(Number(e.target.value))}
              aria-label="Select room"
              className="border border-white/20 bg-[#0D1117]/85 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#F7F8FA]"
            >
              {DRONE_STAGES.map((stage, idx) => (
                <option key={stage.id} value={idx}>
                  {stage.index} {stage.label}
                </option>
              ))}
            </select>
            <div className="h-[2px] flex-1 bg-white/20">
              <div
                className="h-full bg-[#C86D44] transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setAutoFly(false);
                document
                  .getElementById("about")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-[10px] uppercase tracking-[0.18em] text-[#E1E6ED]"
            >
              Skip
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
