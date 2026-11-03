import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Flame, Clock, Copy, Check, Sparkles, Tag, ArrowRight } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/lib/store-data";
import { AVAILABLE_COUPONS } from "@/lib/cart-context";
import { toast } from "sonner";

export const Route = createFileRoute("/offers")({
  head: () => ({
    meta: [
      { title: "Footwear Offers, Discounts & Coupons (Up to 30% OFF) — Ritik Footwear Palora" },
      {
        name: "description",
        content:
          "Exclusive footwear offers, seasonal discounts, and active coupon codes in Palora, Maharashtra. Save up to 30% on genuine Paragon formal shoes, sandals & chappals with free local delivery.",
      },
      {
        name: "keywords",
        content:
          "footwear offers Palora, shoe discounts Palora, Paragon sale Bhandara, shoes coupon codes, PALORA10 discount code, sandals offer Maharashtra, cheap chappals Palora",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Footwear Offers & Deals — Ritik Footwear Palora" },
      {
        property: "og:description",
        content: "Hot deals on Paragon formal shoes, ladies sandals, chappals & kids footwear. Up to 30% OFF.",
      },
      { property: "og:url", content: "https://ritikfootwear.com/offers" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Footwear Sale & Promo Codes — Ritik Footwear Palora" },
    ],
    links: [{ rel: "canonical", href: "https://ritikfootwear.com/offers" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SpecialAnnouncement",
          name: "Seasonal Footwear Mega Sale at Ritik Footwear Store Palora",
          text: "Get up to 30% discount on select Paragon formal shoes, sandals, and casual footwear with promo coupon codes PALORA10 and PARAGON50.",
          url: "https://ritikfootwear.com/offers",
          announcementLocation: {
            "@type": "LocalBusiness",
            name: "Ritik Footwear Store Palora",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Palora",
              addressRegion: "Maharashtra",
              addressCountry: "IN",
            },
          },
        }),
      },
    ],
  }),
  component: OffersPage,
});

function OffersPage() {
  const { data: products = [] } = useProducts();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [dealFilter, setDealFilter] = useState<"all" | "under500" | "under1000" | "highDiscount">("all");

  const onSale = products.filter((p) => p.offerPrice && p.offerPrice < p.price);

  const filteredDeals = onSale.filter((p) => {
    const finalPrice = p.offerPrice ?? p.price;
    const discount = p.offerPrice ? Math.round(100 - (p.offerPrice / p.price) * 100) : 0;
    if (dealFilter === "under500") return finalPrice <= 500;
    if (dealFilter === "under1000") return finalPrice <= 1000;
    if (dealFilter === "highDiscount") return discount >= 25;
    return true;
  });

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success(`Coupon code ${code} copied! Apply it in your bag.`);
    setTimeout(() => setCopiedCode(null), 3000);
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow="Mega Savings"
        title="Exclusive Deals & Offers"
        subtitle="Handpicked footwear at unmatched prices. Grab your pair with free local Palora delivery before stocks run out."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 space-y-12">
        {/* Hero Deal Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl p-8 sm:p-14 bg-gradient-to-r from-neutral-950 via-primary/30 to-neutral-900 border border-primary/40 text-foreground shadow-2xl"
        >
          <Flame className="absolute -top-10 -right-10 w-64 h-64 text-primary/15 pointer-events-none" />
          <div className="relative max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Palora Season Sale — 2026
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              Up to <span className="text-gradient-ember">30% OFF</span> on Paragon.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Discounts available across Men's Formals, Vertex Sandals, Solea Ladies wear, and Kids sneakers.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-green-400">
              <Clock className="w-4 h-4" /> Limited stock available at Palora Showroom
            </div>
          </div>
        </motion.div>

        {/* Promo Coupons Cards Strip */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Tag className="w-4 h-4 text-primary" />
            <h3 className="font-display font-bold text-lg text-foreground">
              Official Store Coupons
            </h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {AVAILABLE_COUPONS.map((coupon) => {
              const isCopied = copiedCode === coupon.code;
              return (
                <div
                  key={coupon.code}
                  className="glass rounded-2xl p-5 border border-border/60 hover:border-primary/50 transition-all flex flex-col justify-between shadow-card"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono font-bold text-base text-primary bg-primary/10 px-2.5 py-1 rounded-lg border border-primary/20">
                        {coupon.code}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-green-400 bg-green-500/10 px-2 py-0.5 rounded">
                        Active
                      </span>
                    </div>
                    <div className="font-bold text-sm text-foreground">{coupon.description}</div>
                    {coupon.minAmount && (
                      <div className="text-[11px] text-muted-foreground mt-1">
                        Min. order amount: ₹{coupon.minAmount}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => handleCopyCode(coupon.code)}
                    className="mt-4 w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl glass hover:bg-secondary text-xs font-bold transition"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-400" /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-muted-foreground" /> Copy Code
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Deal Filters */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="font-display text-2xl font-bold">
              Discounted Footwear ({filteredDeals.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Deals" },
                { id: "under500", label: "Under ₹500" },
                { id: "under1000", label: "Under ₹1,000" },
                { id: "highDiscount", label: "25%+ OFF" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setDealFilter(tab.id as any)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                    dealFilter === tab.id
                      ? "bg-gradient-ember text-background font-bold shadow"
                      : "glass text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredDeals.length === 0 ? (
            <div className="glass rounded-2xl p-12 text-center text-muted-foreground border border-border/50">
              No products found for this price tier. Check back soon for new discounts!
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredDeals.map((p, i) => (
                <ProductCard key={p.id} p={p} i={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
