import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Star, ShoppingBag, MessageCircle, Truck, RotateCw, Shield, Loader2 } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { ProductCard } from "@/components/ProductCard";
import { useProduct, useProducts } from "@/lib/store-data";
import { buyOnWhatsApp } from "@/lib/whatsapp";

export const Route = createFileRoute("/products/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.slug.replace(/-/g, " ")} — Ritik Footwear` },
      { property: "og:type", content: "product" },
    ],
    links: [{ rel: "canonical", href: `/products/${params.slug}` }],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: p, isLoading } = useProduct(slug);
  const { data: all = [] } = useProducts();
  const [size, setSize] = useState<string>("");
  const [color, setColor] = useState<string>("");
  const [zoom, setZoom] = useState(false);

  if (isLoading) {
    return <PageShell><div className="min-h-[60vh] grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div></PageShell>;
  }

  if (!p) {
    return (
      <PageShell>
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <h1 className="font-display text-4xl font-bold">Product not found</h1>
          <Link to="/shop" className="mt-6 inline-block px-5 py-3 rounded-full bg-gradient-ember text-background font-semibold text-sm">Back to shop</Link>
        </div>
      </PageShell>
    );
  }

  const activeSize = size || p.sizes[Math.floor(p.sizes.length / 2)];
  const activeColor = color || p.colors[0]?.name || "";
  const discount = p.offerPrice ? Math.round(100 - (p.offerPrice / p.price) * 100) : 0;
  const related = all.filter((r) => r.id !== p.id && r.category === p.category).slice(0, 4);

  return (
    <PageShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-2 gap-10 lg:gap-16">
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
          className="relative aspect-square rounded-3xl overflow-hidden glass cursor-zoom-in" onClick={() => setZoom((z) => !z)}>
          <div className="absolute inset-0 bg-gradient-noir" />
          <div className="absolute -inset-10 bg-gradient-ember opacity-30 blur-3xl" />
          <img src={p.image} alt={p.name} width={1024} height={1024}
            className={`relative w-full h-full object-contain p-8 transition-transform duration-500 ${zoom ? "scale-150" : "scale-100"}`} />
          {p.badges?.[0] && (
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-ember text-background">
              {p.badges[0]}
            </span>
          )}
        </motion.div>

        <div>
          <div className="text-[11px] uppercase tracking-[0.3em] text-primary mb-2">{p.brand} · {p.gender}</div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-balance">{p.name}</h1>

          <div className="flex items-center gap-2 mt-3 text-sm">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span className="font-semibold">{p.rating}</span>
            <span className="text-muted-foreground">({p.reviews} reviews)</span>
            <span className="mx-2 text-muted-foreground">·</span>
            <span className={`${p.stock > 0 ? "text-green-400" : "text-destructive"} font-medium`}>
              {p.stock > 0 ? `In stock (${p.stock})` : "Out of stock"}
            </span>
          </div>

          <p className="mt-5 text-muted-foreground leading-relaxed">{p.description}</p>

          <div className="mt-6 flex items-end gap-3">
            <span className="font-display text-4xl font-bold">₹{(p.offerPrice ?? p.price).toLocaleString("en-IN")}</span>
            {p.offerPrice && (
              <>
                <span className="text-lg text-muted-foreground line-through mb-1">₹{p.price.toLocaleString("en-IN")}</span>
                <span className="text-sm font-semibold text-green-400 mb-1.5">Save {discount}%</span>
              </>
            )}
          </div>

          <div className="mt-8">
            <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Color: <span className="text-foreground font-medium">{activeColor}</span></div>
            <div className="flex gap-2">
              {p.colors.map((c) => (
                <button key={c.name} onClick={() => setColor(c.name)} aria-label={c.name}
                  className={`w-10 h-10 rounded-full border-2 transition ${activeColor === c.name ? "border-primary scale-110" : "border-border"}`}
                  style={{ background: c.hex }} />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Size (UK)</div>
            <div className="flex flex-wrap gap-2">
              {p.sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)}
                  className={`min-w-[3rem] px-4 py-2.5 rounded-lg font-semibold text-sm transition ${
                    activeSize === s ? "bg-gradient-ember text-background" : "glass hover:bg-secondary"
                  }`}>{s}</button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <a href={buyOnWhatsApp({ name: p.name, price: p.offerPrice ?? p.price, size: activeSize, color: activeColor })} target="_blank" rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-[#25D366] text-white font-semibold glow-ember">
              <MessageCircle className="w-5 h-5" /> Buy on WhatsApp
            </a>
            <button onClick={() => window.open(buyOnWhatsApp({ name: p.name, price: p.offerPrice ?? p.price, size: activeSize, color: activeColor }), "_blank")}
              className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-gradient-ember text-background font-semibold">
              <ShoppingBag className="w-5 h-5" /> Inquire to Buy
            </button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 text-xs">
            {[{ icon: Truck, t: "Local delivery" }, { icon: RotateCw, t: "Easy returns" }, { icon: Shield, t: "Genuine product" }].map((f, i) => (
              <div key={i} className="glass rounded-xl p-3 text-center">
                <f.icon className="w-4 h-4 mx-auto mb-1 text-primary" />
                <div className="text-muted-foreground">{f.t}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6">You may also like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((r, i) => <ProductCard key={r.id} p={r} i={i} />)}
          </div>
        </section>
      )}
    </PageShell>
  );
}
