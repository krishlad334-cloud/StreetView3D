"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Loader2, Send } from "lucide-react";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { submitContactInquiry } from "@/src/lib/api";

export const PROJECT_TYPES = [
  "Modern Villa / Estate",
  "Luxury Apartment / Penthouse",
  "Residential Interior Design",
  "Commercial Interior Design",
  "Luxury Home Design",
  "Modular Kitchen Design",
  "Bedroom Design",
  "Living Room Design",
  "Office Interior Design",
  "Turnkey Interior Solutions",
  "3D Visualization and Planning",
];

const BUDGET_RANGES = [
  "$50,000 – $125,000",
  "$125,000 – $300,000",
  "$300,000 – $650,000",
  "$650,000+",
];

interface ContactSectionProps {
  initialProjectType?: string;
  showPageLink?: boolean;
}

export function ContactSection({
  initialProjectType,
  showPageLink = true,
}: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType:
      initialProjectType && PROJECT_TYPES.includes(initialProjectType)
        ? initialProjectType
        : PROJECT_TYPES[0],
    location: "",
    budget: BUDGET_RANGES[1],
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      await submitContactInquiry(formData);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: PROJECT_TYPES[0],
        location: "",
        budget: BUDGET_RANGES[1],
        message: "",
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to send inquiry. Please verify all fields."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#F7F8FA] px-6 py-24 text-[#0D1117] md:py-32 lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#A9532E]">
            Private Consultation • StreetView
          </p>
          <h2 className="font-serif-display mt-4 text-4xl font-light leading-tight tracking-tight md:text-5xl">
            LET&apos;S DESIGN YOUR DREAM SPACE
          </h2>
          <p className="mt-6 text-sm font-light leading-relaxed text-[#576370] md:text-base">
            Share your architectural vision, timeline, and location. Founder{" "}
            <strong className="font-medium text-[#0D1117]">Devang Mistry</strong>{" "}
            and our senior design directors respond within 24 hours to arrange a
            private studio or virtual 3D briefing.
          </p>

          <div className="mt-10 space-y-5 border-t border-[#0D1117]/10 pt-8 text-sm">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.26em] text-[#A9532E]">
                Direct Studio Desk
              </span>
              <span className="mt-1 block text-[#0D1117]">
                hello@streetview.studio
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.26em] text-[#A9532E]">
                Principal Architect
              </span>
              <span className="mt-1 block text-[#0D1117]">
                Devang Mistry • Ahmedabad, Mumbai &amp; New York
              </span>
            </div>
          </div>

          {showPageLink && (
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 border border-[#0D1117]/20 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#0D1117] transition-colors hover:border-[#C86D44] hover:text-[#A9532E]"
            >
              Open Full Inquiry Studio Page
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        <div className="border border-[#0D1117]/10 bg-[#EEF1F5] p-8 md:p-10 lg:col-span-7">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C86D44] bg-[#C86D44]/15">
                  <CheckCircle2 className="h-8 w-8 text-[#A9532E]" />
                </div>
                <h3 className="font-serif-display mt-6 text-3xl text-[#0D1117]">
                  Inquiry Received
                </h3>
                <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-[#576370]">
                  Thank you for contacting StreetView. Devang Mistry&apos;s design
                  desk will review your brief and respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 border border-[#0D1117] px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-[#0D1117] transition-colors hover:bg-[#0D1117] hover:text-[#F7F8FA]"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[#576370]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Aarav Patel"
                      className="w-full border border-[#0D1117]/15 bg-[#F7F8FA] px-4 py-3 text-sm text-[#0D1117] outline-none transition-colors focus:border-[#C86D44]"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[#576370]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="aarav@domain.com"
                      className="w-full border border-[#0D1117]/15 bg-[#F7F8FA] px-4 py-3 text-sm text-[#0D1117] outline-none transition-colors focus:border-[#C86D44]"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[#576370]">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+91 98765 43210"
                      className="w-full border border-[#0D1117]/15 bg-[#F7F8FA] px-4 py-3 text-sm text-[#0D1117] outline-none transition-colors focus:border-[#C86D44]"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[#576370]">
                      Project Location *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                      placeholder="Ahmedabad / Mumbai / New York"
                      className="w-full border border-[#0D1117]/15 bg-[#F7F8FA] px-4 py-3 text-sm text-[#0D1117] outline-none transition-colors focus:border-[#C86D44]"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[#576370]">
                      Project Type *
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) =>
                        setFormData({ ...formData, projectType: e.target.value })
                      }
                      className="w-full border border-[#0D1117]/15 bg-[#F7F8FA] px-4 py-3 text-sm text-[#0D1117] outline-none transition-colors focus:border-[#C86D44]"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[#576370]">
                      Estimated Budget *
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) =>
                        setFormData({ ...formData, budget: e.target.value })
                      }
                      className="w-full border border-[#0D1117]/15 bg-[#F7F8FA] px-4 py-3 text-sm text-[#0D1117] outline-none transition-colors focus:border-[#C86D44]"
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-[#576370]">
                    Project Brief &amp; Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    minLength={10}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us about your property, architectural scope, square footage, and desired timeline..."
                    className="w-full border border-[#0D1117]/15 bg-[#F7F8FA] px-4 py-3 text-sm text-[#0D1117] outline-none transition-colors focus:border-[#C86D44]"
                  />
                </div>

                {errorMsg && (
                  <p className="border border-red-400/40 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-3 bg-[#0D1117] px-8 py-4 text-xs uppercase tracking-[0.26em] text-[#F7F8FA] transition-colors hover:bg-[#C86D44] disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Brief...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      Submit Project Inquiry
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
