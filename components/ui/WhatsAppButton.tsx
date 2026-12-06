"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919825014092";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20StreetView%20Studio%20%2F%20Devang%20Mistry%2C%20I%20would%20like%20to%20inquire%20about%20an%20interior%20design%20project.`;

export function WhatsAppButton() {
  const { scrollY } = useScrollProgress();
  const visible = scrollY > 500;

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with StreetView Studio"
          className="fixed bottom-6 left-6 z-40 inline-flex items-center gap-2 border border-[#B89772]/60 bg-[#0F141C]/90 px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#F8FAFC] shadow-xl backdrop-blur-md transition-colors hover:bg-[#B89772] hover:text-[#0F141C]"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" />
          <span className="hidden sm:inline">WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
