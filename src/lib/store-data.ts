import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { products as demoProducts, categories as demoCategories, testimonials as demoTestimonials, type Product } from "@/data/products";

const COLOR_MAP: Record<string, string> = {
  black: "#0d0d0d", white: "#f5f5f5", red: "#dc2626", crimson: "#dc2626",
  blue: "#2563eb", navy: "#1e3a8a", green: "#16a34a", pink: "#ec4899",
  orange: "#e85d3a", ember: "#e85d3a", brown: "#8b5a2b", tan: "#a0522d",
  grey: "#6b7280", gray: "#6b7280", yellow: "#facc15", purple: "#9333ea",
};

function colorHex(name: string) {
  const k = (name || "").toLowerCase().split(/[ /-]/)[0];
  return COLOR_MAP[k] || "#666666";
}

function pickGender(tags: string[] | null): Product["gender"] {
  const t = (tags || []).map((x) => x.toLowerCase());
  if (t.includes("men")) return "Men";
  if (t.includes("women")) return "Women";
  if (t.includes("kids")) return "Kids";
  return "Unisex";
}

function pickCategory(name: string | null): Product["category"] {
  const n = (name || "Shoes").toLowerCase();
  if (n.includes("sandal")) return "Sandals";
  if (n.includes("chappal") || n.includes("slipper")) return "Chappals";
  if (n.includes("formal")) return "Formal";
  if (n.includes("kid")) return "Kids";
  if (n.includes("casual")) return "Casual";
  if (n.includes("run")) return "Running";
  if (n.includes("sneaker")) return "Sneakers";
  return "Shoes";
}

function pickBadges(p: any): Product["badges"] {
  const out: NonNullable<Product["badges"]> = [];
  if (p.is_trending) out.push("Hot");
  if (p.is_featured) out.push("Best Seller");
  if (p.compare_at_price && p.price < p.compare_at_price) out.push("Limited");
  return out.length ? out : undefined;
}

export function adaptProduct(p: any, categoryName?: string | null): Product {
  const offer = p.compare_at_price && p.price < p.compare_at_price ? Number(p.price) : undefined;
  
  // Fallback to one of our Paragon demo images if the Supabase product lacks an image
  const pName = p.name || "";
  const demoImg = demoProducts[pName.length % demoProducts.length]?.image;
  
  // Check if Supabase image is valid, otherwise use Paragon demo image
  let finalImage = demoImg;
  if (p.images && p.images.length > 0 && typeof p.images[0] === 'string' && p.images[0].startsWith('http')) {
    finalImage = p.images[0];
  }

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    brand: (p.tags?.find((t: string) => /^brand:/i.test(t))?.split(":")[1]) || "Paragon",
    category: pickCategory(categoryName ?? null),
    gender: pickGender(p.tags),
    price: offer ? Number(p.compare_at_price) : Number(p.price),
    offerPrice: offer,
    image: finalImage,
    sizes: (p.sizes?.length ? p.sizes : ["7", "8", "9", "10"]) as string[],
    colors: (p.colors?.length ? p.colors : ["Default"]).map((c: string) => ({ name: c, hex: colorHex(c) })),
    stock: p.stock ?? 0,
    rating: 4.7,
    reviews: 0,
    badges: pickBadges(p),
    description: p.description || p.short_description || "",
  };
}

export function useProducts() {
  return useQuery({
    queryKey: ["public-products"],
    queryFn: async () => {
      try {
        const [{ data: rows }, { data: cats }] = await Promise.all([
          supabase.from("products").select("*").eq("is_active", true).order("created_at", { ascending: false }),
          supabase.from("categories").select("id,name"),
        ]);
        if (!rows || rows.length === 0) return demoProducts;
        const catMap = new Map((cats || []).map((c) => [c.id, c.name]));
        const supabaseProducts = rows.map((r) => adaptProduct(r, catMap.get(r.category_id as string)));
        
        // Merge and deduplicate by slug so there are never key conflicts
        const combined = [...supabaseProducts, ...demoProducts];
        const seen = new Set<string>();
        return combined.filter((p) => {
          if (seen.has(p.slug)) return false;
          seen.add(p.slug);
          return true;
        });
      } catch (err) {
        return demoProducts;
      }
    },
    staleTime: 30_000,
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ["public-product", slug],
    queryFn: async () => {
      try {
        const { data } = await supabase.from("products").select("*").eq("slug", slug).eq("is_active", true).maybeSingle();
        if (!data) return demoProducts.find((p) => p.slug === slug) ?? null;
        let catName: string | null = null;
        if (data.category_id) {
          const { data: c } = await supabase.from("categories").select("name").eq("id", data.category_id).maybeSingle();
          catName = c?.name ?? null;
        }
        return adaptProduct(data, catName);
      } catch (err) {
        return demoProducts.find((p) => p.slug === slug) ?? null;
      }
    },
    enabled: !!slug,
  });
}

export type CategoryItem = { name: string; slug: string; count: number; image?: string | null };

export function useCategories() {
  return useQuery({
    queryKey: ["public-categories"],
    queryFn: async (): Promise<CategoryItem[]> => {
      try {
        const [{ data: cats }, { data: prods }] = await Promise.all([
          supabase.from("categories").select("id,name,slug,image_url,sort_order").eq("is_active", true).order("sort_order"),
          supabase.from("products").select("category_id").eq("is_active", true),
        ]);
        if (!cats || cats.length === 0) return demoCategories.map((c) => ({ ...c, image: null }));
        const counts = new Map<string, number>();
        (prods || []).forEach((p) => {
          if (p.category_id) counts.set(p.category_id, (counts.get(p.category_id) || 0) + 1);
        });
        return cats.map((c) => ({ name: c.name, slug: c.slug, image: c.image_url, count: counts.get(c.id) || 0 }));
      } catch (err) {
        return demoCategories.map((c) => ({ ...c, image: null }));
      }
    },
    staleTime: 30_000,
  });
}

export function useApprovedReviews() {
  return useQuery({
    queryKey: ["public-reviews"],
    queryFn: async () => {
      try {
        const { data } = await supabase.from("reviews").select("*").eq("is_approved", true).order("created_at", { ascending: false });
        if (!data || data.length === 0) {
          return demoTestimonials.map((t, i) => ({ id: String(i), customer_name: t.name, role: t.role, comment: t.text, rating: t.rating, title: null }));
        }
        return data.map((r) => ({ id: r.id, customer_name: r.customer_name, role: "Verified Customer", comment: r.comment, rating: r.rating, title: r.title }));
      } catch (err) {
        return demoTestimonials.map((t, i) => ({ id: String(i), customer_name: t.name, role: t.role, comment: t.text, rating: t.rating, title: null }));
      }
    },
    staleTime: 30_000,
  });
}

export type SiteSettings = {
  site_name: string;
  tagline: string | null;
  logo_url: string | null;
  hero_title: string | null;
  hero_subtitle: string | null;
  hero_cta_text: string | null;
  hero_cta_link: string | null;
  hero_image_url: string | null;
  contact_phone: string | null;
  whatsapp_number: string | null;
  contact_email: string | null;
  contact_address: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  youtube_url: string | null;
  footer_text: string | null;
  show_offers_section: boolean;
  show_reviews_section: boolean;
  show_blog_section: boolean;
};

export function useSettings() {
  return useQuery({
    queryKey: ["site-settings"],
    queryFn: async (): Promise<SiteSettings | null> => {
      try {
        const { data } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
        return (data as any) ?? null;
      } catch (err) {
        return null;
      }
    },
    staleTime: 60_000,
  });
}

export function waLinkFor(phone: string | null | undefined, message: string) {
  const num = (phone || "917666407223").replace(/\D/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}
