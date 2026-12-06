"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useState } from "react";
import { TESTIMONIALS } from "@/src/data/fallbackData";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  return (
    <section className="bg-[#F1F5F9] px-6 py-24 text-[#0F141C] md:py-32 lg:px-10">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-[11px] uppercase tracking-[0.34em] text-[#8C6E4D]">
          Client Reflections
        </p>

        <div className="mt-10 flex justify-center">
          <Quote className="h-8 w-8 text-[#B89772]" />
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
              <blockquote className="font-serif-display text-2xl font-light italic leading-relaxed text-[#0F141C] sm:text-3xl md:text-4xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-8">
                <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#0F141C]">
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
                  ? "w-10 bg-[#B89772]"
                  : "w-4 bg-[#0F141C]/20 hover:bg-[#0F141C]/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
