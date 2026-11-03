import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Star,
  ShoppingBag,
  MessageCircle,
  Truck,
  RotateCw,
  ShieldCheck,
  Loader2,
  Ruler,
  Check,
  Heart,
  Share2,
  ChevronRight,
  Sparkles,
  Tag,
  CreditCard,
  Lock,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { ProductCard } from "@/components/ProductCard";
import { useProduct, useProducts } from "@/lib/store-data";
import { buyOnWhatsApp } from "@/lib/whatsapp";
import { useCart } from "@/lib/cart-context";
import { SizeGuideModal } from "@/components/SizeGuideModal";
import { toast } from "sonner";

export const Route = createFileRoute("/products/$slug")({
  head: ({ params }) => {
    const formattedTitle = params.slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    return {
      meta: [
        { title: `${formattedTitle} — Paragon Footwear Palora | Ritik Footwear Store` },
        {
          name: "description",
          content: `Buy 100% genuine ${formattedTitle} in Palora, Maharashtra. Genuine brand warranty, high durability, UK sizes available. Direct WhatsApp ordering with free doorstep delivery across Palora.`,
        },
        {
          name: "keywords",
          content: `${formattedTitle}, ${formattedTitle} price Palora, Paragon ${formattedTitle}, footwear shop Palora, shoes store Bhandara, buy shoes online WhatsApp, ladies sandals Palora, formal shoes Mohadi`,
        },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        { property: "og:title", content: `${formattedTitle} — Ritik Footwear Store Palora` },
        {
          property: "og:description",
          content: `Get ${formattedTitle} at best local price in Palora, Maharashtra. Available for immediate WhatsApp order.`,
        },
        { property: "og:type", content: "product" },
        { property: "og:url", content: `https://ritikfootwear.com/products/${params.slug}` },
        { property: "og:site_name", content: "Ritik Footwear Store Palora" },
        { property: "product:price:currency", content: "INR" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: `${formattedTitle} — Ritik Footwear` },
        { name: "twitter:description", content: `100% genuine footwear in Palora. Order on WhatsApp with free delivery.` },
      ],
      links: [{ rel: "canonical", href: `https://ritikfootwear.com/products/${params.slug}` }],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: p, isLoading } = useProduct(slug);
  const { data: all = [] } = useProducts();
  const { addToCart, setIsCartOpen, isInWishlist, toggleWishlist } = useCart();

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [pincode, setPincode] = useState("441904");
  const [pincodeStatus, setPincodeStatus] = useState<string | null>("Eligible for Free Same-Day Local Delivery in Palora!");
  const [activeTab, setActiveTab] = useState<"features" | "specs" | "delivery">("features");

  if (isLoading) {
    return (
      <PageShell>
        <div className="min-h-[60vh] grid place-items-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </PageShell>
    );
  }

  if (!p) {
    return (
      <PageShell>
        <div className="max-w-2xl mx-auto px-6 py-28 text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-secondary/80 mx-auto grid place-items-center">
            <ShoppingBag className="w-9 h-9 text-muted-foreground" />
          </div>
          <h1 className="font-display text-3xl font-bold">Footwear Model Not Found</h1>
          <p className="text-sm text-muted-foreground">
            This shoe model might have been sold out or moved to our archive.
          </p>
          <Link
            to="/shop"
            className="inline-block mt-4 px-6 py-3 rounded-full bg-gradient-ember text-background font-semibold text-sm shadow-card hover:scale-105 transition"
          >
            Explore Available Collection
          </Link>
        </div>
      </PageShell>
    );
  }

  const activeSize = selectedSize || p.sizes[Math.floor(p.sizes.length / 2)] || "8";
  const activeColor = selectedColor || p.colors[0]?.name || "Default";
  const discount = p.offerPrice ? Math.round(100 - (p.offerPrice / p.price) * 100) : 0;
  const currentPrice = p.offerPrice ?? p.price;
  const savings = p.offerPrice ? p.price - p.offerPrice : 0;
  const isWishlisted = isInWishlist(p.id);

  const related = all.filter((r) => r.id !== p.id && r.category === p.category).slice(0, 4);

  const handleAddToCart = () => {
    addToCart({
      productId: p.id,
      slug: p.slug,
      name: p.name,
      brand: p.brand,
      price: p.price,
      offerPrice: p.offerPrice,
      image: p.image,
      size: activeSize,
      color: activeColor,
      quantity,
    });
    setIsCartOpen(true);
  };

  const handleWhatsAppBuy = () => {
    const url = buyOnWhatsApp({
      name: p.name,
      price: currentPrice * quantity,
      size: activeSize,
      color: activeColor,
    });
    window.open(url, "_blank");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${p.name} - Ritik Footwear Store`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Product link copied to clipboard!");
    }
  };

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.startsWith("44")) {
      setPincodeStatus("✓ Free Same-Day / Next-Day Delivery available for your area!");
    } else {
      setPincodeStatus("✓ Standard Maharashtra Delivery (2-3 business days)");
    }
  };

  // Google Schema.org Product & Breadcrumb Structured Data
  const jsonLdData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `https://ritikfootwear.com/products/${p.slug}#product`,
        name: p.name,
        description: p.description,
        image: [p.image],
        sku: `RFS-${p.id}`,
        mpn: `${p.brand.toUpperCase()}-${p.id}`,
        brand: {
          "@type": "Brand",
          name: p.brand,
        },
        category: p.category,
        offers: {
          "@type": "Offer",
          url: `https://ritikfootwear.com/products/${p.slug}`,
          priceCurrency: "INR",
          price: (p.offerPrice ?? p.price).toString(),
          priceValidUntil: "2027-12-31",
          itemCondition: "https://schema.org/NewCondition",
          availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
          seller: {
            "@type": "Organization",
            name: "Ritik Footwear Store Palora",
          },
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingRate: {
              "@type": "MonetaryAmount",
              value: "0",
              currency: "INR",
            },
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "IN",
              addressRegion: "Maharashtra",
            },
          },
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: p.rating.toString(),
          reviewCount: p.reviews.toString(),
          bestRating: "5",
          worstRating: "1",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://ritikfootwear.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Shop",
            item: "https://ritikfootwear.com/shop",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: p.category,
            item: `https://ritikfootwear.com/shop?category=${encodeURIComponent(p.category)}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: p.name,
            item: `https://ritikfootwear.com/products/${p.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <PageShell>
      {/* Inject Product and Breadcrumb JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-2">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-primary transition">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/shop" className="hover:text-primary transition">Shop</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/shop" search={{ category: p.category }} className="hover:text-primary transition">{p.category}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-foreground font-semibold truncate max-w-[200px]">{p.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14">
        {/* ================= LEFT COLUMN: STUDIO SHOE IMAGE ================= */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-b from-neutral-800/40 via-neutral-900/80 to-black/90 border border-border/70 cursor-zoom-in group shadow-2xl flex items-center justify-center p-8"
            onClick={() => setZoom((z) => !z)}
          >
            {/* Soft Radial Center Light */}
            <div className="absolute inset-8 rounded-full bg-radial from-white/[0.12] via-white/[0.02] to-transparent pointer-events-none" />

            {/* Badges */}
            <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
              {p.isPaloraChoice ? (
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-neutral-950/90 text-amber-400 border border-amber-400/40 shadow-md backdrop-blur">
                  <Sparkles className="w-3.5 h-3.5" /> Palora's Choice
                </span>
              ) : p.badges?.[0] ? (
                <span className="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-gradient-ember text-background shadow">
                  {p.badges[0]}
                </span>
              ) : null}

              {discount > 0 && (
                <span className="px-3 py-1 rounded-md text-xs font-bold bg-destructive text-destructive-foreground shadow">
                  SAVE {discount}%
                </span>
              )}
            </div>

            {/* Floating Top Right Buttons */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleShare();
                }}
                className="w-10 h-10 rounded-full glass border border-border/60 grid place-items-center text-muted-foreground hover:text-foreground transition shadow-md"
                aria-label="Share product"
              >
                <Share2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={(e) => {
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
                }}
                className={`w-10 h-10 rounded-full glass border border-border/60 grid place-items-center transition shadow-md ${
                  isWishlisted ? "bg-primary text-background" : "text-muted-foreground hover:text-primary"
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? "fill-background" : ""}`} />
              </button>
            </div>

            {/* High-res Shoe Photo */}
            <img
              src={p.image}
              alt={p.name}
              width={1024}
              height={1024}
              className={`relative max-h-full max-w-full object-contain p-4 transition-transform duration-500 drop-shadow-[0_30px_50px_rgba(0,0,0,0.7)] ${
                zoom ? "scale-150" : "scale-100 group-hover:scale-105"
              }`}
            />

            <div className="absolute bottom-3 right-3 text-[11px] text-muted-foreground glass px-3 py-1 rounded-full">
              {zoom ? "Click to reset" : "Click to zoom"}
            </div>
          </motion.div>
        </div>

        {/* ================= RIGHT COLUMN: AMAZON-STYLE PURCHASE BOX ================= */}
        <div className="space-y-5">
          <div>
            {/* Amazon Brand link */}
            <div className="flex items-center gap-2 mb-1.5">
              <Link
                to="/shop"
                search={{ brand: p.brand }}
                className="text-xs uppercase tracking-wider text-primary font-bold hover:underline"
              >
                Brand: Visit the {p.brand} Store
              </Link>
              <span className="text-muted-foreground text-xs">•</span>
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                {p.gender} Footwear
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight leading-snug">
              {p.name}
            </h1>

            {/* Amazon Rating Row */}
            <div className="flex flex-wrap items-center gap-2 mt-2 text-xs sm:text-sm">
              <div className="flex items-center gap-1 text-amber-400">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-4 h-4 ${
                        idx < Math.floor(p.rating)
                          ? "fill-amber-400 text-amber-400"
                          : "fill-amber-400/20 text-amber-400/30"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-bold text-foreground text-xs ml-1">{p.rating}</span>
              </div>
              <span className="text-muted-foreground">({p.reviews.toLocaleString("en-IN")} ratings)</span>
              <span className="text-muted-foreground">•</span>
              {p.boughtPastMonth && (
                <span className="text-primary font-semibold text-xs">{p.boughtPastMonth}</span>
              )}
            </div>

            {/* Amazon Price Breakdown Box */}
            <div className="mt-4 p-4 rounded-2xl bg-secondary/40 border border-border/60 space-y-1">
              <div className="flex items-baseline gap-2.5">
                {discount > 0 && (
                  <span className="text-destructive font-bold text-lg sm:text-xl">
                    -{discount}%
                  </span>
                )}
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-foreground">
                  ₹{currentPrice.toLocaleString("en-IN")}
                </span>
              </div>

              {p.offerPrice && (
                <div className="text-xs text-muted-foreground flex items-center gap-2">
                  <span>M.R.P.:</span>
                  <span className="line-through">₹{p.price.toLocaleString("en-IN")}</span>
                  <span className="text-green-400 font-bold">
                    You save ₹{savings.toLocaleString("en-IN")}
                  </span>
                </div>
              )}
              <div className="text-[11px] text-muted-foreground pt-0.5">
                Inclusive of all taxes. Free doorstep trial available in Palora.
              </div>
            </div>

            {/* Amazon Offers Strip */}
            <div className="mt-3 p-3.5 rounded-xl border border-primary/30 bg-primary/5 flex items-start gap-3 text-xs">
              <Tag className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <strong className="text-foreground">Store Coupon:</strong> Apply coupon{" "}
                <code className="text-primary font-bold bg-primary/10 px-1.5 py-0.5 rounded">
                  PALORA10
                </code>{" "}
                in bag to get 10% instant discount on this item!
              </div>
            </div>
          </div>

          {/* Color Selection */}
          {p.colors && p.colors.length > 0 && (
            <div>
              <div className="text-xs uppercase tracking-wider font-bold text-muted-foreground mb-2">
                Color: <span className="text-foreground font-semibold">{activeColor}</span>
              </div>
              <div className="flex gap-2.5">
                {p.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all ${
                      activeColor === c.name ? "border-primary scale-110 shadow-lg" : "border-border/60 hover:scale-105"
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  >
                    {activeColor === c.name && <Check className="w-3.5 h-3.5 text-white drop-shadow" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selection */}
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="uppercase tracking-wider font-bold text-muted-foreground">
                Select Size (UK / India): <strong className="text-foreground">UK {activeSize}</strong>
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide(true)}
                className="inline-flex items-center gap-1.5 text-primary hover:underline font-semibold text-xs"
              >
                <Ruler className="w-3.5 h-3.5" /> Size Chart
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSize(s)}
                  className={`min-w-[3.25rem] py-2 px-3.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                    activeSize === s
                      ? "bg-gradient-ember text-background shadow-md scale-105"
                      : "bg-secondary/70 hover:bg-secondary text-foreground border border-border/50"
                  }`}
                >
                  UK {s}
                </button>
              ))}
            </div>
          </div>

          {/* Amazon-Style Highlights List */}
          {p.highlights && p.highlights.length > 0 && (
            <div className="p-4 rounded-2xl bg-secondary/30 border border-border/50 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                About This Item
              </div>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                {p.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Buy Box & Quantity */}
          <div className="p-4 rounded-2xl glass border border-border/60 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-green-400 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> In Stock
              </span>
              <span className="text-muted-foreground text-[11px]">
                Ships from: <strong>Palora Showroom</strong>
              </span>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-muted-foreground">Quantity:</span>
              <div className="flex items-center gap-1.5 bg-secondary/80 rounded-xl p-1 border border-border/50">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold text-muted-foreground hover:text-foreground hover:bg-background/60 transition"
                >
                  -
                </button>
                <span className="w-7 text-center text-xs font-bold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold text-muted-foreground hover:text-foreground hover:bg-background/60 transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* Amazon-Style Action Buttons */}
            <div className="pt-2 grid sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-ember text-background font-bold text-xs uppercase tracking-wider shadow-md hover:scale-[1.01] active:scale-95 transition"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Bag
              </button>

              <button
                type="button"
                onClick={handleWhatsAppBuy}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:bg-[#20bd5a] active:scale-95 transition"
              >
                <MessageCircle className="w-4 h-4" /> Buy on WhatsApp
              </button>
            </div>

            {/* Amazon Security Trust Icons */}
            <div className="pt-3 border-t border-border/40 grid grid-cols-3 gap-2 text-center text-[10px] text-muted-foreground">
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>100% Genuine</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Truck className="w-4 h-4 text-green-400" />
                <span>Free Local Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <RotateCw className="w-4 h-4 text-primary" />
                <span>7-Day Exchange</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section: Features / Specifications / Delivery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="glass rounded-3xl p-6 sm:p-10 border border-border/60">
          <div className="flex border-b border-border/50 gap-6 mb-6">
            <button
              onClick={() => setActiveTab("features")}
              className={`pb-3 text-sm font-bold uppercase tracking-wider transition relative ${
                activeTab === "features" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Key Features
              {activeTab === "features" && (
                <span className="absolute bottom-0 inset-x-0 h-0.5 bg-primary" />
              )}
            </button>
            <button
              onClick={() => setActiveTab("specs")}
              className={`pb-3 text-sm font-bold uppercase tracking-wider transition relative ${
                activeTab === "specs" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Specifications
              {activeTab === "specs" && (
                <span className="absolute bottom-0 inset-x-0 h-0.5 bg-primary" />
              )}
            </button>
            <button
              onClick={() => setActiveTab("delivery")}
              className={`pb-3 text-sm font-bold uppercase tracking-wider transition relative ${
                activeTab === "delivery" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Delivery & Returns
              {activeTab === "delivery" && (
                <span className="absolute bottom-0 inset-x-0 h-0.5 bg-primary" />
              )}
            </button>
          </div>

          {activeTab === "features" && (
            <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-primary/20 text-primary font-bold grid place-items-center shrink-0">✓</span>
                  <span>Premium ergonomic sole design ensuring supreme all-day walking comfort.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-primary/20 text-primary font-bold grid place-items-center shrink-0">✓</span>
                  <span>High-grip non-slip outsole crafted for Indian roads and seasonal wet conditions.</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-primary/20 text-primary font-bold grid place-items-center shrink-0">✓</span>
                  <span>Authentic manufacturer warranty backed directly by Ritik Footwear Store Palora.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-primary/20 text-primary font-bold grid place-items-center shrink-0">✓</span>
                  <span>Easy maintenance: Wipe clean with damp cloth to maintain pristine finish.</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "specs" && (
            <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border/40">
                  <span className="text-muted-foreground">Brand</span>
                  <span className="font-semibold text-foreground">{p.brand}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/40">
                  <span className="text-muted-foreground">Category</span>
                  <span className="font-semibold text-foreground">{p.category}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/40">
                  <span className="text-muted-foreground">Ideal For</span>
                  <span className="font-semibold text-foreground">{p.gender}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border/40">
                  <span className="text-muted-foreground">Sizes Available</span>
                  <span className="font-semibold text-foreground">UK {p.sizes.join(", ")}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/40">
                  <span className="text-muted-foreground">Country of Origin</span>
                  <span className="font-semibold text-foreground">India</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/40">
                  <span className="text-muted-foreground">Store Availability</span>
                  <span className="font-semibold text-green-400">Available at Palora Showroom</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "delivery" && (
            <div className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <p>
                <strong>Local Palora Delivery:</strong> Orders placed for Palora town are eligible for free doorstep delivery within hours or same-day evening.
              </p>
              <p>
                <strong>Nearby Maharashtra Delivery:</strong> For nearby towns (Bhandara, Nagpur, Mohadi, Tumsar), orders arrive within 1-2 business days.
              </p>
              <p>
                <strong>7-Day Size Exchange:</strong> If the pair doesn't fit your feet comfortably, WhatsApp us at +91 7666407223 and we'll swap it for your correct size without any hassle.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-primary font-bold mb-1">
                More Choices
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">You May Also Like</h2>
            </div>
            <Link to="/shop" search={{ category: p.category }} className="text-xs font-semibold text-primary hover:underline">
              View All {p.category} →
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((r, i) => (
              <ProductCard key={r.id} p={r} i={i} />
            ))}
          </div>
        </section>
      )}

      {/* Size Guide Modal */}
      <SizeGuideModal
        open={showSizeGuide}
        onOpenChange={setShowSizeGuide}
        defaultGender={p.gender}
      />
    </PageShell>
  );
}
