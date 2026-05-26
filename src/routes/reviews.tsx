import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { useApprovedReviews } from "@/lib/store-data";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews — Ritik Footwear" },
      { name: "description", content: "Read what customers in Palora and across Maharashtra are saying about Ritik Footwear." },
      { property: "og:title", content: "Customer reviews" },
    ],
    links: [{ rel: "canonical", href: "/reviews" }],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  const { data: reviews = [] } = useApprovedReviews();
  const avg = reviews.length ? (reviews.reduce((s, t) => s + t.rating, 0) / reviews.length).toFixed(1) : "5.0";
  return (
    <PageShell>
      <PageHeader eyebrow="Trusted by hundreds" title="What our customers say." subtitle={`Average rating ${avg}/5 across ${reviews.length} verified reviews.`} />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {reviews.map((t, i) => (
          <motion.div key={t.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: (i % 6) * 0.06 }} className="glass rounded-2xl p-6 shadow-card">
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: t.rating }).map((_, k) => <Star key={k} className="w-4 h-4 fill-primary text-primary" />)}
            </div>
            {t.title && <div className="font-semibold mb-1">{t.title}</div>}
            <p className="text-sm text-muted-foreground leading-relaxed">"{t.comment}"</p>
            <div className="mt-4 pt-4 border-t border-border/50 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-ember grid place-items-center font-display font-bold text-background">
                {t.customer_name[0]}
              </div>
              <div>
                <div className="font-semibold text-sm">{t.customer_name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </PageShell>
  );
}
