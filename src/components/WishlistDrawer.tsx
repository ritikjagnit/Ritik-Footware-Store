import { Link } from "@tanstack/react-router";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart-context";
import { Heart, Trash2, ShoppingBag, ArrowRight, Star } from "lucide-react";

export function WishlistDrawer() {
  const { wishlist, isWishlistOpen, setIsWishlistOpen, toggleWishlist, addToCart } = useCart();

  const handleMoveToCart = (item: (typeof wishlist)[0]) => {
    addToCart({
      productId: item.id,
      slug: item.slug,
      name: item.name,
      brand: item.brand,
      price: item.price,
      offerPrice: item.offerPrice,
      image: item.image,
      size: "8", // default standard size
      color: "Default",
      quantity: 1,
    });
    toggleWishlist(item);
  };

  return (
    <Sheet open={isWishlistOpen} onOpenChange={setIsWishlistOpen}>
      <SheetContent side="right" className="w-full sm:max-w-md p-0 flex flex-col bg-card border-l border-border/70 z-50">
        <SheetHeader className="p-5 border-b border-border/50 flex flex-row items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/20 text-primary grid place-items-center">
              <Heart className="w-4 h-4 fill-primary" />
            </div>
            <div>
              <SheetTitle className="font-display text-lg font-bold">Saved Wishlist</SheetTitle>
              <div className="text-xs text-muted-foreground">
                {wishlist.length === 0 ? "No saved items" : `${wishlist.length} ${wishlist.length === 1 ? "item" : "items"}`}
              </div>
            </div>
          </div>
        </SheetHeader>

        {wishlist.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-secondary/60 grid place-items-center mb-4 text-muted-foreground">
              <Heart className="w-9 h-9" />
            </div>
            <h3 className="font-display text-xl font-bold">Your wishlist is empty</h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs">
              Save your favorite footwear designs by tapping the heart icon on any product.
            </p>
            <Link
              to="/shop"
              onClick={() => setIsWishlistOpen(false)}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-ember text-background font-semibold text-sm shadow-card hover:scale-[1.02] transition"
            >
              Start Exploring <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {wishlist.map((item) => {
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
                    <Link
                      to="/products/$slug"
                      params={{ slug: item.slug }}
                      onClick={() => setIsWishlistOpen(false)}
                      className="font-semibold text-sm truncate text-foreground hover:text-primary transition block"
                    >
                      {item.name}
                    </Link>

                    <div className="flex items-center gap-1 my-1 text-[11px] text-muted-foreground">
                      <Star className="w-3 h-3 fill-primary text-primary" />
                      <span>{item.rating}</span>
                      <span>·</span>
                      <span>{item.category}</span>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display font-bold text-sm">
                          ₹{itemPrice.toLocaleString("en-IN")}
                        </span>
                        {item.offerPrice && (
                          <span className="text-[11px] text-muted-foreground line-through">
                            ₹{item.price.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => handleMoveToCart(item)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-ember text-background text-xs font-semibold hover:opacity-90 transition"
                      >
                        <ShoppingBag className="w-3 h-3" /> Add to Bag
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleWishlist(item)}
                    className="absolute top-2.5 right-2.5 text-muted-foreground hover:text-destructive transition p-1"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

