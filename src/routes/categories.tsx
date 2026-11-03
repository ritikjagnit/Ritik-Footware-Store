import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { useCategories, useProducts } from "@/lib/store-data";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Footwear Categories — Shoes, Sandals, Chappals & Sneakers | Ritik Footwear Palora" },
      {
        name: "description",
        content:
          "Explore all footwear categories: Paragon formal shoes, men's sandals, ladies solea sandals, daily chappals, sneakers, and kids wear in Palora, Maharashtra. Honest local prices and free doorstep delivery.",
      },
      {
        name: "keywords",
        content:
          "footwear categories Palora, formal shoes categories, sandals types, Paragon chappals, ladies footwear varieties, kids footwear Palora Maharashtra, sneakers collection",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Footwear Categories — Ritik Footwear Store Palora" },
      { property: "og:description", content: "Formal shoes, sandals, chappals & sneakers for all ages." },
      { property: "og:url", content: "https://ritikfootwear.com/categories" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Footwear Categories — Ritik Footwear Palora" },
    ],
    links: [{ rel: "canonical", href: "https://ritikfootwear.com/categories" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Footwear Categories — Ritik Footwear Store Palora",
          url: "https://ritikfootwear.com/categories",
          description: "Browse footwear categories by style, comfort, and occasion in Palora, Maharashtra.",
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://ritikfootwear.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Categories",
                item: "https://ritikfootwear.com/categories",
              },
            ],
          },
        }),
      },
    ],
  }),
  component: CategoriesPage,
});

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  Shoes: "Elegant formal and oxford shoes built for office, celebrations and corporate style.",
  Sandals: "Ergonomic leather and PU sandals engineered for unmatched day-long walking comfort.",
  Chappals: "Sturdy, waterproof and cushioned daily slippers designed for rugged Indian conditions.",
  Sneakers: "Contemporary street sneakers and lifestyle shoes that complement any modern outfit.",
  Running: "Featherweight athletic trainers with energy-return soles for running and workouts.",
  Kids: "Durable, non-slip and flexible shoes designed to withstand all-day playtime.",
};

function CategoriesPage() {
  const { data: categories = [] } = useCategories();
  const { data: products = [] } = useProducts();

  return (
    <PageShell>
      <PageHeader
        eyebrow="Browse by Style"
        title="Explore Categories"
        subtitle="Whatever your daily walk calls for — we have the ideal pair crafted with genuine durability."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((c, i) => {
            const sample = products.find((p) => p.category === c.name) || products[i % products.length];
            const img = c.image || sample?.image;
            const desc =
              CATEGORY_DESCRIPTIONS[c.name] ||
              "High quality footwear curated for long-lasting comfort and honest local pricing.";

            return (
              <motion.div
                key={c.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  to="/shop"
                  search={{ category: c.name }}
                  className="group block relative aspect-[4/3] rounded-3xl overflow-hidden glass border border-border/50 hover:border-primary/50 shadow-card transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-noir" />
                  {img && (
                    <img
                      src={img}
                      alt={c.name}
                      loading="lazy"
                      width={800}
                      height={800}
                      className="absolute inset-0 w-full h-full object-contain p-6 opacity-65 group-hover:opacity-90 group-hover:scale-108 transition-all duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

                  {/* Category Details at Bottom */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-primary font-bold mb-1">
                      <Sparkles className="w-3 h-3" /> {c.count} items available
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground group-hover:text-gradient-ember transition-colors">
                      {c.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2 max-w-sm">
                      {desc}
                    </p>
                    <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:gap-2.5 transition-all">
                      Browse Collection <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
