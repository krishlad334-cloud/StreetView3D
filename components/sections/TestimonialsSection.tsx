"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useState } from "react";
import { TESTIMONIALS } from "@/src/data/fallbackData";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  return (
    <section className="bg-[#EEF1F5] px-6 py-24 text-[#0D1117] md:py-32 lg:px-10">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-[11px] uppercase tracking-[0.34em] text-[#A9532E]">
          Client Reflections
        </p>

        <div className="mt-10 flex justify-center">
          <Quote className="h-8 w-8 text-[#C86D44]" />
        </div>

        <div className="mt-8 min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45 }}
            >
              <blockquote className="font-serif-display text-2xl font-light italic leading-relaxed text-[#0D1117] sm:text-3xl md:text-4xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-8">
                <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#0D1117]">
                  {current.author}
                </p>
                <p className="mt-1 text-xs text-[#576370]">
                  {current.role} — {current.project}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex justify-center gap-3">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.author}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View testimonial from ${item.author}`}
              className={`h-[3px] transition-all duration-300 ${
                idx === activeIndex
                  ? "w-10 bg-[#C86D44]"
                  : "w-4 bg-[#0D1117]/20 hover:bg-[#0D1117]/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
