import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell, PageHeader } from "@/components/PageShell";
import { useCategories, useProducts } from "@/lib/store-data";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Categories — Ritik Footwear" },
      { name: "description", content: "Shop by category: sneakers, running, formal, basketball, kids and casual footwear." },
      { property: "og:title", content: "Shop by category" },
    ],
    links: [{ rel: "canonical", href: "/categories" }],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  const { data: categories = [] } = useCategories();
  const { data: products = [] } = useProducts();
  return (
    <PageShell>
      <PageHeader eyebrow="Browse" title="Shop by Category" subtitle="Whatever your style — we've got the pair." />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {categories.map((c, i) => {
          const sample = products.find((p) => p.category === c.name);
          const img = c.image || sample?.image;
          return (
            <motion.div key={c.slug} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
              <Link to="/shop" search={{ category: c.name }} className="group block relative aspect-[4/3] rounded-2xl overflow-hidden glass shadow-card">
                <div className="absolute inset-0 bg-gradient-noir" />
                {img && (
                  <img src={img} alt={c.name} loading="lazy" width={1024} height={1024}
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="text-xs uppercase tracking-[0.2em] text-primary mb-1">{c.count} products</div>
                  <h3 className="font-display text-3xl font-bold group-hover:text-gradient-ember transition">{c.name}</h3>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </section>
    </PageShell>
  );
}
