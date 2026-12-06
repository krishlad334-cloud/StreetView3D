"use client";

import { useEffect, useState } from "react";

export function useScrollProgress() {
  const [scrollY, setScrollY] = useState(0);
  const [pageProgress, setPageProgress] = useState(0);

  useEffect(() => {
    let frameId: number | null = null;

    const update = () => {
      const currentY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollY(currentY);
      setPageProgress(docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0);
      frameId = null;
    };

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return { scrollY, pageProgress };
}
