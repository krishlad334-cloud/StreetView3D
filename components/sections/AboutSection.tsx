"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Award } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const STATS = [
  { value: "14+", label: "Years of Architectural Craft" },
  { value: "180", label: "Completed Residences & Estates" },
  { value: "24", label: "Design Excellence Honors" },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F7F8FA] px-6 py-24 text-[#0D1117] md:py-36 lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
        {/* Editorial Narrative & Founder Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#A9532E]">
            About StreetView
          </p>

          <h2 className="font-serif-display mt-4 text-4xl font-light leading-[1.12] tracking-tight text-[#0D1117] sm:text-5xl lg:text-6xl">
            WE CREATE SPACES THAT INSPIRE
          </h2>

          <p className="mt-8 text-base font-light leading-relaxed text-[#3B4450] md:text-lg">
            Founded by Principal Interior Architect{" "}
            <strong className="font-medium text-[#0D1117]">Devang Mistry</strong>,{" "}
            StreetView orchestrates natural stone, warm timber, and sculpted
            illumination into enduring private and commercial worlds.
          </p>

          <p className="mt-5 text-sm font-light leading-relaxed text-[#576370] md:text-base">
            Every commission is personally directed by Devang Mistry—beginning
            with spatial proportion and immersive 3D drone fly-throughs before a
            single fluted walnut panel or bookmatched marble slab is fabricated.
          </p>

          {/* Founder Spotlight Card */}
          <div className="mt-8 border-l-2 border-[#C86D44] bg-[#EEF1F5] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.26em] text-[#A9532E]">
                  Founder &amp; Principal Architect
                </span>
                <h3 className="font-serif-display mt-1 text-2xl font-normal text-[#0D1117]">
                  Devang Mistry
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 border border-[#0D1117]/15 bg-[#F7F8FA] px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#576370]">
                <Award className="h-3 w-3 text-[#C86D44]" />
                Principal Studio Lead
              </span>
            </div>
            <p className="font-serif-display mt-3 text-lg italic text-[#3B4450]">
              &ldquo;Great interior architecture is felt before it is noticed—every
              shadow line, material joint, and beam of light tells a story.&rdquo;
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#A9532E] transition-colors hover:text-[#0D1117]"
            >
              Consult with Devang Mistry
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#0D1117]/10 pt-8">
            {STATS.map((item) => (
              <div key={item.label}>
                <span className="font-serif-display block text-3xl text-[#0D1117] sm:text-4xl">
                  {item.value}
                </span>
                <span className="mt-1 block text-xs font-light leading-snug text-[#576370]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Architectural Parallax Photography Composition */}
        <div className="relative lg:col-span-6">
          <motion.div
            style={{ y: imageY }}
            className="relative aspect-[4/5] w-full overflow-hidden bg-[#E1E6ED]"
          >
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"
              alt="StreetView Architectural Living Room by Devang Mistry"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="mt-6 border border-[#0D1117]/10 bg-[#0D1117] p-6 text-[#F7F8FA] sm:absolute sm:-bottom-8 sm:-left-10 sm:mt-0 sm:max-w-xs sm:shadow-2xl"
          >
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C86D44]">
              StreetView Philosophy
            </p>
            <p className="font-serif-display mt-2 text-xl italic text-[#F7F8FA]">
              &ldquo;Restraint, proportion, and honest materials define lasting luxury.&rdquo;
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
