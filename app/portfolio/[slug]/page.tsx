"use client";

import { ArrowLeft, ArrowUpRight, Calendar, Layers, MapPin, Maximize2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { FALLBACK_PORTFOLIO } from "@/src/data/fallbackData";
import { fetchPortfolioProjectBySlug } from "@/src/lib/api";
import { PortfolioProject } from "@/types";

export default function PortfolioDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const fallback =
    FALLBACK_PORTFOLIO.find((p) => p.slug === slug) || FALLBACK_PORTFOLIO[0];

  const [project, setProject] = useState<PortfolioProject>(fallback);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    fetchPortfolioProjectBySlug(slug)
      .then((res) => {
        if (active && res.data) {
          setProject(res.data);
          setNotFound(false);
        }
      })
      .catch(() => {
        const localMatch = FALLBACK_PORTFOLIO.find((p) => p.slug === slug);
        if (active) {
          if (localMatch) {
            setProject(localMatch);
          } else {
            setNotFound(true);
          }
        }
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (notFound) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F141C]">
        <Navbar solidDefault />
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-6 py-40 text-center">
          <h1 className="font-serif-display text-4xl">Project Not Found</h1>
          <p className="mt-4 text-sm text-[#576370]">
            The requested portfolio commission could not be located.
          </p>
          <Link
            href="/#portfolio"
            className="mt-8 border border-[#0F141C] px-6 py-3 text-xs uppercase tracking-[0.22em]"
          >
            Return to Portfolio
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F141C]">
      <Navbar solidDefault />

      <article className="mx-auto max-w-7xl px-6 pb-24 pt-32 lg:px-10">
        <Link
          href="/#portfolio"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#8C6E4D] hover:text-[#0F141C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#8C6E4D]">
              {project.category}
            </span>
            <h1 className="font-serif-display mt-3 text-4xl font-light tracking-tight md:text-6xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-[#576370] md:text-lg">
              {project.shortDescription}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-[#0F141C]/10 pt-6 text-xs lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#8C6E4D]">
                <MapPin className="h-3 w-3" /> Location
              </span>
              <p className="mt-1 text-sm text-[#0F141C]">{project.location}</p>
            </div>
            <div>
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#8C6E4D]">
                <Maximize2 className="h-3 w-3" /> Area
              </span>
              <p className="mt-1 text-sm text-[#0F141C]">{project.area}</p>
            </div>
            <div>
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#8C6E4D]">
                <Calendar className="h-3 w-3" /> Year
              </span>
              <p className="mt-1 text-sm text-[#0F141C]">{project.year}</p>
            </div>
            <div>
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#8C6E4D]">
                <Layers className="h-3 w-3" /> Client
              </span>
              <p className="mt-1 text-sm text-[#0F141C]">{project.client}</p>
            </div>
          </div>
        </div>

        {/* Hero Feature Image */}
        <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden bg-[#E1E6ED]">
          <Image
            src={project.featuredImage}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Narrative + Material Palette */}
        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-serif-display text-3xl font-light text-[#0F141C]">
              Architectural Narrative
            </h2>
            <p className="mt-5 text-base font-light leading-relaxed text-[#3B4450]">
              {project.description}
            </p>
          </div>

          <div className="border border-[#0F141C]/10 bg-[#F1F5F9] p-8 lg:col-span-5">
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-[#8C6E4D]">
              Signature Material Palette
            </h3>
            <ul className="mt-5 space-y-3">
              {project.materials.map((mat) => (
                <li
                  key={mat}
                  className="flex items-center justify-between border-b border-[#0F141C]/10 pb-2.5 text-sm text-[#0F141C]"
                >
                  <span>{mat}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B89772]" />
                </li>
              ))}
            </ul>

            <Link
              href={`/contact?projectType=${encodeURIComponent(project.category)}`}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-[#0F141C] px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-[#F8FAFC] transition-colors hover:bg-[#B89772]"
            >
              Inquire About Similar Project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Additional Gallery Images */}
        {project.images && project.images.length > 1 && (
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {project.images.slice(1).map((imgUrl, idx) => (
              <div
                key={idx}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#E1E6ED]"
              >
                <Image
                  src={imgUrl}
                  alt={`${project.title} gallery ${idx + 2}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </article>

      <Footer />
    </div>
  );
}
