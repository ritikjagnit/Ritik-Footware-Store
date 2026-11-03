import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Star, ShoppingBag, MessageCircle, Check, Ruler, ArrowRight, Truck, Sparkles } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/lib/cart-context";
import { SizeGuideModal } from "@/components/SizeGuideModal";
import { buyOnWhatsApp } from "@/lib/whatsapp";

interface QuickViewModalProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuickViewModal({ product, open, onOpenChange }: QuickViewModalProps) {
  if (!product) return null;

  const { addToCart, setIsCartOpen } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || "8");
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || "Default");
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const discount = product.offerPrice
    ? Math.round(100 - (product.offerPrice / product.price) * 100)
    : 0;

  const currentPrice = product.offerPrice ?? product.price;

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      price: product.price,
      offerPrice: product.offerPrice,
      image: product.image,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    onOpenChange(false);
    setIsCartOpen(true);
  };

  const handleWhatsAppBuy = () => {
    const url = buyOnWhatsApp({
      name: product.name,
      price: currentPrice * quantity,
      size: selectedSize,
      color: selectedColor,
    });
    window.open(url, "_blank");
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-3xl bg-card border border-border/70 p-0 overflow-hidden sm:rounded-3xl max-h-[92vh] overflow-y-auto shadow-2xl">
          <div className="grid md:grid-cols-2">
            {/* Image Preview Side with Studio Spotlight */}
            <div className="relative aspect-square md:aspect-auto bg-gradient-to-b from-neutral-800/40 via-neutral-900/80 to-black/90 p-8 flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-border/50">
              <div className="absolute inset-8 rounded-full bg-radial from-white/[0.12] via-white/[0.02] to-transparent pointer-events-none" />

              {/* Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 pointer-events-none">
                {product.isPaloraChoice ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-neutral-950/90 text-amber-400 border border-amber-400/40 shadow-sm backdrop-blur">
                    <Sparkles className="w-3 h-3 text-amber-400" /> Palora's Choice
                  </span>
                ) : product.badges?.[0] ? (
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-gradient-ember text-background shadow">
                    {product.badges[0]}
                  </span>
                ) : null}
              </div>

              {discount > 0 && (
                <span className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-md text-[10px] font-bold bg-destructive text-destructive-foreground shadow">
                  -{discount}% OFF
                </span>
              )}

              <img
                src={product.image}
                alt={product.name}
                className="relative max-h-72 w-full object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.7)] transition-transform hover:scale-105 duration-300"
              />
            </div>

            {/* Info Side */}
            <div className="p-6 flex flex-col justify-between space-y-4">
              <div>
                <DialogHeader className="p-0 text-left">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-primary font-bold">
                    Brand: {product.brand} · {product.gender}
                  </div>
                  <DialogTitle className="font-display text-xl sm:text-2xl font-bold mt-1 text-foreground leading-snug">
                    {product.name}
                  </DialogTitle>
                </DialogHeader>

                {/* Star rating row */}
                <div className="flex items-center gap-1.5 mt-2 text-xs">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-3.5 h-3.5 ${
                          idx < Math.floor(product.rating)
                            ? "fill-amber-400 text-amber-400"
                            : "fill-amber-400/20 text-amber-400/30"
                        }`}
                      />
                    ))}
                    <span className="font-bold text-foreground ml-1">{product.rating}</span>
                  </div>
                  <span className="text-muted-foreground text-[11px]">
                    ({product.reviews.toLocaleString("en-IN")})
                  </span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-green-400 font-semibold text-[11px]">In Stock</span>
                </div>

                {/* Price block */}
                <div className="flex items-baseline gap-2 mt-3.5">
                  <span className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
                    ₹{currentPrice.toLocaleString("en-IN")}
                  </span>
                  {product.offerPrice && (
                    <>
                      <span className="text-xs text-muted-foreground line-through">
                        M.R.P.: ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs font-bold text-green-400">
                        Save {discount}%
                      </span>
                    </>
                  )}
                </div>

                {/* Delivery perk */}
                <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Truck className="w-3.5 h-3.5 text-green-400" />
                  <span>
                    <strong className="text-green-400">FREE Delivery</strong> to Palora
                  </span>
                </div>

                <p className="mt-2.5 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                {/* Size Selection */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="uppercase tracking-wider font-semibold text-muted-foreground">
                      Size (UK / India): <strong className="text-foreground">UK {selectedSize}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowSizeGuide(true)}
                      className="inline-flex items-center gap-1 text-primary hover:underline text-[11px]"
                    >
                      <Ruler className="w-3.5 h-3.5" /> Size Chart
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSelectedSize(s)}
                        className={`min-w-[2.5rem] py-1.5 px-3 rounded-xl text-xs font-bold transition-all ${
                          selectedSize === s
                            ? "bg-gradient-ember text-background shadow-md scale-105"
                            : "bg-secondary/70 hover:bg-secondary text-foreground border border-border/50"
                        }`}
                      >
                        UK {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Selection */}
                {product.colors && product.colors.length > 0 && (
                  <div className="mt-3">
                    <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-1.5">
                      Color: <strong className="text-foreground">{selectedColor}</strong>
                    </div>
                    <div className="flex gap-2">
                      {product.colors.map((c) => (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColor(c.name)}
                          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                            selectedColor === c.name ? "border-primary scale-110 shadow" : "border-border/60"
                          }`}
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        >
                          {selectedColor === c.name && (
                            <Check className="w-3 h-3 text-white drop-shadow" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2 border-t border-border/40">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-ember text-background font-bold text-xs shadow-md hover:scale-[1.01] transition"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsAppBuy}
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] text-white font-bold text-xs shadow-md hover:bg-[#20bd5a] transition"
                  >
                    <MessageCircle className="w-4 h-4" /> Buy on WhatsApp
                  </button>
                </div>

                <Link
                  to="/products/$slug"
                  params={{ slug: product.slug }}
                  onClick={() => onOpenChange(false)}
                  className="w-full text-center inline-flex items-center justify-center gap-1.5 py-1.5 text-xs text-muted-foreground hover:text-primary transition"
                >
                  View Full Product Details & Specs <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <SizeGuideModal
        open={showSizeGuide}
        onOpenChange={setShowSizeGuide}
        defaultGender={product.gender}
      />
    </>
  );
}
