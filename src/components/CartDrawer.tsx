import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart-context";
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, MessageCircle, Tag, Check, Sparkles, MapPin } from "lucide-react";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    subtotal,
    discountAmount,
    total,
    generateWhatsAppOrderUrl,
  } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    if (applyCoupon(couponCode)) {
      setCouponCode("");
    }
  };

  const handleWhatsAppCheckout = () => {
    const url = generateWhatsAppOrderUrl(note, address);
    if (!url) return;
    window.open(url, "_blank");
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent side="right" className="w-full sm:max-w-md p-0 flex flex-col bg-card border-l border-border/70 z-50">
        {/* Drawer Header */}
        <SheetHeader className="p-5 border-b border-border/50 flex flex-row items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-ember grid place-items-center text-background">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <SheetTitle className="font-display text-lg font-bold">Your Bag</SheetTitle>
              <div className="text-xs text-muted-foreground">
                {cart.length === 0 ? "Empty" : `${cart.length} unique ${cart.length === 1 ? "item" : "items"}`}
              </div>
            </div>
          </div>
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="text-xs text-muted-foreground hover:text-destructive transition mr-6"
            >
              Clear all
            </button>
          )}
        </SheetHeader>

        {/* Free Delivery Bar */}
        <div className="bg-primary/10 border-b border-primary/20 px-4 py-2.5 flex items-center justify-between text-xs text-primary font-medium">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Free delivery across Palora & nearby!
          </span>
          <span className="font-bold text-[10px] uppercase tracking-wider bg-primary/20 px-2 py-0.5 rounded">Guaranteed</span>
        </div>

        {/* Items List */}
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-secondary/60 grid place-items-center mb-4">
              <ShoppingBag className="w-9 h-9 text-muted-foreground" />
            </div>
            <h3 className="font-display text-xl font-bold">Your bag is empty</h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs">
              Looks like you haven't added any footwear yet. Explore our latest arrivals from Paragon and more.
            </p>
            <Link
              to="/shop"
              onClick={() => setIsCartOpen(false)}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-ember text-background font-semibold text-sm shadow-card hover:scale-[1.02] transition"
            >
              Explore Collection <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.map((item) => {
              const itemPrice = item.offerPrice ?? item.price;
              return (
                <div
                  key={item.id}
                  className="glass rounded-xl p-3 border border-border/50 flex gap-3 relative group"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-background/50 shrink-0 border border-border/40">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain p-1"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-primary font-semibold">
                      {item.brand}
                    </div>
                    <h4 className="font-semibold text-sm truncate text-foreground">
                      {item.name}
                    </h4>
                    <div className="text-xs text-muted-foreground mt-0.5 flex items-center gap-2">
                      <span className="bg-secondary/70 px-1.5 py-0.5 rounded text-[11px]">Size UK {item.size}</span>
                      <span>{item.color}</span>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display font-bold text-sm">
                          ₹{(itemPrice * item.quantity).toLocaleString("en-IN")}
                        </span>
                        {item.offerPrice && (
                          <span className="text-[11px] text-muted-foreground line-through">
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-1.5 bg-secondary/80 rounded-lg p-0.5">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-background/50 transition"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-background/50 transition"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="absolute top-2.5 right-2.5 text-muted-foreground hover:text-destructive transition p-1"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}

            {/* Coupon Code Section */}
            <div className="pt-2">
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-green-500/10 border border-green-500/30 rounded-xl px-3 py-2 text-xs">
                  <div className="flex items-center gap-2 text-green-400 font-medium">
                    <Check className="w-4 h-4" />
                    <span>Coupon <strong>{appliedCoupon.code}</strong> applied (-₹{discountAmount.toLocaleString("en-IN")})</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-muted-foreground hover:text-destructive underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                    <input
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Coupon code (e.g. PALORA10)"
                      className="w-full pl-8 pr-3 py-2 rounded-xl bg-secondary/50 border border-border/50 text-xs uppercase focus:outline-none focus:border-primary"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-xl bg-secondary hover:bg-primary hover:text-primary-foreground text-xs font-semibold transition"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            {/* Address & Note inputs */}
            <div className="pt-2 space-y-2">
              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 w-3.5 h-3.5 text-muted-foreground" />
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Delivery address / landmark in Palora"
                  className="w-full pl-8 pr-3 py-2 rounded-xl bg-secondary/40 border border-border/50 text-xs focus:outline-none focus:border-primary"
                />
              </div>
              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Special notes (e.g. Call before delivery)"
                className="w-full px-3 py-2 rounded-xl bg-secondary/40 border border-border/50 text-xs focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        )}

        {/* Footer / Checkout */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-border/50 bg-background/80 backdrop-blur-md space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-400 font-medium">
                  <span>Discount</span>
                  <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between text-muted-foreground">
                <span>Delivery</span>
                <span className="text-green-400 font-semibold">FREE</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-foreground pt-1.5 border-t border-border/40">
                <span>Total Amount</span>
                <span className="font-display text-lg text-gradient-ember">
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <button
              onClick={handleWhatsAppCheckout}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-sm shadow-card transition-all transform hover:scale-[1.01]"
            >
              <MessageCircle className="w-5 h-5" />
              Order on WhatsApp (Instant Confirm)
            </button>
            <p className="text-[10px] text-center text-muted-foreground">
              Direct checkout with Ritik Footwear Store. Cash on delivery & UPI accepted.
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

