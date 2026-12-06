"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ solidDefault = false }: { solidDefault?: boolean }) {
  const { scrollY } = useScrollProgress();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isScrolled = solidDefault || scrollY > 60;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "border-b border-white/10 bg-[#0D1117]/90 py-3.5 backdrop-blur-xl"
          : "bg-gradient-to-b from-[#0D1117]/75 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Clean Editorial Studio Wordmark */}
        <Link href="/" className="group leading-none">
          <span className="font-serif-display block text-xl tracking-[0.28em] text-[#F7F8FA] transition-colors group-hover:text-[#C86D44]">
            STREETVIEW
          </span>
          <span className="mt-1 block text-[9px] uppercase tracking-[0.34em] text-[#94A3B8]">
            Architectural Interiors
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative text-xs uppercase tracking-[0.22em] text-[#E1E6ED] transition-colors hover:text-[#C86D44] after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#C86D44] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="border border-[#C86D44]/85 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-[#F7F8FA] transition-all duration-300 hover:bg-[#C86D44] hover:text-[#0D1117]"
          >
            Book a Consultation
          </Link>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center border border-white/15 text-[#F7F8FA] lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-white/10 bg-[#0D1117]/96 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col space-y-4 px-6 py-8">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm uppercase tracking-[0.25em] text-[#E1E6ED] hover:text-[#C86D44]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-block border border-[#C86D44] bg-[#C86D44]/15 px-5 py-3 text-center text-xs uppercase tracking-[0.22em] text-[#F7F8FA]"
              >
                Book a Consultation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
