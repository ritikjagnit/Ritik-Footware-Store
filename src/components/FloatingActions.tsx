import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { telLink, waLink } from "@/lib/whatsapp";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring" }}
        href={waLink("Hi! I'm interested in your footwear collection.")}
        target="_blank" rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-14 h-14 grid place-items-center rounded-full bg-[#25D366] text-white shadow-card hover:scale-110 transition-transform"
      >
        <span className="absolute inline-flex h-14 w-14 rounded-full bg-[#25D366] opacity-50 animate-ping" />
        <MessageCircle className="w-6 h-6 relative z-10" />
      </motion.a>
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, type: "spring" }}
        href={telLink()}
        aria-label="Call store"
        className="w-14 h-14 grid place-items-center rounded-full bg-gradient-ember text-background shadow-card hover:scale-110 transition-transform"
      >
        <Phone className="w-6 h-6" />
      </motion.a>
    </div>
  );
}
