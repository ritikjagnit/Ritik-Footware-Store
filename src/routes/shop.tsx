import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import {
  Search,
  SlidersHorizontal,
  X,
  ArrowUpDown,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ProductCard } from "@/components/ProductCard";
import { useProducts, useCategories } from "@/lib/store-data";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const searchSchema = z.object({
  category: z.string().optional(),
  gender: z.string().optional(),
  q: z.string().optional(),
  brand: z.string().optional(),
});

export const Route = createFileRoute("/shop")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Shop Premium Footwear Online & In-Store — Ritik Footwear Store Palora" },
      {
        name: "description",
        content:
          "Browse our complete catalog of genuine Paragon shoes, men's formal footwear, ladies solea sandals, daily chappals and kids footwear. Order on WhatsApp with free Palora delivery and 7-day size exchange.",
      },
      {
        name: "keywords",
        content:
          "shop footwear Palora, buy Paragon shoes online, formal shoes Palora, sandals store Palora Maharashtra, chappal online order WhatsApp, kids shoes Bhandara, Paragon vertex sandals, solea ladies slippers",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Shop Footwear Collection — Ritik Footwear Palora" },
      {
        property: "og:description",
        content:
          "Paragon formal shoes, comfortable sandals, flip-flops & kids shoes in Palora. Filter by brand, size, price, and gender.",
      },
      { property: "og:url", content: "https://ritikfootwear.com/shop" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://ritikfootwear.com/assets/paragon-hero.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Shop Footwear — Ritik Footwear Store Palora" },
      { name: "twitter:description", content: "Full catalog of shoes, sandals & chappals with instant WhatsApp ordering." },
    ],
    links: [{ rel: "canonical", href: "https://ritikfootwear.com/shop" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Footwear Catalog — Ritik Footwear Store Palora",
          url: "https://ritikfootwear.com/shop",
          description: "Complete collection of genuine footwear for men, women, and kids in Palora, Maharashtra.",
          isPartOf: {
            "@type": "WebSite",
            name: "Ritik Footwear Store Palora",
            url: "https://ritikfootwear.com",
          },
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
                name: "Shop",
                item: "https://ritikfootwear.com/shop",
              },
            ],
          },
        }),
      },
    ],
  }),
  component: Shop,
});

const GENDERS = ["All", "Men", "Women", "Kids", "Unisex"];
const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-desc", label: "Highest Rated" },
  { value: "discount-desc", label: "Biggest Discount" },
];

function Shop() {
  const search = Route.useSearch();
  const { data: products = [], isLoading } = useProducts();
  const { data: categories = [] } = useCategories();

  const [query, setQuery] = useState(search.q ?? "");
  const [cat, setCat] = useState<string>(search.category ?? "All");
  const [gender, setGender] = useState<string>(search.gender ?? "All");
  const [selectedBrand, setSelectedBrand] = useState<string>(search.brand ?? "All");
  const [maxPrice, setMaxPrice] = useState(6000);
  const [sortBy, setSortBy] = useState("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Extract all unique brands
  const availableBrands = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.brand) set.add(p.brand);
    });
    return ["All", ...Array.from(set)];
  }, [products]);

  const resetAllFilters = () => {
    setQuery("");
    setCat("All");
    setGender("All");
    setSelectedBrand("All");
    setMaxPrice(6000);
    setSortBy("featured");
  };

  const hasActiveFilters =
    query !== "" ||
    cat !== "All" ||
    gender !== "All" ||
    selectedBrand !== "All" ||
    maxPrice < 6000 ||
    sortBy !== "featured";

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (cat !== "All" && p.category !== cat) return false;
      if (gender !== "All" && p.gender !== gender && p.gender !== "Unisex") return false;
      if (selectedBrand !== "All" && p.brand !== selectedBrand) return false;
      if ((p.offerPrice ?? p.price) > maxPrice) return false;
      if (query) {
        const fullText = `${p.name} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
        if (!fullText.includes(query.toLowerCase())) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      list.sort((a, b) => (a.offerPrice ?? a.price) - (b.offerPrice ?? b.price));
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => (b.offerPrice ?? b.price) - (a.offerPrice ?? a.price));
    } else if (sortBy === "rating-desc") {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "discount-desc") {
      const getDisc = (p: typeof a) =>
        p.offerPrice ? Math.round(100 - (p.offerPrice / p.price) * 100) : 0;
      list.sort((a, b) => getDisc(b) - getDisc(a));
    }

    return list;
  }, [products, cat, gender, selectedBrand, maxPrice, query, sortBy]);

  // Sidebar Filter Form Component
  const FilterControls = () => (
    <div className="space-y-5">
      {/* Search Input */}
      <div className="glass rounded-2xl p-4 border border-border/50">
        <label className="text-[11px] uppercase tracking-wider font-bold text-muted-foreground">
          Search Footwear
        </label>
        <div className="mt-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, brand, style..."
            className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-background/50 border border-border/60 text-xs focus:outline-none focus:border-primary"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <FilterGroup
        label="Category"
        options={["All", ...categories.map((c) => c.name)]}
        value={cat}
        onChange={(v) => {
          setCat(v);
        }}
      />

      {/* Gender Filter */}
      <FilterGroup
        label="Gender / Age"
        options={GENDERS}
        value={gender}
        onChange={(v) => {
          setGender(v);
        }}
      />

      {/* Brand Filter */}
      <FilterGroup
        label="Brand"
        options={availableBrands}
        value={selectedBrand}
        onChange={(v) => {
          setSelectedBrand(v);
        }}
      />

      {/* Price Slider */}
      <div className="glass rounded-2xl p-4 border border-border/50">
        <div className="flex justify-between items-center text-[11px] uppercase tracking-wider font-bold text-muted-foreground">
          <span>Max Price</span>
          <span className="text-foreground font-mono text-xs">₹{maxPrice.toLocaleString("en-IN")}</span>
        </div>
        <input
          type="range"
          min={300}
          max={6000}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(+e.target.value)}
          className="w-full mt-3 accent-primary cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
          <span>₹300</span>
          <span>₹6,000</span>
        </div>
      </div>

      {/* Reset Button */}
      {hasActiveFilters && (
        <button
          onClick={resetAllFilters}
          className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl glass border border-destructive/40 text-destructive text-xs font-semibold hover:bg-destructive/10 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset All Filters
        </button>
      )}
    </div>
  );

  return (
    <PageShell>
      <PageHeader
        eyebrow="Palora Catalog"
        title="Explore Complete Collection"
        subtitle="Filter by category, gender, brand, or price. All pairs available for instant WhatsApp booking."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        {/* Top Control Bar: Sort, Count, Mobile Filter Trigger */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-border/50">
          <div className="flex items-center gap-3">
            <span className="text-xs sm:text-sm font-medium text-muted-foreground">
              {isLoading ? (
                "Loading collection..."
              ) : (
                <>
                  Showing <strong className="text-foreground">{filtered.length}</strong> styles
                </>
              )}
            </span>

            {/* Mobile Filter Button */}
            <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass border border-primary/40 text-xs font-semibold text-primary"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Filters {hasActiveFilters && "•"}
                </button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[80vh] rounded-t-3xl p-6 bg-card overflow-y-auto">
                <SheetHeader className="mb-4">
                  <SheetTitle className="font-display text-xl font-bold">Filter Footwear</SheetTitle>
                </SheetHeader>
                <FilterControls />
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-full mt-6 py-3 rounded-full bg-gradient-ember text-background font-bold text-xs uppercase tracking-wider"
                >
                  View {filtered.length} Results
                </button>
              </SheetContent>
            </Sheet>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground hidden sm:inline">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-secondary/70 border border-border/60 rounded-xl px-3 py-1.5 text-xs font-semibold text-foreground focus:outline-none focus:border-primary cursor-pointer"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value} className="bg-card text-foreground">
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filter Pills Bar */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-[11px] text-muted-foreground uppercase tracking-wider">Active:</span>
            {cat !== "All" && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold">
                Category: {cat}
                <button onClick={() => setCat("All")}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {gender !== "All" && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold">
                Gender: {gender}
                <button onClick={() => setGender("All")}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {selectedBrand !== "All" && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold">
                Brand: {selectedBrand}
                <button onClick={() => setSelectedBrand("All")}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {query && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold">
                Query: "{query}"
                <button onClick={() => setQuery("")}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {maxPrice < 6000 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold">
                Under ₹{maxPrice}
                <button onClick={() => setMaxPrice(6000)}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button
              onClick={resetAllFilters}
              className="text-xs text-muted-foreground hover:text-foreground underline ml-2"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Main Grid with Sticky Desktop Sidebar */}
        <div className="grid lg:grid-cols-[260px_1fr] gap-8 items-start">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block space-y-5 sticky top-24">
            <FilterControls />
          </aside>

          {/* Product Cards Grid */}
          <div>
            {isLoading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="glass rounded-2xl h-80 animate-pulse" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="glass rounded-3xl p-12 text-center border border-border/50 max-w-md mx-auto my-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-secondary/80 mx-auto grid place-items-center text-muted-foreground">
                  <Search className="w-7 h-7" />
                </div>
                <h3 className="font-display text-xl font-bold">No Matching Footwear</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  We couldn't find any products matching your selected criteria. Try adjusting the
                  filters or search query.
                </p>
                <button
                  onClick={resetAllFilters}
                  className="px-6 py-2.5 rounded-full bg-gradient-ember text-background font-bold text-xs uppercase tracking-wider hover:opacity-90 transition"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filtered.map((p, i) => (
                  <ProductCard key={p.id} p={p} i={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="glass rounded-2xl p-4 border border-border/50">
      <label className="text-[11px] uppercase tracking-wider font-bold text-muted-foreground">
        {label}
      </label>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              value === o
                ? "bg-gradient-ember text-background font-bold shadow-sm"
                : "bg-secondary/60 text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
