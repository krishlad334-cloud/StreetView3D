"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

const RAW_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917383459916"
).replace(/\D/g, "");
const WHATSAPP_NUMBER =
  RAW_NUMBER.length === 10 ? `91${RAW_NUMBER}` : RAW_NUMBER;

export const DEVANG_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Devang%20Mistry%20(StreetView%20Studio)%2C%20I%20would%20like%20to%20inquire%20about%20an%20interior%20design%20project.`;

export function WhatsAppButton({
  alwaysVisible = false,
}: {
  alwaysVisible?: boolean;
}) {
  const { scrollY } = useScrollProgress();
  const visible = alwaysVisible || scrollY > 500;

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          href={DEVANG_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Devang Mistry"
          className="fixed bottom-6 left-6 z-40 inline-flex items-center gap-2 border border-[#B89772]/60 bg-[#0F141C]/92 px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#F8FAFC] shadow-xl backdrop-blur-md transition-colors hover:bg-[#B89772] hover:text-[#0F141C]"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" />
          <span className="hidden sm:inline">WhatsApp • Devang</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
