import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, ShoppingBag, Heart, Shield } from "lucide-react";
import { useEffect, useState } from "react";
import { useSettings } from "@/lib/store-data";
import { useAuth } from "@/lib/auth";
import { useCart } from "@/lib/cart-context";
import logoImg from "@/assets/logo.png";

const baseNav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/categories", label: "Categories" },
  { to: "/offers", label: "Offers" },
  { to: "/reviews", label: "Reviews" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = useRouterState({ select: (r) => r.location.pathname });
  const { data: settings } = useSettings();
  const { isAdmin } = useAuth();
  const { cartCount, wishlistCount, setIsCartOpen, setIsWishlistOpen } = useCart();

  const siteShort = (settings?.site_name || "RITIK").split(" ")[0].toUpperCase();
  const nav = isAdmin ? [...baseNav, { to: "/admin", label: "Admin" } as const] : baseNav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-border/50 shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo & Title */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative">
            {settings?.logo_url ? (
              <img
                src={settings.logo_url}
                alt={siteShort}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover ring-1 ring-border group-hover:ring-primary transition"
              />
            ) : (
              <img
                src={logoImg}
                alt={siteShort}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-contain bg-white ring-1 ring-border group-hover:ring-primary transition"
              />
            )}
            <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-green-500 ring-2 ring-background" />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-base sm:text-lg tracking-tight group-hover:text-primary transition">
              {siteShort} <span className="text-gradient-ember font-normal">FOOTWEAR</span>
            </div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-[0.25em] flex items-center gap-1">
              <span>Palora</span>
              <span>•</span>
              <span className="text-green-400 font-medium">Store Open</span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 glass px-3 py-1.5 rounded-full border border-border/60">
          {nav.map((n) => {
            const active = path === n.to;
            return (
              <Link
                key={n.to}
                to={n.to}
                className={`relative px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  active ? "text-foreground font-bold" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {n.label}
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-secondary shadow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Wishlist, Cart, Search, Mobile Hamburger */}
        <div className="flex items-center gap-2">
          {/* Search shortcut */}
          <Link
            to="/shop"
            aria-label="Search footwear"
            className="w-9 h-9 sm:w-10 sm:h-10 grid place-items-center rounded-full glass hover:bg-secondary text-muted-foreground hover:text-foreground transition"
          >
            <Search className="w-4 h-4" />
          </Link>

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={() => setIsWishlistOpen(true)}
            aria-label="Wishlist"
            className="relative w-9 h-9 sm:w-10 sm:h-10 grid place-items-center rounded-full glass hover:bg-secondary text-muted-foreground hover:text-primary transition"
          >
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-background font-bold text-[9px] rounded-full flex items-center justify-center shadow">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Bag / Cart Button */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Shopping Bag"
            className="relative w-9 h-9 sm:w-10 sm:h-10 grid place-items-center rounded-full glass hover:bg-secondary text-muted-foreground hover:text-foreground transition"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-ember text-background font-bold text-[9px] rounded-full flex items-center justify-center shadow animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Primary Shop Button (Desktop) */}
          <Link
            to="/shop"
            className="hidden xl:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-gradient-ember text-background hover:scale-[1.02] shadow-sm transition"
          >
            Shop Now
          </Link>

          {/* Mobile Menu Hamburger */}
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 grid place-items-center rounded-full glass hover:bg-secondary transition"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden glass border-t border-border/50 bg-background/95 backdrop-blur-2xl"
          >
            <div className="px-6 py-5 flex flex-col gap-1.5">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold transition ${
                    path === n.to
                      ? "bg-gradient-ember text-background font-bold shadow"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {n.label}
                </Link>
              ))}

              <div className="pt-3 mt-2 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-primary" /> Authorized Paragon Retailer
                </span>
                <span className="text-primary font-semibold">Palora, MH</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
