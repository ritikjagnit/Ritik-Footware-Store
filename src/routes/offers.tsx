import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Flame, Clock } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/lib/store-data";

export const Route = createFileRoute("/offers")({
  head: () => ({
    meta: [
      { title: "Offers & Deals — Ritik Footwear" },
      { name: "description", content: "Limited-time discounts on premium sneakers, running shoes and formals." },
      { property: "og:title", content: "Hot deals on premium footwear" },
    ],
    links: [{ rel: "canonical", href: "/offers" }],
  }),
  component: OffersPage,
});

function OffersPage() {
  const { data: products = [] } = useProducts();
  const onSale = products.filter((p) => p.offerPrice && p.offerPrice < p.price);
  return (
    <PageShell>
      <PageHeader eyebrow="Limited Time" title="Hot deals, cooler prices." subtitle="Refreshed weekly. Grab them before they're gone." />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 space-y-12">
        <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl p-8 sm:p-12 bg-gradient-ember text-background">
          <Flame className="absolute -top-6 -right-6 w-48 h-48 opacity-10" />
          <div className="text-[11px] uppercase tracking-[0.3em] font-bold mb-2">Mega Sale</div>
          <h2 className="font-display text-4xl sm:text-6xl font-bold">Up to 30% off.</h2>
          <p className="mt-3 max-w-xl">Across sneakers, running and formal collections.</p>
          <div className="mt-6 flex gap-2 items-center text-sm font-semibold">
            <Clock className="w-4 h-4" /> Ends this month
          </div>
        </motion.div>

        {onSale.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center text-muted-foreground">No active offers right now. Check back soon.</div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {onSale.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
          </div>
        )}
      </section>
    </PageShell>
  );
}
