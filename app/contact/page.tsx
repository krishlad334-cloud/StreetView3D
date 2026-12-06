"use client";

import { ChevronDown, Clock, Compass, MapPin, Phone } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ContactSection } from "@/components/sections/ContactSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const STUDIO_FAQS = [
  {
    q: "What happens during the initial consultation with Devang Mistry?",
    a: "We review your architectural floor plans, site context, lifestyle priorities, and investment range—followed by a tailored scope roadmap and 3D concept timeline.",
  },
  {
    q: "Do you provide 3D drone-style walkthroughs before execution?",
    a: "Yes. Every full-residence and commercial commission includes interactive 3D visualization, daylight studies, and material prototyping before site fabrication begins.",
  },
  {
    q: "Does StreetView handle turnkey execution and procurement?",
    a: "Yes. Our turnkey studio manages millwork artisans, stone selection, MEP detailing, luminaire sourcing, and on-site supervision through final styling.",
  },
  {
    q: "What regions does StreetView serve?",
    a: "With studios in Ahmedabad, Mumbai, and New York, Devang Mistry's studio accepts residential, villa, and commercial commissions nationwide and internationally.",
  },
];

function ContactPageContent() {
  const searchParams = useSearchParams();
  const projectTypeParam = searchParams.get("projectType") || undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F141C]">
      <Navbar solidDefault />

      {/* Dedicated Inquiry Hero Banner */}
      <section className="bg-[#0F141C] px-6 pb-20 pt-36 text-[#F8FAFC] lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#B89772]">
            StreetView • Architectural Inquiries
          </p>
          <h1 className="font-serif-display mt-4 max-w-3xl text-4xl font-light leading-tight tracking-tight md:text-6xl">
            COMMISSION YOUR NEXT SPACE
          </h1>
          <p className="mt-5 max-w-2xl text-sm font-light leading-relaxed text-[#CBD5E1] md:text-base">
            Connect directly with Founder{" "}
            <strong className="font-medium text-[#F8FAFC]">Devang Mistry</strong>{" "}
            and the StreetView architectural desk for private residential villas,
            luxury apartments, modular kitchens, and turnkey commercial interiors.
          </p>

          <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-[#B89772]" />
              <div>
                <span className="block text-[10px] uppercase tracking-[0.24em] text-[#94A3B8]">
                  Flagship Studio
                </span>
                <p className="mt-1 text-sm text-[#F8FAFC]">
                  Navsari, Gujarat – 39645, India
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-[#B89772]" />
              <div>
                <span className="block text-[10px] uppercase tracking-[0.24em] text-[#94A3B8]">
                  Direct Concierge
                </span>
                <p className="mt-1 text-sm text-[#F8FAFC]">
                  +91 73834 59916 • hello@streetview.studio
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 text-[#B89772]" />
              <div>
                <span className="block text-[10px] uppercase tracking-[0.24em] text-[#94A3B8]">
                  Response Window
                </span>
                <p className="mt-1 text-sm text-[#F8FAFC]">
                  Within 24 Business Hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Inquiry Form Section */}
      <ContactSection
        key={projectTypeParam || "default"}
        initialProjectType={projectTypeParam}
        showPageLink={false}
      />

      {/* Consultation FAQ Accordion */}
      <section className="border-t border-[#0F141C]/10 bg-[#F1F5F9] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[#8C6E4D]">
            <Compass className="h-3.5 w-3.5" />
            <span>Inquiry Guide</span>
          </div>
          <h2 className="font-serif-display mt-3 text-3xl font-light text-[#0F141C] md:text-4xl">
            FREQUENTLY ASKED QUESTIONS
          </h2>

          <div className="mt-10 divide-y divide-[#0F141C]/10 border-y border-[#0F141C]/10">
            {STUDIO_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif-display text-xl text-[#0F141C]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#B89772] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm font-light leading-relaxed text-[#576370]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton alwaysVisible />
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0F141C] text-[#F8FAFC]" />
      }
    >
      <ContactPageContent />
    </Suspense>
  );
}
