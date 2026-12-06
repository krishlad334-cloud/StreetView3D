"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ensureGsapRegistered } from "@/animations/gsapConfig";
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
              className="rounded-sm border border-white/10 bg-[#171E29] p-6"
            >
              <span className="text-xs tracking-[0.25em] text-[#B89772]">
                {index} — {label} • {category}
              </span>
              <h2 className="font-serif-display mt-2 text-2xl text-white">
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
  const scrollProgressRef = useRef(0);

  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [showOpeningHero, setShowOpeningHero] = useState(true);
  const [progressPct, setProgressPct] = useState(0);
  const [autoFly, setAutoFly] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  const performance = useDevicePerformance();
  const webGlSupported = useSyncExternalStore(
    emptySubscribe,
    getWebGlSnapshot,
    getServerWebGlSnapshot
  );

  useEffect(() => {
    const timer = window.setTimeout(() => setSceneReady(true), 1200);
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
      className="relative w-full bg-[#0F141C] text-white"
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

          <AnimatePresence>
            {!sceneReady && (
              <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-[#0F141C]/45 backdrop-blur-[2px]"
              >
                <div className="border border-white/15 bg-[#0F141C]/90 px-5 py-2.5 text-[11px] uppercase tracking-[0.26em] text-[#E2E8F0]">
                  Preparing 3D Residence...
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Clean Hero Card OR Active Room Card with High-Contrast Frosted Dark Backdrop */}
          <AnimatePresence mode="wait">
            {showOpeningHero ? (
              <motion.div
                key="opening-hero"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute bottom-8 left-6 right-6 z-20 max-w-md md:bottom-12 md:left-12"
              >
                <div className="pointer-events-auto border border-white/15 bg-[#0F141C]/82 p-7 shadow-2xl backdrop-blur-xl">
                  <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#D8B888]">
                    StreetView Studio
                  </p>
                  <h1 className="font-serif-display mt-2.5 text-3xl font-light leading-[1.08] tracking-[0.03em] text-white sm:text-4xl md:text-5xl">
                    DESIGN BEYOND IMAGINATION
                  </h1>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#CBD5E1]">
                    Where architecture meets extraordinary living.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAutoFly(true)}
                      className="inline-flex items-center gap-2 bg-white px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#0F141C] transition-colors hover:bg-[#E2E8F0]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Explore All Rooms
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToStage(1)}
                      className="border border-white/30 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:border-white hover:bg-white/10"
                    >
                      Enter Villa
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute bottom-8 left-6 right-6 z-20 max-w-md md:bottom-12 md:left-12"
              >
                <div className="pointer-events-auto border border-white/15 bg-[#0F141C]/85 p-6 shadow-2xl backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#D8B888]">
                      {index} / 07 • {label}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
                        {category}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAutoFly((prev) => !prev)}
                        className="inline-flex items-center gap-1 border border-white/20 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white hover:bg-white/10"
                      >
                        {autoFly ? (
                          <>
                            <Pause className="h-2.5 w-2.5" /> Pause
                          </>
                        ) : (
                          <>
                            <Play className="h-2.5 w-2.5" /> Auto
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <h2 className="font-serif-display mt-2.5 text-2xl font-light text-white sm:text-3xl">
                    {headline}
                  </h2>

                  <p className="mt-2 text-xs font-light leading-relaxed text-[#CBD5E1] sm:text-sm">
                    {description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-[#E2E8F0]">
                    {highlights.map((hl) => (
                      <span key={hl}>• {hl}</span>
                    ))}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                    {materials.map((item) => (
                      <span
                        key={item}
                        className="bg-white/8 px-2 py-0.5 text-[10px] tracking-wider text-[#CBD5E1]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Clean Right-Edge Room Step Indicator */}
          <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex">
            <span className="mb-1 text-[10px] tracking-[0.2em] text-[#CBD5E1]">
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
                    className={`rounded-sm bg-[#0F141C]/80 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] backdrop-blur-md transition-all duration-200 ${
                      active
                        ? "text-white opacity-100"
                        : "text-[#CBD5E1] opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {stage.label}
                  </span>
                  <span
                    className={`block h-[2px] rounded-full transition-all duration-200 ${
                      active
                        ? "w-6 bg-[#D8B888]"
                        : "w-2.5 bg-white/35 group-hover:w-4 group-hover:bg-white/80"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
