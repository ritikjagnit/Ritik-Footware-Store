import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Zap,
  Star,
  Sparkles,
  Clock,
  CheckCircle2,
  Phone,
  MessageCircle,
  HelpCircle,
  ChevronDown,
  Gift,
  Ruler,
  Layers,
  Award,
} from "lucide-react";
import { useState, useEffect } from "react";
import heroImg from "@/assets/paragon-hero.png";
import heroAirJordan from "@/assets/hero-air-jordan.png";
import p1 from "@/assets/paragon-1.png";
import p2 from "@/assets/paragon-2.png";
import p3 from "@/assets/paragon-3.png";
import p4 from "@/assets/paragon-4.png";
import p5 from "@/assets/paragon-5.png";
import p6 from "@/assets/paragon-6.png";
import { SizeGuideModal } from "@/components/SizeGuideModal";
import { brands } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { STORE, waLink } from "@/lib/whatsapp";
import {
  useProducts,
  useCategories,
  useApprovedReviews,
  useSettings,
  waLinkFor,
} from "@/lib/store-data";
import { toast } from "sonner";

const HOMEPAGE_KEYWORDS = [
  "Ritik Footwear Store Palora",
  "Paragon shoes Palora",
  "footwear shop in Palora",
  "best shoes store near me Palora",
  "Paragon solea sandals",
  "Paragon vertex sandals",
  "men formal shoes Palora",
  "ladies footwear shop Palora",
  "kids school shoes Palora",
  "chappal shop Palora Maharashtra",
  "footwear order on WhatsApp Palora",
  "Paragon dealer Bhandara",
  "Mohadi footwear store",
  "Tumsar shoe shop",
  "Vidarbha shoe stores",
  "local footwear home delivery"
].join(", ");

const FAQS = [
  {
    q: "Can I exchange if the shoe or sandal size does not fit?",
    a: "Yes, absolutely! We offer a hassle-free 7-day size exchange across Palora and nearby villages. Just send us a message on WhatsApp, and we will arrange the right size for you promptly.",
  },
  {
    q: "How does ordering on WhatsApp work?",
    a: "Browse any product on our store, click 'Add to Bag' or 'Order on WhatsApp'. Your full order details, chosen size, and price will automatically populate in a WhatsApp message to our store. We confirm availability and dispatch your order immediately!",
  },
  {
    q: "Are all products original Paragon and genuine brands?",
    a: "Yes! Ritik Footwear Store is an authorized retailer for Paragon, Paragon Solea, Paragon Vertex, and other trusted national footwear brands. Every pair is 100% genuine with official brand packaging and manufacturer warranty.",
  },
  {
    q: "What payment options are accepted?",
    a: "We accept Cash on Delivery (COD) for local deliveries, as well as all major UPI apps (Google Pay, PhonePe, Paytm, BHIM) and net banking.",
  },
  {
    q: "Where is the physical store located and what are the timings?",
    a: "Our showroom is located on Main Road, Palora, Maharashtra. We are open all 7 days a week from 9:00 AM to 9:30 PM. Walk in anytime to try on your favorite pairs!",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ritik Footwear Store Palora — Premium Shoes, Paragon Sandals, Chappals & Kids" },
      {
        name: "description",
        content:
          "Shop 100% genuine footwear in Palora, Maharashtra. Official Paragon collection, men's formal shoes, ladies sandals, daily chappals, sneakers & kids shoes. Fast local doorstep delivery and direct WhatsApp ordering.",
      },
      { name: "keywords", content: HOMEPAGE_KEYWORDS },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:title", content: "Ritik Footwear Store Palora — Luxury & Everyday Footwear" },
      {
        property: "og:description",
        content:
          "Discover premier footwear from Paragon and top national brands at honest local prices in Palora, Maharashtra. Order directly on WhatsApp.",
      },
      { property: "og:url", content: "https://ritikfootwear.com/" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://ritikfootwear.com/assets/paragon-hero.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Ritik Footwear Store Palora — Premium Footwear" },
      { name: "twitter:description", content: "Official Paragon dealer in Palora. Shoes, sandals & chappals with fast delivery." },
      { name: "twitter:image", content: "https://ritikfootwear.com/assets/paragon-hero.png" },
    ],
    links: [{ rel: "canonical", href: "https://ritikfootwear.com/" }],
    scripts: [
      // FAQPage Schema for Google Rich Search Results
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        }),
      },
      // ItemList Schema for Featured Products Carousel in SERP
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Featured Footwear at Ritik Footwear Store Palora",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Paragon Max Men's Formal",
              url: "https://ritikfootwear.com/products/paragon-max-mens-formal",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Paragon Vertex Men's Sandals",
              url: "https://ritikfootwear.com/products/paragon-vertex-mens-sandals",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Paragon Solea Ladies' Sandals",
              url: "https://ritikfootwear.com/products/paragon-solea-ladies-sandals",
            },
            {
              "@type": "ListItem",
              position: 4,
              name: "Paragon Kids' Play Shoes",
              url: "https://ritikfootwear.com/products/paragon-kids-play-shoes",
            },
            {
              "@type": "ListItem",
              position: 5,
              name: "Paragon Solea Ladies' Chappal",
              url: "https://ritikfootwear.com/products/paragon-solea-ladies-chappal",
            },
            {
              "@type": "ListItem",
              position: 6,
              name: "Paragon Vertex Men's Chappal",
              url: "https://ritikfootwear.com/products/paragon-vertex-mens-chappal",
            },
          ],
        }),
      },
    ],
  }),
  component: Home,
});

function Counter({
  value,
  label,
  suffix = "+",
}: {
  value: number | string;
  label: string;
  suffix?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center p-3 rounded-2xl glass border border-border/40"
    >
      <div className="font-display text-2xl sm:text-3xl font-bold text-gradient-ember">
        {typeof value === "number" ? value.toLocaleString("en-IN") : value}
        {suffix}
      </div>
      <div className="text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground mt-0.5">
        {label}
      </div>
    </motion.div>
  );
}

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 36,
    seconds: 45,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold">
      <span className="bg-black/30 backdrop-blur px-2.5 py-1.5 rounded-lg border border-white/10">
        {String(timeLeft.hours).padStart(2, "0")}h
      </span>
      <span>:</span>
      <span className="bg-black/30 backdrop-blur px-2.5 py-1.5 rounded-lg border border-white/10">
        {String(timeLeft.minutes).padStart(2, "0")}m
      </span>
      <span>:</span>
      <span className="bg-black/30 backdrop-blur px-2.5 py-1.5 rounded-lg border border-white/10 text-primary">
        {String(timeLeft.seconds).padStart(2, "0")}s
      </span>
    </div>
  );
}

const HERO_MODELS = [
  {
    id: "air-jordan",
    name: "Nike Air Jordan 1 Retro High OG",
    shortName: "Nike Air Jordan 1",
    badge: "🔥 Iconic Brand Drop",
    sub: "Premium Tumbled Leather • Encapsulated Air-Sole Unit",
    price: 3499,
    mrp: 4999,
    image: heroAirJordan,
    category: "Sneakers",
    slug: "nike-air-jordan-1-retro",
    tagline: "The World's Most Coveted Sneaker Silhouette",
    highlights: [
      { label: "Encapsulated Air Cushion", icon: "⚡" },
      { label: "100% Authentic Brand Drop", icon: "🛡️" },
      { label: "Solid Rubber Cupsole Grip", icon: "🌧️" },
      { label: "Special Drop • Code: PALORA10", icon: "🎁" },
    ],
  },
  {
    id: "stimulus",
    name: "Paragon Stimulus Lightweight Runner",
    shortName: "Stimulus Runner",
    badge: "Sports Edition",
    sub: "Air-Flow Engineered Mesh • Dynamic High-Traction Outsole",
    price: 1199,
    mrp: 1599,
    image: p4,
    category: "Sneakers",
    slug: "paragon-stimulus-running-shoes",
    tagline: "Engineered for Morning Walks, Gym & Fast Movement",
    highlights: [
      { label: "Responsive Energy Return", icon: "⚡" },
      { label: "High-Flow Breathable Mesh", icon: "💨" },
      { label: "Shock Absorption Heel", icon: "🏃" },
      { label: "Lightweight 240g", icon: "🪶" },
    ],
  },
  {
    id: "formal",
    name: "Paragon Max Formal Derby",
    shortName: "Max Formal",
    badge: "Executive Class",
    sub: "High-Gloss Finish • Orthopedic Soft Cushion Insole",
    price: 1499,
    mrp: 1999,
    image: p1,
    category: "Formal",
    slug: "paragon-max-mens-formal",
    tagline: "Handcrafted Elegance for Office & Celebrations",
    highlights: [
      { label: "Orthopedic Memory Foam", icon: "⚡" },
      { label: "Scuff & Crease Resistant", icon: "🛡️" },
      { label: "Breathable Leather Lining", icon: "💨" },
      { label: "Palora Choice", icon: "⭐" },
    ],
  },
  {
    id: "solea",
    name: "Paragon Solea Elegance",
    shortName: "Solea Elegance",
    badge: "Women's Choice",
    sub: "Featherlight Comfort Footbed • Metallic Accents",
    price: 599,
    mrp: 799,
    image: p3,
    category: "Sandals",
    slug: "paragon-solea-womens-sandals",
    tagline: "Pure Grace & All-Day Cloud Walking",
    highlights: [
      { label: "Featherlight Zero-Fatigue", icon: "🪶" },
      { label: "Soft Padded Straps", icon: "✨" },
      { label: "Anti-Skid Texture", icon: "🛡️" },
      { label: "Festive & Casual Wear", icon: "🌸" },
    ],
  },
  {
    id: "vertex",
    name: "Paragon Vertex Rugged Sandal",
    shortName: "Vertex Sandal",
    badge: "Palora Best Seller",
    sub: "All-Terrain Polyurethane Sole • Extra Heel Cushion",
    price: 499,
    mrp: 699,
    image: p2,
    category: "Sandals",
    slug: "paragon-vertex-sandals",
    tagline: "Unmatched Everyday Grip & Durability",
    highlights: [
      { label: "Shock-Absorbing PU Sole", icon: "⚡" },
      { label: "100% Genuine Paragon", icon: "🛡️" },
      { label: "All-Weather Water Friendly", icon: "🌧️" },
      { label: "₹100 Off Code: FIRST100", icon: "🎁" },
    ],
  },
];

function Home() {
  const { data: products = [] } = useProducts();
  const { data: categories = [] } = useCategories();
  const { data: reviews = [] } = useApprovedReviews();
  const { data: settings } = useSettings();

  const [activeHeroIdx, setActiveHeroIdx] = useState<number>(0);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState<boolean>(false);
  const [selectedGenderTab, setSelectedGenderTab] = useState<string>("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeHero = HERO_MODELS[activeHeroIdx];

  const featured = products.slice(0, 8);
  const trending = products.slice(0, 8);
  const newest = products.filter((p) => p.badges?.includes("New" as any));
  const bestSellers = products.filter((p) => p.badges?.includes("Best Seller"));
  const limited = products.filter((p) => p.badges?.includes("Limited"));

  const filteredByGender =
    selectedGenderTab === "All"
      ? products.slice(0, 8)
      : products.filter((p) => p.gender === selectedGenderTab || p.gender === "Unisex").slice(0, 8);

  const heroTitle = settings?.hero_title || "Step into";
  const heroSubtitle =
    settings?.hero_subtitle ||
    "Palora's premier destination for genuine Paragon footwear, formal shoes, trendy sandals, and comfortable daily wear.";
  const ctaText = settings?.hero_cta_text || "Explore Collection";
  const ctaLink = settings?.hero_cta_link || "/shop";
  const waMsg = (m: string) => waLinkFor(settings?.whatsapp_number, m);

  const copyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success(`Coupon code ${code} copied to clipboard!`);
  };

  return (
    <main className="overflow-x-hidden">
      {/* Size Guide Modal for Quick Access */}
      <SizeGuideModal open={isSizeGuideOpen} onOpenChange={setIsSizeGuideOpen} />

      {/* ================= FULL-SCREEN FOOTWEAR HERO SECTION ================= */}
      <section className="relative min-h-[95vh] sm:min-h-screen pt-24 sm:pt-28 pb-12 overflow-hidden flex flex-col justify-between items-center text-center">
        {/* Layer 1: Ambient Background & High-Impact Typography Watermark */}
        <div className="absolute inset-0 bg-gradient-noir z-0" />
        
        {/* Giant Outlined Typography Watermark running across full screen */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
          <span className="text-[17vw] sm:text-[19vw] font-black uppercase tracking-tighter text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.05)] leading-none select-none opacity-85 translate-y-[-10%] sm:translate-y-[-4%]">
            {activeHero.category === "Sneakers" ? "SNEAKERS" : "FOOTWEAR"}
          </span>
        </div>

        {/* Ambient Angled Footwear Watermark Runner */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center pointer-events-none select-none overflow-hidden z-0 opacity-20">
          <div className="text-[10px] sm:text-xs font-mono tracking-[0.45em] text-primary uppercase whitespace-nowrap -rotate-6">
            • 100% GENUINE BRANDS • NIKE • PARAGON • CAMPUS • SPARX • PALORA STORE • 2026 DROP •
          </div>
        </div>

        {/* Cinematic Studio Spotlights Behind Shoe */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[950px] h-[700px] sm:h-[950px] bg-[radial-gradient(circle,rgba(232,93,58,0.24)_0%,rgba(232,93,58,0.06)_45%,transparent_70%)] rounded-full blur-[100px] pointer-events-none z-0" />
        <div className="absolute -top-32 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute -bottom-20 left-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none z-0" />

        {/* Concentric Engineering Orbit Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[540px] md:w-[680px] h-[340px] sm:h-[540px] md:h-[680px] rounded-full border border-primary/15 pointer-events-none z-0 animate-spin-slow opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] sm:w-[720px] md:w-[860px] h-[460px] sm:h-[720px] md:h-[860px] rounded-full border border-dashed border-white/5 pointer-events-none z-0 opacity-30" />

        {/* Foreground Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full flex flex-col items-center">
          {/* Top Badge */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/40 text-xs font-semibold text-primary shadow-lg backdrop-blur-md mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-primary" />
            <span>Palora's Official Footwear & Sneaker Store • 2026 Collection</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.92] tracking-tight uppercase max-w-5xl"
          >
            {heroTitle} <span className="text-gradient-ember">LUXURY</span> & COMFORT.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mt-3 leading-relaxed"
          >
            {heroSubtitle}
          </motion.p>

          {/* Footwear Model Switcher Pills */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex flex-wrap items-center justify-center gap-2 mt-5"
          >
            {HERO_MODELS.map((model, idx) => (
              <button
                key={model.id}
                onClick={() => setActiveHeroIdx(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeHeroIdx === idx
                    ? "bg-gradient-ember text-background shadow-[0_0_20px_rgba(232,93,58,0.5)] scale-105 border border-primary/50"
                    : "glass border border-border/70 text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                <span>{model.shortName}</span>
                <span className={`text-[10px] ${activeHeroIdx === idx ? "font-bold" : "opacity-75"}`}>
                  ₹{model.price}
                </span>
              </button>
            ))}
          </motion.div>

          {/* Center Footwear 3D Showcase Stage */}
          <div className="relative my-6 sm:my-8 w-full max-w-4xl mx-auto flex items-center justify-center min-h-[280px] sm:min-h-[380px] md:min-h-[440px]">
            {/* Top Left Feature Chip */}
            <motion.div
              key={`chip-0-${activeHero.id}`}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="hidden sm:flex absolute left-2 lg:left-6 top-8 z-20 glass px-3.5 py-2 rounded-2xl border border-primary/30 shadow-xl items-center gap-2.5 backdrop-blur-md"
            >
              <span className="text-lg">{activeHero.highlights[0].icon}</span>
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Engineering</div>
                <div className="text-xs font-bold text-foreground">{activeHero.highlights[0].label}</div>
              </div>
            </motion.div>

            {/* Top Right Feature Chip */}
            <motion.div
              key={`chip-1-${activeHero.id}`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="hidden sm:flex absolute right-2 lg:right-6 top-6 z-20 glass px-3.5 py-2 rounded-2xl border border-primary/30 shadow-xl items-center gap-2.5 backdrop-blur-md"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                  {activeHero.id === "air-jordan" ? "Official Brand Drop" : "Authentic Retailer"}
                </div>
                <div className="text-xs font-bold text-foreground">{activeHero.highlights[1].label}</div>
              </div>
            </motion.div>

            {/* Bottom Left Feature Chip */}
            <motion.div
              key={`chip-2-${activeHero.id}`}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="hidden md:flex absolute left-6 lg:left-12 bottom-10 z-20 glass px-3.5 py-2 rounded-2xl border border-border/80 shadow-xl items-center gap-2.5 backdrop-blur-md"
            >
              <span className="text-lg">{activeHero.highlights[2].icon}</span>
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Tread Grip</div>
                <div className="text-xs font-bold text-foreground">{activeHero.highlights[2].label}</div>
              </div>
            </motion.div>

            {/* Bottom Right Price Pill */}
            <motion.div
              key={`chip-3-${activeHero.id}`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="hidden md:flex absolute right-6 lg:right-12 bottom-10 z-20 glass px-4 py-2.5 rounded-2xl border border-primary/40 shadow-xl items-center gap-3 backdrop-blur-md"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-ember grid place-items-center text-background font-bold text-sm shadow-md">
                %
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold text-foreground">₹{activeHero.price}</span>
                  <span className="text-xs line-through text-muted-foreground">₹{activeHero.mrp}</span>
                </div>
                <div className="text-[10px] font-bold text-emerald-400">
                  Save ₹{activeHero.mrp - activeHero.price} ({Math.round(((activeHero.mrp - activeHero.price) / activeHero.mrp) * 100)}% OFF)
                </div>
              </div>
            </motion.div>

            {/* The Floating Shoe Canvas */}
            <motion.div
              key={activeHero.id}
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 20 }}
              className="relative w-full max-w-[320px] sm:max-w-[440px] md:max-w-[500px] aspect-square flex items-center justify-center"
            >
              {/* Underlying Ground Shadow */}
              <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 w-[72%] h-8 sm:h-12 bg-black/85 rounded-[100%] blur-xl pointer-events-none scale-y-50" />
              <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 w-[50%] h-6 sm:h-8 bg-primary/25 rounded-[100%] blur-lg pointer-events-none" />

              <img
                src={activeHero.image}
                alt={activeHero.name}
                width={850}
                height={850}
                className="relative z-10 max-h-[300px] sm:max-h-[420px] md:max-h-[470px] w-auto object-contain float-y drop-shadow-[0_25px_45px_rgba(232,93,58,0.4)] hover:scale-105 transition-transform duration-500 cursor-pointer"
                onClick={() => setIsSizeGuideOpen(true)}
                title="Click to check Size Guide"
              />

              {/* Mobile Price & Model Badge */}
              <div className="sm:hidden absolute -bottom-3 inset-x-2 glass px-3.5 py-2 rounded-xl border border-primary/30 flex items-center justify-between text-xs z-20 shadow-lg">
                <span className="font-bold text-foreground truncate">{activeHero.name}</span>
                <span className="font-extrabold text-primary ml-2">₹{activeHero.price}</span>
              </div>
            </motion.div>
          </div>

          {/* Action Hub & CTAs */}
          <div className="space-y-4 max-w-2xl mx-auto w-full">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to={ctaLink}
                className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-ember text-background font-extrabold text-sm shadow-[0_10px_35px_rgba(232,93,58,0.45)] hover:scale-[1.04] active:scale-95 transition-all"
              >
                {ctaText}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </Link>

              <a
                href={waMsg(`Hi Ritik bhai! I saw ${activeHero.name} (₹${activeHero.price}) on your website. Is my size available?`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full glass border border-emerald-500/40 text-foreground font-bold text-sm hover:bg-emerald-500/10 hover:scale-[1.02] active:scale-95 transition-all shadow-lg"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]/20" /> Order on WhatsApp
              </a>

              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-4 rounded-full glass border border-border/80 text-foreground text-xs sm:text-sm font-semibold hover:border-primary/50 hover:bg-secondary/60 active:scale-95 transition-all cursor-pointer"
              >
                <Ruler className="w-4 h-4 text-primary" /> Size Guide
              </button>
            </div>

            {/* Quick Category Jump Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {[
                { label: "👞 Men's Formal", cat: "Formal" },
                { label: "👡 Ladies Sandals", cat: "Sandals" },
                { label: "🩴 Daily Chappals", cat: "Chappals" },
                { label: "👟 Sneakers", cat: "Sneakers" },
                { label: "👶 Kids Footwear", cat: "Kids" },
              ].map((pill) => (
                <Link
                  key={pill.cat}
                  to="/shop"
                  search={{ category: pill.cat }}
                  className="px-3.5 py-1.5 rounded-full glass border border-border/60 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all hover:scale-105"
                >
                  {pill.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Trust & Heritage Counter Bar */}
          <div className="pt-8 mt-6 border-t border-border/30 max-w-4xl mx-auto w-full grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <div className="font-display text-xl sm:text-2xl font-black text-foreground">2,400+</div>
              <div className="text-[11px] sm:text-xs text-muted-foreground">Palora Customers</div>
            </div>
            <div>
              <div className="font-display text-xl sm:text-2xl font-black text-primary">150+</div>
              <div className="text-[11px] sm:text-xs text-muted-foreground">Footwear Styles</div>
            </div>
            <div>
              <div className="font-display text-xl sm:text-2xl font-black text-amber-400">4.9/5 ★</div>
              <div className="text-[11px] sm:text-xs text-muted-foreground">Customer Rating</div>
            </div>
            <div>
              <div className="font-display text-xl sm:text-2xl font-black text-emerald-400">100%</div>
              <div className="text-[11px] sm:text-xs text-muted-foreground">Genuine Paragon</div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BRAND MARQUEE STRIP ================= */}
      <section className="border-y border-border/50 bg-secondary/20 py-5 overflow-hidden">
        <div className="flex marquee gap-14 sm:gap-20 whitespace-nowrap items-center">
          {[...brands, ...brands, ...brands].map((b, i) => (
            <span
              key={i}
              className="font-display font-bold text-lg sm:text-2xl text-muted-foreground/60 tracking-wider hover:text-primary transition-colors cursor-default"
            >
              ✦ {b.toUpperCase()}
            </span>
          ))}
        </div>
      </section>

      {/* ================= FLASH DEAL COUNTDOWN BANNER ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl p-6 sm:p-10 bg-gradient-to-r from-neutral-900 via-primary/25 to-neutral-950 border border-primary/40 shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" /> Flash Deal of the Day
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-foreground">
                Extra 10% OFF on All Footwear
              </h2>
              <p className="text-sm text-muted-foreground max-w-md">
                Use code <strong className="text-primary font-bold">PALORA10</strong> at checkout or on WhatsApp.
                Free doorstep delivery across Palora.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="text-center sm:text-right">
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1 font-semibold">
                  Offer Ends In
                </div>
                <CountdownTimer />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => copyCoupon("PALORA10")}
                  className="px-5 py-3 rounded-full glass border border-primary/40 hover:bg-primary/20 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition"
                >
                  <Gift className="w-4 h-4 text-primary" /> Copy PALORA10
                </button>
                <Link
                  to="/offers"
                  className="px-6 py-3 rounded-full bg-gradient-ember text-background text-xs font-bold uppercase tracking-wider hover:opacity-90 transition shadow-md"
                >
                  View Deals
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================= USP TRUST STRIP ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: Truck,
              title: "Free Local Delivery",
              text: "Within Palora & neighboring villages",
            },
            {
              icon: ShieldCheck,
              title: "100% Genuine Brands",
              text: "Authorized Paragon & top brand retailer",
            },
            {
              icon: Zap,
              title: "Instant WhatsApp Order",
              text: "One-click order without complicated forms",
            },
            {
              icon: CheckCircle2,
              title: "7-Day Size Exchange",
              text: "Fit not right? We exchange it smoothly",
            },
          ].map((u, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-5 flex items-center gap-4 border border-border/50 hover:border-primary/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-ember grid place-items-center text-background shrink-0 shadow-md">
                <u.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="font-semibold text-sm text-foreground">{u.title}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{u.text}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= SHOP BY CATEGORY ================= */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <div className="flex items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-primary font-bold mb-1">
                Curated Collections
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">Shop by Category</h2>
              <p className="text-muted-foreground mt-1 text-sm sm:text-base">
                Find exactly what you need for work, festivities, or daily comfort.
              </p>
            </div>
            <Link
              to="/categories"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
            >
              All Categories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {categories.map((c, i) => (
              <motion.div
                key={c.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to="/shop"
                  search={{ category: c.name }}
                  className="group block glass rounded-2xl p-5 text-center border border-border/50 hover:border-primary/60 hover:bg-gradient-to-b hover:from-primary/15 hover:to-transparent transition-all hover:scale-[1.03] shadow-card"
                >
                  <div className="w-12 h-12 rounded-2xl bg-secondary/80 group-hover:bg-gradient-ember group-hover:text-background mx-auto grid place-items-center font-display font-bold text-lg mb-3 transition-colors shadow">
                    {c.name[0]}
                  </div>
                  <div className="font-display font-bold text-sm sm:text-base text-foreground group-hover:text-primary transition-colors">
                    {c.name}
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-1">
                    {c.count} items
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ================= INTERACTIVE STYLE SELECTOR ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="glass rounded-3xl p-6 sm:p-10 border border-border/60">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-primary font-bold mb-1">
                Explore Fits
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Footwear For Everyone
              </h2>
              <p className="text-muted-foreground text-xs sm:text-sm mt-1">
                Select your preferred collection to preview styles.
              </p>
            </div>

            {/* Gender Switcher Tabs */}
            <div className="flex items-center gap-2 p-1.5 rounded-2xl glass border border-border/60 self-start">
              {["All", "Men", "Women", "Kids"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedGenderTab(tab)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                    selectedGenderTab === tab
                      ? "bg-gradient-ember text-background shadow font-bold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredByGender.map((p, i) => (
              <ProductCard key={p.id + selectedGenderTab} p={p} i={i} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/shop"
              search={selectedGenderTab !== "All" ? { gender: selectedGenderTab } : undefined}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-primary/40 hover:bg-secondary text-xs uppercase font-bold tracking-wider text-primary transition"
            >
              View All {selectedGenderTab} Styles <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= FEATURED DROPS ================= */}
      {featured.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-primary font-bold mb-1">
                Handpicked
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">Featured Drops</h2>
              <p className="text-muted-foreground mt-1 text-sm sm:text-base">
                Editor's top recommended footwear this week.
              </p>
            </div>
            <Link
              to="/shop"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all"
            >
              View full shop <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featured.map((p, i) => (
              <ProductCard key={p.id} p={p} i={i} />
            ))}
          </div>
        </section>
      )}

      {/* ================= TRENDING IN PALORA ================= */}
      {trending.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-primary font-bold mb-1">
                High Demand
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">Trending in Palora</h2>
              <p className="text-muted-foreground mt-1 text-sm sm:text-base">
                Popular models our customers are buying right now.
              </p>
            </div>
            <Link
              to="/shop"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all"
            >
              Explore all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {trending.slice(0, 6).map((p, i) => (
              <ProductCard key={p.id} p={p} i={i} />
            ))}
          </div>
        </section>
      )}

      {/* ================= TESTIMONIALS ================= */}
      {reviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-primary font-bold mb-1">
                Real Feedback
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">What Customers Say</h2>
              <p className="text-muted-foreground mt-1 text-sm sm:text-base">
                Genuine reviews from shoppers in Palora, Bhandara, and beyond.
              </p>
            </div>
            <Link
              to="/reviews"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all self-start sm:self-auto"
            >
              Read all {reviews.length} reviews & Write Yours <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {reviews.slice(0, 4).map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-2xl p-6 border border-border/50 flex flex-col justify-between shadow-card hover:border-primary/40 transition"
              >
                <div>
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, k) => (
                      <Star key={k} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed italic">
                    "{t.comment}"
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-border/50 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-ember text-background font-bold text-xs grid place-items-center shrink-0">
                    {t.customer_name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-foreground">{t.customer_name}</div>
                    <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <span className="text-green-400">✓ Verified Buyer</span>
                      <span>·</span>
                      <span>{t.role || "Palora"}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ================= STORE VISIT & LOCATION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="glass rounded-3xl p-6 sm:p-10 border border-border/60 grid lg:grid-cols-2 gap-8 items-center shadow-card">
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-[0.25em] text-primary font-bold">
              Visit Our Showroom
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-foreground">
              Experience the Fit in Palora.
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Walk into our store to try on shoes, feel the premium leather and cushion, and consult with Ritik bhai for the perfect size.
            </p>

            <div className="space-y-2 pt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-primary" />
                <span>Open All 7 Days: <strong>9:00 AM – 9:30 PM</strong></span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Free foot measurement & trial available in-store</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <a
                href={`tel:+91${(settings?.contact_phone || STORE.phone).replace(/\D/g, "")}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-ember text-background font-bold text-xs sm:text-sm shadow-md hover:scale-105 transition"
              >
                <Phone className="w-4 h-4" /> Call +91 {settings?.contact_phone || STORE.phone}
              </a>
              <a
                href={waMsg("Hi! I'm planning to visit your Palora store today.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass border border-border/80 font-bold text-xs sm:text-sm text-foreground hover:bg-secondary transition"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden glass aspect-[4/3] border border-border/50 shadow-inner">
            <iframe
              src={STORE.mapsEmbed}
              loading="lazy"
              className="w-full h-full border-0"
              title="Ritik Footwear Store Location Palora"
            />
          </div>
        </div>
      </section>

      {/* ================= FAQ ACCORDION ================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-center space-y-2 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass border border-primary/30 text-xs font-semibold text-primary">
            <HelpCircle className="w-3.5 h-3.5" /> Frequently Asked Questions
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-foreground">
            Got Questions? We Have Answers.
          </h2>
          <p className="text-sm text-muted-foreground">
            Everything you need to know about purchasing footwear from Ritik Footwear Palora.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="glass rounded-2xl border border-border/50 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-foreground hover:text-primary transition"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/40 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= VIP DROP LIST NEWSLETTER ================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 mb-8">
        <div className="relative overflow-hidden glass rounded-3xl p-8 sm:p-12 border border-primary/30 text-center shadow-card">
          <div className="absolute inset-0 bg-gradient-ember opacity-10 pointer-events-none" />
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-foreground">
            Join the Palora VIP Footwear Club
          </h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-lg mx-auto">
            Get exclusive WhatsApp updates on brand-new Paragon drops, festival discounts, and secret flash sales.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const phone = fd.get("phone");
              window.open(
                waMsg(`Hi Ritik bhai! Please add my number (${phone}) to the VIP Footwear Drop List.`),
                "_blank"
              );
              toast.success("Joining VIP Club on WhatsApp!");
            }}
            className="mt-6 flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto"
          >
            <input
              type="tel"
              name="phone"
              required
              placeholder="Enter your WhatsApp number"
              className="flex-1 px-4 py-3.5 rounded-full glass border border-border/70 focus:outline-none focus:border-primary text-sm placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="px-7 py-3.5 rounded-full bg-gradient-ember text-background font-bold text-xs uppercase tracking-wider hover:opacity-90 shadow-md transition"
            >
              Join VIP Club
            </button>
          </form>
          <div className="mt-3 text-[11px] text-muted-foreground">
            No spam. Only exciting shoe drops and coupon codes.
          </div>
        </div>
      </section>
    </main>
  );
}
