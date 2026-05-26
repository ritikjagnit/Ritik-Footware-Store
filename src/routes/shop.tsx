import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { Search } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ProductCard } from "@/components/ProductCard";
import { useProducts, useCategories } from "@/lib/store-data";

const searchSchema = z.object({
  category: z.string().optional(),
  gender: z.string().optional(),
  q: z.string().optional(),
});

export const Route = createFileRoute("/shop")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Shop — Ritik Footwear Store Palora" },
      { name: "description", content: "Browse our complete collection of shoes, sandals, chappals, formals and kids footwear." },
      { property: "og:title", content: "Shop premium footwear" },
      { property: "og:description", content: "Shoes, sandals, chappals, formal & kids." },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
  component: Shop,
});

const genders = ["All", "Men", "Women", "Kids", "Unisex"];

function Shop() {
  const search = Route.useSearch();
  const { data: products = [], isLoading } = useProducts();
  const { data: categories = [] } = useCategories();
  const [query, setQuery] = useState(search.q ?? "");
  const [cat, setCat] = useState<string>(search.category ?? "All");
  const [gender, setGender] = useState<string>(search.gender ?? "All");
  const [maxPrice, setMaxPrice] = useState(10000);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (cat !== "All" && p.category !== cat) return false;
      if (gender !== "All" && p.gender !== gender) return false;
      if ((p.offerPrice ?? p.price) > maxPrice) return false;
      if (query && !`${p.name} ${p.brand}`.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [cat, gender, maxPrice, query, products]);

  return (
    <PageShell>
      <PageHeader eyebrow="Collection" title="Shop the entire range." subtitle="Filter by category, gender, price and find your fit." />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid lg:grid-cols-[260px_1fr] gap-6">
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="glass rounded-2xl p-4">
              <label className="text-[11px] uppercase tracking-wider text-muted-foreground">Search</label>
              <div className="mt-2 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-background/40 border border-border text-sm focus:outline-none focus:border-primary" />
              </div>
            </div>
            <FilterGroup label="Category" options={["All", ...categories.map((c) => c.name)]} value={cat} onChange={setCat} />
            <FilterGroup label="Gender" options={genders} value={gender} onChange={setGender} />
            <div className="glass rounded-2xl p-4">
              <label className="text-[11px] uppercase tracking-wider text-muted-foreground">Max price: ₹{maxPrice.toLocaleString("en-IN")}</label>
              <input type="range" min={500} max={10000} step={500} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)}
                className="w-full mt-3 accent-primary" />
            </div>
          </aside>

          <div>
            <div className="text-sm text-muted-foreground mb-4">{isLoading ? "Loading…" : `${filtered.length} products`}</div>
            {!isLoading && filtered.length === 0 ? (
              <div className="glass rounded-2xl p-12 text-center text-muted-foreground">No products match your filters.</div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filtered.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
              </div>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function FilterGroup({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="glass rounded-2xl p-4">
      <label className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</label>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button key={o} onClick={() => onChange(o)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
              value === o ? "bg-gradient-ember text-background" : "bg-background/40 text-muted-foreground hover:text-foreground"
            }`}>{o}</button>
        ))}
      </div>
    </div>
  );
}
