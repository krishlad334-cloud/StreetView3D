"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export function ScrollToTop() {
  const { scrollY } = useScrollProgress();
  const visible = scrollY > 900;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top of drone tour"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center border border-[#C86D44]/60 bg-[#0D1117]/85 text-[#F7F8FA] shadow-lg backdrop-blur-md transition-colors hover:bg-[#C86D44] hover:text-[#0D1117]"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
