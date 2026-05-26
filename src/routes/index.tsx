import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Truck, Shield, Zap, Star } from "lucide-react";
import heroImg from "@/assets/paragon-hero.png";
import { brands } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { STORE, waLink } from "@/lib/whatsapp";
import { useProducts, useCategories, useApprovedReviews, useSettings, waLinkFor } from "@/lib/store-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ritik Footwear Store Palora — Premium Footwear & More" },
      { name: "description", content: "Shop premium footwear in Palora, Maharashtra. Shoes, sandals, chappals & kids shoes. Order direct on WhatsApp." },
      { property: "og:title", content: "Ritik Footwear Store Palora" },
      { property: "og:description", content: "Premium footwear, modern designs, honest prices." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Counter({ value, label, suffix = "+" }: { value: number; label: string; suffix?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
      <div className="font-display text-3xl sm:text-4xl font-bold text-gradient-ember">{value.toLocaleString("en-IN")}{suffix}</div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{label}</div>
    </motion.div>
  );
}

function Home() {
  const { data: products = [] } = useProducts();
  const { data: categories = [] } = useCategories();
  const { data: reviews = [] } = useApprovedReviews();
  const { data: settings } = useSettings();

  const featured = products.slice(0, 4);
  const trending = products.slice(0, 6);
  const newest = products.filter((p) => p.badges?.includes("New" as any));
  const bestSellers = products.filter((p) => p.badges?.includes("Best Seller"));
  const limited = products.filter((p) => p.badges?.includes("Limited"));

  const heroTitle = settings?.hero_title || "Step into";
  const heroSubtitle = settings?.hero_subtitle || "Premium shoes, sandals, chappals and kids footwear — handpicked in Palora.";
  const ctaText = settings?.hero_cta_text || "Shop Collection";
  const ctaLink = settings?.hero_cta_link || "/shop";
  const heroImage = settings?.hero_image_url || heroImg;
  const waMsg = (m: string) => waLinkFor(settings?.whatsapp_number, m);

  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-screen pt-24 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-noir" />
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 items-center min-h-[calc(100vh-6rem)]">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="inline-block text-[11px] uppercase tracking-[0.3em] text-primary mb-6 px-3 py-1.5 rounded-full glass">
              ◉ New Season Drop — 2026
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] text-balance">
              {heroTitle} <span className="text-gradient-ember">fire.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-6 text-base sm:text-lg text-muted-foreground max-w-lg text-balance">{heroSubtitle}</motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3">
              <Link to={ctaLink} className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-ember text-background font-semibold text-sm glow-ember hover:scale-[1.02] transition">
                {ctaText} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href={waMsg("Hi! I'd like to browse your latest collection.")} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass font-semibold text-sm hover:bg-secondary transition">
                Order on WhatsApp
              </a>
            </motion.div>

            <div className="mt-12 grid grid-cols-3 gap-4 max-w-md">
              <Counter value={2400} label="Happy Customers" />
              <Counter value={products.length || 150} label="Products" />
              <Counter value={4.9} label="Rating" suffix="/5" />
            </div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.9, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: -6 }}
            transition={{ duration: 0.8, delay: 0.2 }} className="relative aspect-square">
            <div className="absolute inset-0 bg-gradient-ember rounded-full blur-[100px] opacity-40" />
            <img src={heroImage} alt="Premium footwear" width={1536} height={1536}
              className="relative w-full h-full object-contain float-y drop-shadow-[0_40px_60px_rgba(232,93,58,0.4)]" />
          </motion.div>
        </div>
      </section>

      {/* BRAND MARQUEE */}
      <section className="border-y border-border/50 py-6 overflow-hidden">
        <div className="flex marquee gap-16 whitespace-nowrap">
          {[...brands, ...brands].map((b, i) => (
            <span key={i} className="font-display font-bold text-xl sm:text-2xl text-muted-foreground tracking-tight">{b}</span>
          ))}
        </div>
      </section>

      {/* USP STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid sm:grid-cols-3 gap-4">
        {[
          { icon: Truck, title: "Free local delivery", text: "Within Palora & nearby" },
          { icon: Shield, title: "100% Genuine", text: "Trusted brands only" },
          { icon: Zap, title: "WhatsApp order", text: "Quick & easy checkout" },
        ].map((u, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.1 }} className="glass rounded-2xl p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-ember grid place-items-center text-background"><u.icon className="w-5 h-5" /></div>
            <div>
              <div className="font-semibold">{u.title}</div>
              <div className="text-sm text-muted-foreground">{u.text}</div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* FEATURED */}
      {featured.length > 0 && (
        <Section title="Featured Drops" subtitle="Our editors' picks for this season" cta={{ to: "/shop", label: "View all" }}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featured.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
          </div>
        </Section>
      )}

      {/* CATEGORIES */}
      {categories.length > 0 && (
        <Section title="Shop by Category" subtitle="Find your perfect pair">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {categories.map((c, i) => (
              <motion.div key={c.slug} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Link to="/shop" search={{ category: c.name }} className="block glass rounded-xl p-5 text-center hover:bg-gradient-ember hover:text-background transition group">
                  <div className="font-display font-bold text-base sm:text-lg">{c.name}</div>
                  <div className="text-xs text-muted-foreground group-hover:text-background/80 mt-1">{c.count} items</div>
                </Link>
              </motion.div>
            ))}
          </div>
        </Section>
      )}

      {/* TRENDING */}
      {trending.length > 0 && (
        <Section title="Trending Now" subtitle="What everyone in Palora is wearing">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {trending.slice(0, 6).map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
          </div>
        </Section>
      )}

      {/* LIMITED OFFER BANNER */}
      {settings?.show_offers_section !== false && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl p-8 sm:p-14 bg-gradient-ember text-background">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-black/20 blur-3xl" />
            <div className="relative max-w-2xl">
              <div className="text-[11px] uppercase tracking-[0.3em] font-semibold mb-3">Limited Time</div>
              <h3 className="font-display text-3xl sm:text-5xl font-bold leading-tight">Flat 30% off on selected footwear.</h3>
              <p className="mt-3 opacity-90">Hand-picked styles. While stocks last.</p>
              <Link to="/offers" className="inline-flex items-center gap-2 mt-6 px-5 py-3 rounded-full bg-background text-foreground font-semibold text-sm">
                See offers <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </section>
      )}

      {/* NEW + BEST */}
      {(newest.length > 0 || products.length > 0) && (
        <Section title="New Arrivals">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {newest.concat(products).slice(0, 4).map((p, i) => <ProductCard key={p.id + i} p={p} i={i} />)}
          </div>
        </Section>
      )}

      {bestSellers.length + limited.length > 0 && (
        <Section title="Best Sellers">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {bestSellers.concat(limited).slice(0, 3).map((p, i) => <ProductCard key={p.id + "b" + i} p={p} i={i} />)}
          </div>
        </Section>
      )}

      {/* TESTIMONIALS */}
      {settings?.show_reviews_section !== false && reviews.length > 0 && (
        <Section title="What customers say" subtitle="Real reviews from Palora and beyond">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {reviews.slice(0, 4).map((t, i) => (
              <motion.div key={t.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08 }} className="glass rounded-2xl p-6">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, k) => <Star key={k} className="w-4 h-4 fill-primary text-primary" />)}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">"{t.comment}"</p>
                <div className="mt-4 pt-4 border-t border-border/50">
                  <div className="font-semibold text-sm">{t.customer_name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>
      )}

      {/* MAP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-[11px] uppercase tracking-[0.3em] text-primary mb-3">Visit us</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">Find {settings?.site_name || STORE.shortName} in Palora.</h2>
            <p className="mt-3 text-muted-foreground">{settings?.contact_address || "Walk in, try on, take home. We're open all week."}</p>
            <div className="mt-6 flex gap-3">
              <a href={`tel:+${(settings?.whatsapp_number || STORE.intlPhone).replace(/\D/g, "")}`} className="px-5 py-3 rounded-full bg-gradient-ember text-background font-semibold text-sm">
                Call +91 {settings?.contact_phone || STORE.phone}
              </a>
              <a href={waMsg("Hi! What are your store hours?")} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-full glass font-semibold text-sm">WhatsApp</a>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden glass aspect-[4/3]">
            <iframe src={STORE.mapsEmbed} loading="lazy" className="w-full h-full" title="Store location" />
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-bold">Join the drop list.</h2>
        <p className="mt-3 text-muted-foreground">Be first to know about new arrivals and exclusive offers.</p>
        <form onSubmit={(e) => { e.preventDefault(); window.open(waMsg("Add me to the drop list please!"), "_blank"); }}
          className="mt-6 flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
          <input type="email" required placeholder="your@email.com"
            className="flex-1 px-4 py-3 rounded-full glass border border-border focus:outline-none focus:border-primary text-sm" />
          <button className="px-6 py-3 rounded-full bg-gradient-ember text-background font-semibold text-sm">Subscribe</button>
        </form>
      </section>
    </main>
  );
}

function Section({ title, subtitle, cta, children }: { title: string; subtitle?: string; cta?: { to: string; label: string }; children: React.ReactNode }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="flex items-end justify-between mb-8 gap-4">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-balance">{title}</h2>
          {subtitle && <p className="text-muted-foreground mt-2 text-sm sm:text-base">{subtitle}</p>}
        </div>
        {cta && (
          <Link to={cta.to} className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all">
            {cta.label} <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
