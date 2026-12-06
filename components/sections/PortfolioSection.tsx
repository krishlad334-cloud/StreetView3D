"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FALLBACK_PORTFOLIO } from "@/src/data/fallbackData";
import { fetchPortfolioProjects } from "@/src/lib/api";
import { PortfolioProject } from "@/types";

const CATEGORIES = [
  "All",
  "Luxury Apartments",
  "Modern Villas",
  "Residential",
  "Commercial",
  "Office",
  "Kitchen",
  "Bedroom",
];

export function PortfolioSection() {
  const [projects, setProjects] = useState<PortfolioProject[]>(FALLBACK_PORTFOLIO);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    let active = true;
    fetchPortfolioProjects()
      .then((res) => {
        if (active && res.data && res.data.length > 0) {
          setProjects(res.data);
        }
      })
      .catch(() => {
        // Fallback already loaded
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section
      id="portfolio"
      className="bg-[#F8FAFC] px-6 py-24 text-[#0F141C] md:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#8C6E4D]">
              Selected Commissions
            </p>
            <h2 className="font-serif-display mt-3 text-4xl font-light tracking-tight md:text-5xl">
              OUR PORTFOLIO
            </h2>
          </div>

          {/* Interactive Category Filters */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-all duration-300 ${
                    selected
                      ? "border-[#0F141C] bg-[#0F141C] text-[#F8FAFC]"
                      : "border-[#0F141C]/15 bg-transparent text-[#576370] hover:border-[#B89772] hover:text-[#0F141C]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className={idx === 0 && activeCategory === "All" ? "md:col-span-2" : ""}
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group block overflow-hidden border border-[#0F141C]/10 bg-[#F1F5F9]"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#E1E6ED] ${
                      idx === 0 && activeCategory === "All"
                        ? "aspect-[16/9]"
                        : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={project.featuredImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F141C]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#F8FAFC]">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.25em] text-[#E6B89C]">
                          {project.category}
                        </span>
                        <h3 className="font-serif-display mt-1 text-2xl font-light md:text-3xl">
                          {project.title}
                        </h3>
                      </div>
                      <span className="flex h-10 w-10 items-center justify-center border border-white/30 bg-white/10 backdrop-blur-md transition-colors group-hover:border-[#B89772] group-hover:bg-[#B89772] group-hover:text-[#0F141C]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#576370]">
                      <MapPin className="h-3.5 w-3.5 text-[#8C6E4D]" />
                      <span>{project.location}</span>
                      <span>•</span>
                      <span>{project.area}</span>
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm font-light leading-relaxed text-[#3B4450]">
                      {project.shortDescription}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
