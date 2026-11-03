import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Star,
  Heart,
  Eye,
  ShoppingBag,
  MessageCircle,
  Truck,
  Check,
  Sparkles,
} from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/lib/cart-context";
import { QuickViewModal } from "@/components/QuickViewModal";
import { buyOnWhatsApp } from "@/lib/whatsapp";

export function ProductCard({ p, i = 0 }: { p: Product; i?: number }) {
  const { isInWishlist, toggleWishlist, addToCart, setIsCartOpen } = useCart();
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const isWishlisted = isInWishlist(p.id);

  const discount = p.offerPrice ? Math.round(100 - (p.offerPrice / p.price) * 100) : 0;
  const currentPrice = p.offerPrice ?? p.price;
  const savings = p.offerPrice ? p.price - p.offerPrice : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productId: p.id,
      slug: p.slug,
      name: p.name,
      brand: p.brand,
      price: p.price,
      offerPrice: p.offerPrice,
      image: p.image,
      size: p.sizes[Math.floor(p.sizes.length / 2)] || "8",
      color: p.colors[0]?.name || "Default",
      quantity: 1,
    });
    setIsCartOpen(true);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist({
      id: p.id,
      slug: p.slug,
      name: p.name,
      brand: p.brand,
      price: p.price,
      offerPrice: p.offerPrice,
      image: p.image,
      category: p.category,
      rating: p.rating,
    });
  };

  const handleDirectWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = buyOnWhatsApp({
      name: p.name,
      price: currentPrice,
      size: p.sizes[Math.floor(p.sizes.length / 2)] || "8",
      color: p.colors[0]?.name || "Default",
    });
    window.open(url, "_blank");
  };

  const handleOpenQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewOpen(true);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
        className="group relative flex flex-col h-full"
      >
        <div className="relative rounded-2xl bg-card/95 border border-border/70 hover:border-primary/50 transition-all duration-300 shadow-md hover:shadow-2xl flex flex-col h-full overflow-hidden hover:-translate-y-1">
          {/* ================= CARD TOP: SHOE IMAGE BOX ================= */}
          <Link
            to="/products/$slug"
            params={{ slug: p.slug }}
            className="relative aspect-square overflow-hidden bg-gradient-to-b from-neutral-800/40 via-neutral-900/80 to-black/90 p-4 flex items-center justify-center block"
          >
            {/* Subtle Studio Spotlight so black/dark footwear pops vividly */}
            <div className="absolute inset-4 rounded-full bg-radial from-white/[0.12] via-white/[0.03] to-transparent pointer-events-none" />

            {/* Amazon-Style Badges */}
            <div className="absolute top-2.5 left-2.5 z-20 flex flex-col gap-1 pointer-events-none">
              {p.isPaloraChoice ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-neutral-900/90 text-amber-400 border border-amber-400/40 shadow-sm backdrop-blur">
                  <Sparkles className="w-3 h-3 text-amber-400" /> Palora's Choice
                </span>
              ) : p.badges?.[0] === "Best Seller" ? (
                <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#e85d3a] text-white shadow-sm">
                  #1 Best Seller
                </span>
              ) : p.badges?.[0] === "Hot" || p.badges?.[0] === "Limited" ? (
                <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-destructive text-white shadow-sm">
                  Limited Deal
                </span>
              ) : p.badges?.[0] ? (
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider glass text-foreground border border-border/60">
                  {p.badges[0]}
                </span>
              ) : null}
            </div>

            {/* Wishlist Heart Button */}
            <button
              onClick={handleWishlistToggle}
              className={`absolute top-2.5 right-2.5 z-30 w-8 h-8 rounded-full glass border border-border/60 grid place-items-center transition-all duration-200 ${
                isWishlisted
                  ? "bg-primary text-background scale-110 shadow-lg"
                  : "text-muted-foreground hover:text-primary hover:scale-110"
              }`}
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart
                className={`w-4 h-4 transition-transform ${
                  isWishlisted ? "fill-background scale-110" : ""
                }`}
              />
            </button>

            {/* Footwear Image */}
            <img
              src={p.image}
              alt={p.name}
              loading="lazy"
              width={500}
              height={500}
              className="relative max-h-full max-w-full object-contain p-2 transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_15px_25px_rgba(0,0,0,0.6)]"
            />

            {/* Quick View Button on Hover */}
            <div className="absolute inset-x-3 bottom-3 z-20 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-2 group-hover:translate-y-0">
              <button
                type="button"
                onClick={handleOpenQuickView}
                className="w-full py-2 px-3 rounded-xl glass bg-background/90 text-foreground text-xs font-semibold hover:bg-secondary flex items-center justify-center gap-1.5 shadow-lg border border-border/80"
              >
                <Eye className="w-3.5 h-3.5 text-primary" /> Quick View
              </button>
            </div>
          </Link>

          {/* ================= CARD BOTTOM: AMAZON DETAILS ================= */}
          <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
            <div>
              {/* Brand and Gender Tag */}
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="font-extrabold uppercase tracking-wider text-primary">
                  {p.brand}
                </span>
                <span className="text-muted-foreground text-[10px] uppercase tracking-wide">
                  {p.gender}
                </span>
              </div>

              {/* Title (Clean 2-line clamp like Amazon) */}
              <Link
                to="/products/$slug"
                params={{ slug: p.slug }}
                className="font-display font-semibold text-sm sm:text-base leading-snug line-clamp-2 text-foreground group-hover:text-primary transition-colors"
                title={p.name}
              >
                {p.name}
              </Link>

              {/* Amazon-Style Rating Row */}
              <div className="flex items-center gap-1.5 mt-1.5 text-xs">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-3.5 h-3.5 ${
                        idx < Math.floor(p.rating)
                          ? "fill-amber-400 text-amber-400"
                          : "fill-amber-400/20 text-amber-400/30"
                      }`}
                    />
                  ))}
                  <span className="font-bold text-foreground text-xs ml-1">{p.rating}</span>
                </div>
                <span className="text-muted-foreground text-[11px]">
                  ({p.reviews.toLocaleString("en-IN")})
                </span>
              </div>

              {/* Social Proof (Amazon: 600+ bought in past month) */}
              {p.boughtPastMonth && (
                <div className="text-[10px] text-muted-foreground mt-0.5 font-medium">
                  {p.boughtPastMonth}
                </div>
              )}

              {/* Amazon-Style Price Block */}
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="font-display text-lg sm:text-xl font-extrabold text-foreground">
                  ₹{currentPrice.toLocaleString("en-IN")}
                </span>
                {p.offerPrice && (
                  <>
                    <span className="text-xs text-muted-foreground line-through">
                      ₹{p.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs font-bold text-green-400">
                      ({discount}% off)
                    </span>
                  </>
                )}
              </div>

              {/* Amazon-Style Prime/Delivery Urgency */}
              <div className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground font-medium">
                <Truck className="w-3.5 h-3.5 text-green-400 shrink-0" />
                <span>
                  <strong className="text-green-400 font-semibold">FREE Delivery</strong> across Palora
                </span>
              </div>

              {/* Available Sizes preview */}
              <div className="mt-2 flex items-center gap-1 text-[10px] text-muted-foreground">
                <span className="font-semibold text-foreground">Sizes:</span>
                <div className="flex flex-wrap gap-1">
                  {p.sizes.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="px-1.5 py-0.5 rounded bg-secondary/80 font-medium text-foreground text-[10px]"
                    >
                      {s}
                    </span>
                  ))}
                  {p.sizes.length > 4 && (
                    <span className="text-muted-foreground font-semibold">+{p.sizes.length - 4}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Amazon-Style Action Buttons */}
            <div className="pt-2 border-t border-border/40 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleQuickAdd}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-gradient-ember text-background font-bold text-xs hover:opacity-90 shadow-sm transition active:scale-95"
              >
                <ShoppingBag className="w-3.5 h-3.5" /> Bag
              </button>

              <button
                type="button"
                onClick={handleDirectWhatsApp}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-[#25D366] text-white font-bold text-xs hover:bg-[#20bd5a] shadow-sm transition active:scale-95"
              >
                <MessageCircle className="w-3.5 h-3.5" /> Buy Now
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <QuickViewModal
        product={p}
        open={quickViewOpen}
        onOpenChange={setQuickViewOpen}
      />
    </>
  );
}
