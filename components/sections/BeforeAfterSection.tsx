"use client";

import { MoveHorizontal } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface TransformationItem {
  id: string;
  label: string;
  location: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  notes: string;
}

const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: "living",
    label: "Grand Living Salon",
    location: "Sindhu Bhavan Estate • 3,200 sq ft",
    beforeLabel: "Bare Concrete Shell",
    afterLabel: "Finished StreetView Salon",
    beforeImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    notes:
      "Transformed raw structural framing into a serene marble-and-walnut living salon with integrated 2700K cove illumination.",
  },
  {
    id: "kitchen",
    label: "Culinary Modular Kitchen",
    location: "Lower Parel Penthouse • 980 sq ft",
    beforeLabel: "Raw Architectural Core",
    afterLabel: "Waterfall Stone Kitchen",
    beforeImage:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=80",
    notes:
      "Replaced exposed masonry utilities with a monolithic quartzite waterfall island and matte charcoal pocket pantry walls.",
  },
  {
    id: "office",
    label: "Executive Study & Office",
    location: "Tribeca Loft • 1,450 sq ft",
    beforeLabel: "Unfinished Studio Shell",
    afterLabel: "Minimal Luxury Study",
    beforeImage:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
    notes:
      "Converted an open concrete shell into a quiet oak-and-travertine executive study with acoustic glazing and backlit millwork.",
  },
];

const FALLBACK_BEFORE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675"><rect width="1200" height="675" fill="#d8dee6"/><path d="M120 560 L120 140 L1080 140 L1080 560" stroke="#94a3b8" stroke-width="4" fill="none"/><line x1="120" y1="350" x2="1080" y2="350" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="10 10"/><text x="600" y="340" text-anchor="middle" font-family="sans-serif" font-size="24" fill="#475569">ARCHITECTURAL SHELL CONCEPT</text></svg>`
  );

const FALLBACK_AFTER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675"><rect width="1200" height="675" fill="#1e293b"/><rect x="140" y="150" width="920" height="400" fill="#334155" stroke="#b89772" stroke-width="3"/><text x="600" y="355" text-anchor="middle" font-family="serif" font-size="28" fill="#f8fafc">FINISHED STREETVIEW INTERIOR</text></svg>`
  );

export function BeforeAfterSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [sliderPct, setSliderPct] = useState(50);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  const current = TRANSFORMATIONS[activeIdx];
  const {
    label,
    location,
    beforeLabel,
    afterLabel,
    beforeImage,
    afterImage,
    notes,
  } = current;

  const resolvedBefore = failedUrls[beforeImage] ? FALLBACK_BEFORE : beforeImage;
  const resolvedAfter = failedUrls[afterImage] ? FALLBACK_AFTER : afterImage;

  return (
    <section className="bg-[#F1F5F9] px-6 py-24 text-[#0F141C] md:py-32 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#8C6E4D]">
              Architectural Metamorphosis
            </p>
            <h2 className="font-serif-display mt-3 text-4xl font-light tracking-tight md:text-5xl">
              BEFORE &amp; AFTER
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {TRANSFORMATIONS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                  idx === activeIdx
                    ? "border-[#0F141C] bg-[#0F141C] text-[#F8FAFC]"
                    : "border-[#0F141C]/15 bg-transparent text-[#576370] hover:border-[#B89772]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Split Comparison Viewport */}
        <div className="relative mt-12 h-[320px] w-full overflow-hidden border border-[#0F141C]/15 bg-[#E2E8F0] select-none sm:h-[460px] lg:h-[580px]">
          {/* After Image (Full Background) */}
          <Image
            src={resolvedAfter}
            alt={`${label} — ${afterLabel}`}
            fill
            unoptimized
            loading="eager"
            sizes="100vw"
            onError={() =>
              setFailedUrls((prev) => ({ ...prev, [afterImage]: true }))
            }
            className="object-cover"
          />

          {/* Before Image (Clipped to Slider Percentage) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}
          >
            <Image
              src={resolvedBefore}
              alt={`${label} — ${beforeLabel}`}
              fill
              unoptimized
              loading="eager"
              sizes="100vw"
              onError={() =>
                setFailedUrls((prev) => ({ ...prev, [beforeImage]: true }))
              }
              className="object-cover grayscale-[25%] contrast-105"
            />
          </div>

          {/* Labels */}
          <span className="pointer-events-none absolute left-4 top-4 z-10 bg-[#0F141C]/85 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#F8FAFC] backdrop-blur-md">
            Before • {beforeLabel}
          </span>
          <span className="pointer-events-none absolute right-4 top-4 z-10 bg-white/92 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#0F141C] backdrop-blur-md">
            After • {afterLabel}
          </span>

          {/* Vertical Divider Line + Handle */}
          <div
            className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-white shadow-lg"
            style={{ left: `${sliderPct}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#B89772] bg-[#0F141C] text-white shadow-xl">
              <MoveHorizontal className="h-4 w-4 text-[#D8B888]" />
            </div>
          </div>

          {/* Accessible Range Input Overlay */}
          <input
            type="range"
            min={5}
            max={95}
            value={sliderPct}
            onChange={(e) => setSliderPct(Number(e.target.value))}
            aria-label="Compare before and after interior transformation"
            className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-[#0F141C]/10 pt-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif-display text-2xl text-[#0F141C]">{label}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8C6E4D]">
              {location}
            </p>
          </div>
          <p className="max-w-xl text-sm font-light text-[#576370]">{notes}</p>
        </div>
      </div>
    </section>
  );
}
