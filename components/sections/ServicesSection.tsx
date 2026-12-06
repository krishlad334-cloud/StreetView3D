"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FALLBACK_SERVICES } from "@/src/data/fallbackData";
import { fetchServices } from "@/src/lib/api";
import { ServiceItem } from "@/types";

export function ServicesSection() {
  const [services, setServices] = useState<ServiceItem[]>(FALLBACK_SERVICES);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    let active = true;
    fetchServices()
      .then((res) => {
        if (active && res.data && res.data.length > 0) {
          setServices(res.data);
        }
      })
      .catch(() => {
        // Retain curated services if storage is unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="services"
      className="bg-[#EEF1F5] px-6 py-24 text-[#0D1117] md:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#A9532E]">
              Comprehensive Disciplines
            </p>
            <h2 className="font-serif-display mt-3 text-4xl font-light tracking-tight md:text-5xl">
              OUR SERVICES
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-[#576370]">
            Nine specialized interior and architectural disciplines delivered by
            StreetView—from early spatial 3D visualization to turnkey handover.
          </p>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.slug || service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
              className="group flex flex-col overflow-hidden border border-[#0D1117]/10 bg-[#F7F8FA] transition-all duration-500 hover:-translate-y-1 hover:border-[#C86D44]/65 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E1E6ED]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/50 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-35" />
                <span className="absolute left-4 top-4 border border-white/25 bg-[#0D1117]/65 px-2.5 py-1 text-[10px] tracking-[0.24em] text-[#F7F8FA] backdrop-blur-sm">
                  0{index + 1}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-serif-display text-2xl font-normal text-[#0D1117]">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-[#576370]">
                  {service.shortDescription}
                </p>

                {service.features && service.features.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.features.slice(0, 3).map((feat) => (
                      <span
                        key={feat}
                        className="bg-[#EEF1F5] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#3B4450]"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between border-t border-[#0D1117]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="text-xs uppercase tracking-[0.2em] text-[#576370] transition-colors hover:text-[#0D1117]"
                  >
                    View Scope
                  </button>
                  <Link
                    href={`/contact?projectType=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#A9532E] transition-colors group-hover:text-[#0D1117]"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Service Scope Drawer Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0D1117]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl border border-[#C86D44]/30 bg-[#F7F8FA] p-8 text-[#0D1117] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#A9532E]">
                    StreetView Discipline
                  </span>
                  <h3 className="font-serif-display mt-2 text-3xl font-light">
                    {selectedService.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="border border-[#0D1117]/15 p-2 text-[#576370] hover:text-[#0D1117]"
                  aria-label="Close service details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm font-light leading-relaxed text-[#3B4450]">
                {selectedService.description}
              </p>

              <div className="mt-6 space-y-2.5 border-t border-[#0D1117]/10 pt-5">
                <span className="block text-[10px] uppercase tracking-[0.24em] text-[#576370]">
                  Key Deliverables
                </span>
                {selectedService.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2.5 text-sm">
                    <Check className="h-4 w-4 text-[#C86D44]" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/contact?projectType=${encodeURIComponent(selectedService.title)}`}
                  className="inline-flex items-center gap-2 bg-[#0D1117] px-6 py-3 text-xs uppercase tracking-[0.22em] text-[#F7F8FA] transition-colors hover:bg-[#C86D44]"
                >
                  Book Inquiry for This Service
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="border border-[#0D1117]/20 px-5 py-3 text-xs uppercase tracking-[0.22em] text-[#576370]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
