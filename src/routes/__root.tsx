import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { CartProvider } from "@/lib/cart-context";
import { CartDrawer } from "@/components/CartDrawer";
import { WishlistDrawer } from "@/components/WishlistDrawer";
import { MobileBottomNav } from "@/components/MobileBottomNav";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-8xl font-display font-bold text-gradient-ember">404</h1>
        <h2 className="mt-4 text-2xl font-bold font-display">Footwear Not Found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page or shoe collection you are looking for does not exist or has been relocated.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-gradient-ember px-6 py-3 text-sm font-semibold text-background hover:opacity-90 shadow-card transition"
          >
            Back to Home
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center justify-center rounded-full glass px-6 py-3 text-sm font-semibold hover:bg-secondary transition"
          >
            Explore Shop
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center glass rounded-3xl p-8 border border-border/60">
        <h1 className="text-2xl font-bold font-display">Something Went Wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          We encountered an error loading this footwear page. Try refreshing.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-gradient-ember px-6 py-2.5 text-sm font-semibold text-background hover:scale-105 transition"
          >
            Try Again
          </button>
          <Link
            to="/"
            className="rounded-full glass px-6 py-2.5 text-sm font-semibold hover:bg-secondary transition"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}

const GLOBAL_KEYWORDS = [
  "Ritik Footwear Store Palora",
  "Ritik footwear Palora",
  "shoes in Palora",
  "footwear shop in Palora",
  "Paragon shoes store Palora",
  "Paragon sandals Palora",
  "Paragon solea ladies sandals",
  "Paragon vertex mens sandals",
  "chappal store Palora Maharashtra",
  "best footwear store in Bhandara Palora",
  "men formal shoes Palora",
  "ladies sandals Palora Maharashtra",
  "kids shoes Palora",
  "buy footwear on WhatsApp",
  "footwear home delivery Palora",
  "genuine Paragon dealer Palora",
  "daily wear chappal Mohadi Bhandara",
  "sneakers store Palora Vidarbha",
  "shoe shop near me Palora",
  "footwear discount offer Palora",
  "running shoes Palora Maharashtra"
].join(", ");

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, maximum-scale=5" },
      { title: "Ritik Footwear Store Palora — Premium Shoes, Paragon Sandals, Chappals & Kids Wear" },
      {
        name: "description",
        content:
          "Official Ritik Footwear Store in Palora, Maharashtra. Certified retailer for Paragon, Solea, Vertex & top national footwear brands. Men's formals, ladies sandals, daily chappals & kids shoes. Fast local delivery across Palora & direct WhatsApp ordering.",
      },
      { name: "keywords", content: GLOBAL_KEYWORDS },
      { name: "author", content: "Ritik Footwear Store Palora" },
      { name: "publisher", content: "Ritik Footwear Store" },
      { name: "application-name", content: "Ritik Footwear" },
      { name: "creator", content: "Ritik Footwear Store Palora" },

      // Web Crawlers & Indexing Directives
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
      { name: "bingbot", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
      { name: "revisit-after", content: "1 days" },
      { name: "rating", content: "general" },
      { name: "distribution", content: "global" },
      { name: "coverage", content: "Worldwide" },
      { name: "target", content: "all" },

      // Local Geo Meta Tags for Palora, Maharashtra (Crucial for Local SEO & Google Maps Ranking)
      { name: "geo.region", content: "IN-MH" },
      { name: "geo.placename", content: "Palora, Bhandara, Maharashtra, India" },
      { name: "geo.position", content: "21.1458;79.0882" },
      { name: "ICBM", content: "21.1458, 79.0882" },

      // Mobile & Usability tags
      { name: "HandheldFriendly", content: "true" },
      { name: "MobileOptimized", content: "width" },
      { name: "format-detection", content: "telephone=yes, address=yes, email=yes" },
      { name: "theme-color", content: "#0d0d0d" },
      { name: "msapplication-TileColor", content: "#0d0d0d" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "Ritik Footwear" },

      // OpenGraph Protocol (Facebook, WhatsApp, LinkedIn, Instagram)
      { property: "og:site_name", content: "Ritik Footwear Store Palora" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://ritikfootwear.com/" },
      { property: "og:title", content: "Ritik Footwear Store Palora — Premium Shoes & Paragon Sandals" },
      {
        property: "og:description",
        content:
          "Palora's destination for 100% genuine Paragon footwear, men's formal shoes, ladies solea sandals, daily chappals & kids sneakers. Fast doorstep delivery and instant WhatsApp order.",
      },
      { property: "og:image", content: "https://ritikfootwear.com/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Ritik Footwear Store Palora Showroom and Paragon Collection" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:locale:alternate", content: "hi_IN" },
      { property: "og:locale:alternate", content: "mr_IN" },

      // Twitter Cards Protocol
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Ritik Footwear Store Palora — Premium Footwear" },
      {
        name: "twitter:description",
        content:
          "Genuine Paragon shoes, formal footwear, sandals & chappals in Palora, Maharashtra. Order easily on WhatsApp.",
      },
      { name: "twitter:image", content: "https://ritikfootwear.com/og-image.jpg" },
      { name: "twitter:image:alt", content: "Ritik Footwear Store Palora" },
    ],
    links: [
      { rel: "canonical", href: "https://ritikfootwear.com/" },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700;800&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            // 1. ShoeStore / LocalBusiness Schema
            {
              "@type": "ShoeStore",
              "@id": "https://ritikfootwear.com/#store",
              name: "Ritik Footwear Store Palora",
              alternateName: ["Ritik Footwear", "Ritik Shoes Palora", "Paragon Store Palora"],
              description:
                "Official footwear showroom and retailer for Paragon, Solea, Vertex, and top footwear brands in Palora, Maharashtra. Specializing in men's formal shoes, ladies sandals, comfort chappals, and children's shoes.",
              url: "https://ritikfootwear.com",
              telephone: "+91-7666407223",
              email: "contact@ritikfootwear.com",
              priceRange: "₹₹ (₹299 - ₹4,999)",
              currenciesAccepted: "INR",
              paymentAccepted: "Cash on Delivery, UPI, PhonePe, Google Pay, Paytm, Net Banking",
              image: "https://ritikfootwear.com/assets/paragon-hero.png",
              logo: "https://ritikfootwear.com/assets/logo.png",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Main Road, Palora",
                addressLocality: "Palora",
                addressRegion: "Maharashtra",
                postalCode: "441904",
                addressCountry: "IN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "21.1458",
                longitude: "79.0882",
              },
              hasMap: "https://maps.google.com/?q=Palora+Maharashtra",
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ],
                  opens: "09:00",
                  closes: "21:30",
                },
              ],
              areaServed: [
                { "@type": "AdministrativeArea", name: "Palora" },
                { "@type": "AdministrativeArea", name: "Mohadi" },
                { "@type": "AdministrativeArea", name: "Bhandara" },
                { "@type": "AdministrativeArea", name: "Tumsar" },
                { "@type": "AdministrativeArea", name: "Nagpur" },
                { "@type": "AdministrativeArea", name: "Vidarbha, Maharashtra" },
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "2400",
                bestRating: "5",
                worstRating: "1",
              },
              brand: [
                { "@type": "Brand", name: "Paragon" },
                { "@type": "Brand", name: "Paragon Solea" },
                { "@type": "Brand", name: "Paragon Vertex" },
                { "@type": "Brand", name: "Sparx" },
                { "@type": "Brand", name: "Flite" },
                { "@type": "Brand", name: "Bata" },
              ],
            },

            // 2. WebSite Schema with SearchAction (Google Sitelinks Searchbox)
            {
              "@type": "WebSite",
              "@id": "https://ritikfootwear.com/#website",
              url: "https://ritikfootwear.com",
              name: "Ritik Footwear Store Palora",
              inLanguage: ["en-IN", "hi-IN", "mr-IN"],
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://ritikfootwear.com/shop?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            },

            // 3. Organization Schema
            {
              "@type": "Organization",
              "@id": "https://ritikfootwear.com/#organization",
              name: "Ritik Footwear Store",
              url: "https://ritikfootwear.com",
              logo: "https://ritikfootwear.com/assets/logo.png",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-7666407223",
                contactType: "customer service",
                areaServed: "IN",
                availableLanguage: ["Hindi", "Marathi", "English"],
              },
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-background text-foreground antialiased selection:bg-primary selection:text-background pb-16 md:pb-0"
      >
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <Navbar />
        <Outlet />
        <Footer />
        <FloatingActions />
        <CartDrawer />
        <WishlistDrawer />
        <MobileBottomNav />
        <Toaster position="top-right" richColors theme="dark" closeButton />
      </CartProvider>
    </QueryClientProvider>
  );
}
