import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube, MapPin, Phone, MessageCircle, ShieldCheck, Heart, Sparkles } from "lucide-react";
import { STORE, telLink, waLink } from "@/lib/whatsapp";
import { useSettings } from "@/lib/store-data";
import logoImg from "@/assets/logo.png";

export function Footer() {
  const { data: s } = useSettings();
  const siteName = s?.site_name || STORE.name;
  const phone = s?.contact_phone || STORE.phone;
  const address = s?.contact_address || STORE.address;
  const ig = s?.instagram_url || STORE.instagram;
  const fb = s?.facebook_url || STORE.facebook;
  const yt = s?.youtube_url;

  return (
    <footer className="border-t border-border/50 bg-gradient-noir mt-24 mb-16 md:mb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand & Story */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2.5">
            {s?.logo_url ? (
              <img src={s.logo_url} alt={siteName} className="w-10 h-10 rounded-xl object-cover ring-1 ring-border" />
            ) : (
              <img src={logoImg} alt={siteName} className="w-10 h-10 rounded-xl object-contain bg-white ring-1 ring-border" />
            )}
            <div className="leading-tight">
              <div className="font-display font-bold text-lg">{siteName.split(" ")[0].toUpperCase()} <span className="text-gradient-ember font-normal">FOOTWEAR</span></div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Palora, Maharashtra</div>
            </div>
          </Link>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {s?.tagline || "Official retailer for Paragon, Solea, Vertex and premium footwear in Palora. Quality you can trust, honest village prices."}
          </p>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass border border-primary/30 text-xs text-primary font-medium">
            <ShieldCheck className="w-3.5 h-3.5" /> 100% Genuine Brand Guarantee
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-bold text-sm mb-4 uppercase tracking-wider text-foreground">Explore Store</h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground">
            <li><Link to="/shop" className="hover:text-primary transition flex items-center gap-1.5">All Footwear</Link></li>
            <li><Link to="/categories" className="hover:text-primary transition">Categories & Styles</Link></li>
            <li><Link to="/offers" className="hover:text-primary transition flex items-center gap-1.5 text-gradient-ember font-semibold"><Sparkles className="w-3 h-3 text-primary" /> Active Offers & Deals</Link></li>
            <li><Link to="/reviews" className="hover:text-primary transition">Verified Customer Reviews</Link></li>
            <li><Link to="/about" className="hover:text-primary transition">Our Story & Heritage</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition">Store Location & Hours</Link></li>
          </ul>
        </div>

        {/* Categories Shortcut */}
        <div>
          <h4 className="font-display font-bold text-sm mb-4 uppercase tracking-wider text-foreground">Top Categories</h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground">
            <li><Link to="/shop" search={{ category: "Formal" }} className="hover:text-primary transition">Men's Formal Shoes</Link></li>
            <li><Link to="/shop" search={{ category: "Sandals" }} className="hover:text-primary transition">Paragon Vertex Sandals</Link></li>
            <li><Link to="/shop" search={{ category: "Sandals" }} className="hover:text-primary transition">Solea Ladies Sandals</Link></li>
            <li><Link to="/shop" search={{ category: "Chappals" }} className="hover:text-primary transition">Daily Comfort Chappals</Link></li>
            <li><Link to="/shop" search={{ category: "Kids" }} className="hover:text-primary transition">Kids Play Shoes</Link></li>
            <li><Link to="/shop" search={{ category: "Sneakers" }} className="hover:text-primary transition">Modern Sneakers</Link></li>
          </ul>
        </div>

        {/* Showroom Contact */}
        <div>
          <h4 className="font-display font-bold text-sm mb-4 uppercase tracking-wider text-foreground">Visit & Order</h4>
          <ul className="space-y-3 text-xs sm:text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
              <span>{address}</span>
            </li>
            <li>
              <a href={telLink()} className="flex items-center gap-2.5 hover:text-primary transition">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+91 {phone}</span>
              </a>
            </li>
            <li>
              <a href={waLink("Hi Ritik Footwear! I'd like to check if a footwear size is available.")} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 hover:text-[#25D366] transition">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <span className="text-[#25D366] font-semibold">WhatsApp Order (+91 {phone})</span>
              </a>
            </li>
          </ul>

          <div className="mt-4 pt-3 border-t border-border/40">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground mb-2">Connect With Us</div>
            <div className="flex gap-2">
              {ig && (
                <a href={ig} target="_blank" rel="noreferrer" aria-label="Instagram" className="w-9 h-9 grid place-items-center rounded-xl glass hover:bg-gradient-ember hover:text-background transition">
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {fb && (
                <a href={fb} target="_blank" rel="noreferrer" aria-label="Facebook" className="w-9 h-9 grid place-items-center rounded-xl glass hover:bg-gradient-ember hover:text-background transition">
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {yt && (
                <a href={yt} target="_blank" rel="noreferrer" aria-label="YouTube" className="w-9 h-9 grid place-items-center rounded-xl glass hover:bg-gradient-ember hover:text-background transition">
                  <Youtube className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal / Payment Strip */}
      <div className="border-t border-border/50 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-muted-foreground">
          <div>
            © {new Date().getFullYear()} {siteName}. All rights reserved. Handcrafted with <Heart className="w-3 h-3 inline text-red-500 fill-red-500 mx-0.5" /> in Palora, Maharashtra.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px]">
            <span className="bg-secondary/60 px-2 py-1 rounded">UPI Accepted</span>
            <span className="bg-secondary/60 px-2 py-1 rounded">PhonePe / GPay</span>
            <span className="bg-secondary/60 px-2 py-1 rounded">Cash on Delivery</span>
            <span className="bg-secondary/60 px-2 py-1 rounded">Free Local Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
