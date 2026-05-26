import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail } from "lucide-react";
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
  const footerText = s?.footer_text || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`;

  return (
    <footer className="border-t border-border/50 bg-gradient-noir mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            {s?.logo_url ? (
              <img src={s.logo_url} alt={siteName} className="w-10 h-10 rounded-xl object-cover" />
            ) : (
              <img src={logoImg} alt={siteName} className="w-10 h-10 rounded-xl object-contain bg-white" />
            )}
            <div className="leading-tight">
              <div className="font-display font-bold">{siteName.split(" ")[0].toUpperCase()}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Footwear</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {s?.tagline || "Premium footwear for men, women & kids. Crafted with comfort, styled to perform."}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">Shop</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/shop" className="hover:text-primary transition">All Products</Link></li>
            <li><Link to="/categories" className="hover:text-primary transition">Categories</Link></li>
            <li><Link to="/offers" className="hover:text-primary transition">Offers & Deals</Link></li>
            <li><Link to="/reviews" className="hover:text-primary transition">Customer Reviews</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-primary" />{address}</li>
            <li><a href={telLink()} className="flex items-center gap-2 hover:text-primary"><Phone className="w-4 h-4 text-primary" />+91 {phone}</a></li>
            <li><a href={waLink("Hi! I'd like to know more.")} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary"><Mail className="w-4 h-4 text-primary" />WhatsApp us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">Follow</h4>
          <div className="flex gap-3">
            {ig && <a href={ig} target="_blank" rel="noreferrer" aria-label="Instagram" className="w-10 h-10 grid place-items-center rounded-full glass hover:bg-gradient-ember hover:text-background transition"><Instagram className="w-4 h-4" /></a>}
            {fb && <a href={fb} target="_blank" rel="noreferrer" aria-label="Facebook" className="w-10 h-10 grid place-items-center rounded-full glass hover:bg-gradient-ember hover:text-background transition"><Facebook className="w-4 h-4" /></a>}
            {yt && <a href={yt} target="_blank" rel="noreferrer" aria-label="YouTube" className="w-10 h-10 grid place-items-center rounded-full glass hover:bg-gradient-ember hover:text-background transition"><Youtube className="w-4 h-4" /></a>}
          </div>
        </div>
      </div>
      <div className="border-t border-border/50 py-6 text-center text-xs text-muted-foreground">{footerText}</div>
    </footer>
  );
}
