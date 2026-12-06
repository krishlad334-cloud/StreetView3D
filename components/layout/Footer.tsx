import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#B89772]/25 bg-[#0F141C] px-6 py-16 text-[#E1E6ED] lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <span className="font-serif-display text-2xl tracking-[0.26em] text-[#F8FAFC]">
            STREETVIEW
          </span>
          <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-[#94A3B8]">
            Founded by Principal Interior Architect Devang Mistry, StreetView
            crafts timeless residences, bespoke culinary spaces, and
            museum-grade commercial sanctuaries.
          </p>
        </div>

        <div>
          <h3 className="text-[11px] uppercase tracking-[0.28em] text-[#B89772]">
            Studios &amp; Direct
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm font-light text-[#CBD5E1]">
            <li>Navsari, Gujarat – 39645, India</li>
            <li>Mumbai • Lower Parel Design District</li>
            <li>New York • 458 Broome St, Tribeca</li>
            <li>hello@streetview.studio • +91 73834 59916</li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] uppercase tracking-[0.28em] text-[#B89772]">
            Navigation
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm font-light text-[#CBD5E1]">
            <li>
              <Link href="/#about" className="hover:text-[#B89772]">
                About StreetView
              </Link>
            </li>
            <li>
              <Link href="/#services" className="hover:text-[#B89772]">
                Our Services
              </Link>
            </li>
            <li>
              <Link href="/#portfolio" className="hover:text-[#B89772]">
                Selected Portfolio
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#B89772]">
                Inquiry &amp; Consultation
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#64748B] sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} StreetView Architectural Interiors • Led by Devang Mistry.</p>
        <p className="tracking-wider">CRAFTED FOR EXTRAORDINARY LIVING</p>
      </div>
    </footer>
  );
}
