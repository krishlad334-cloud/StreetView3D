"use client";

import { motion } from "framer-motion";
import { DESIGN_PROCESS_STEPS } from "@/src/data/fallbackData";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-[#0D1117] px-6 py-24 text-[#F7F8FA] md:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#C86D44]">
            Methodology
          </p>
          <h2 className="font-serif-display mt-3 text-4xl font-light tracking-tight md:text-5xl">
            OUR DESIGN PROCESS
          </h2>
          <p className="mt-4 text-sm font-light leading-relaxed text-[#CBD5E1] md:text-base">
            Six disciplined phases led by Devang Mistry guiding every residence
            from initial spatial concept to white-glove key handover.
          </p>
        </div>

        <div className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {DESIGN_PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="group relative border border-white/10 bg-[#161B22] p-8 transition-colors duration-400 hover:border-[#C86D44]/65"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif-display text-4xl font-light text-[#C86D44]">
                  {item.step}
                </span>
                <span className="h-[1px] w-14 bg-[#C86D44]/35 transition-all duration-300 group-hover:w-20 group-hover:bg-[#C86D44]" />
              </div>

              <h3 className="font-serif-display mt-6 text-2xl font-normal text-[#F7F8FA]">
                {item.title}
              </h3>
              <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[#94A3B8]">
                {item.subtitle}
              </p>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#CBD5E1]/85">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
