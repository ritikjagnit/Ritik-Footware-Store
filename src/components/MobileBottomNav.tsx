import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Compass, Heart, ShoppingBag, MessageCircle } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { STORE } from "@/lib/whatsapp";

export function MobileBottomNav() {
  const path = useRouterState({ select: (r) => r.location.pathname });
  const { cartCount, wishlistCount, setIsCartOpen, setIsWishlistOpen } = useCart();

  const isHome = path === "/";
  const isShop = path.startsWith("/shop") || path.startsWith("/categories");
  const isContact = path === "/contact";

  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-background/85 backdrop-blur-xl border-t border-border/60 px-2 py-1.5 shadow-[0_-8px_30px_rgba(0,0,0,0.5)]"
    >
      <div className="grid grid-cols-5 items-center justify-items-center max-w-md mx-auto">
        {/* Home */}
        <Link
          to="/"
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all duration-200 relative ${
            isHome ? "text-primary font-bold scale-105" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-tight">Home</span>
          {isHome && (
            <span className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full" />
          )}
        </Link>

        {/* Shop */}
        <Link
          to="/shop"
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all duration-200 relative ${
            isShop ? "text-primary font-bold scale-105" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Compass className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-tight">Shop</span>
          {isShop && (
            <span className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full" />
          )}
        </Link>

        {/* Wishlist */}
        <button
          onClick={() => setIsWishlistOpen(true)}
          className="flex flex-col items-center justify-center py-1 px-2 rounded-xl text-muted-foreground hover:text-foreground transition-all duration-200 relative"
          aria-label="Saved Wishlist"
        >
          <div className="relative">
            <Heart className="w-5 h-5 mb-0.5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-primary text-background font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center shadow">
                {wishlistCount > 9 ? "9+" : wishlistCount}
              </span>
            )}
          </div>
          <span className="text-[10px] tracking-tight">Saved</span>
        </button>

        {/* Bag / Cart */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center py-1 px-2 rounded-xl text-muted-foreground hover:text-foreground transition-all duration-200 relative"
          aria-label="Shopping Bag"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 mb-0.5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-gradient-ember text-background font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center shadow animate-pulse">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] tracking-tight">Bag</span>
        </button>

        {/* WhatsApp Direct */}
        <a
          href={`https://wa.me/${STORE.intlPhone}?text=${encodeURIComponent("Hi Ritik Footwear! I have a question about footwear in your store.")}`}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center py-1 px-2 rounded-xl text-muted-foreground hover:text-[#25D366] transition-all duration-200 relative"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 mb-0.5 text-[#25D366]" />
          <span className="text-[10px] tracking-tight text-[#25D366] font-medium">WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}

