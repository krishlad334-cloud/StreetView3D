"use client";

import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919825014092";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20StreetView%20Studio%20%2F%20Devang%20Mistry%2C%20I%20would%20like%20to%20inquire%20about%20an%20interior%20design%20project.`;

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with StreetView Studio"
      className="fixed bottom-6 left-6 z-40 inline-flex items-center gap-2.5 border border-[#C86D44]/60 bg-[#0D1117]/90 px-4 py-2.5 text-xs uppercase tracking-[0.2em] text-[#F7F8FA] shadow-xl backdrop-blur-md transition-all duration-300 hover:bg-[#C86D44] hover:text-[#0D1117]"
    >
      <MessageCircle className="h-4 w-4 text-[#25D366]" />
      <span className="hidden sm:inline">WhatsApp Inquiry</span>
    </a>
  );
}
