import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { telLink, waLink } from "@/lib/whatsapp";

export function FloatingActions() {
  return (
    <aside aria-label="Quick contact" className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 flex flex-col gap-2.5">
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring" }}
        href={waLink("Hi! I'm interested in your footwear collection.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative w-12 h-12 md:w-14 md:h-14 grid place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all duration-300"
      >
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none" />
        <MessageCircle className="w-5 h-5 md:w-6 md:h-6 relative z-10" />
        <span className="absolute right-full mr-3 px-2.5 py-1 rounded-lg bg-card border border-border/80 text-foreground text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg hidden sm:block">
          WhatsApp Us
        </span>
      </motion.a>

      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, type: "spring" }}
        href={telLink()}
        aria-label="Call store"
        className="group relative w-12 h-12 md:w-14 md:h-14 grid place-items-center rounded-full bg-gradient-ember text-background shadow-[0_10px_25px_rgba(232,93,58,0.4)] hover:scale-110 active:scale-95 transition-all duration-300"
      >
        <Phone className="w-5 h-5 md:w-6 md:h-6" />
        <span className="absolute right-full mr-3 px-2.5 py-1 rounded-lg bg-card border border-border/80 text-foreground text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg hidden sm:block">
          Call Store (+91 7666407223)
        </span>
      </motion.a>
    </aside>
  );
}
