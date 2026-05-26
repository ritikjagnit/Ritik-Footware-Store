import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="pt-24"
    >
      {children}
    </motion.main>
  );
}

export function PageHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative max-w-3xl"
      >
        {eyebrow && (
          <div className="inline-block text-[11px] uppercase tracking-[0.3em] text-primary mb-4 px-3 py-1 rounded-full glass">
            {eyebrow}
          </div>
        )}
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-balance">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-muted-foreground text-balance">{subtitle}</p>
        )}
      </motion.div>
    </section>
  );
}
