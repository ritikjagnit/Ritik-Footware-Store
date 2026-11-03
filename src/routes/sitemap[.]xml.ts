import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { products, categories } from "@/data/products";

const BASE_URL = "https://ritikfootwear.com";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const currentDate = new Date().toISOString().split("T")[0];

        const standardPages = [
          { path: "/", priority: "1.0", changefreq: "daily" },
          { path: "/shop", priority: "0.9", changefreq: "daily" },
          { path: "/categories", priority: "0.8", changefreq: "weekly" },
          { path: "/offers", priority: "0.85", changefreq: "daily" },
          { path: "/reviews", priority: "0.75", changefreq: "weekly" },
          { path: "/about", priority: "0.65", changefreq: "monthly" },
          { path: "/contact", priority: "0.75", changefreq: "monthly" },
        ];

        const pageUrls = standardPages
          .map(
            (e) => `  <url>
    <loc>${BASE_URL}${e.path}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
          )
          .join("\n");

        const categoryUrls = categories
          .map(
            (c) => `  <url>
    <loc>${BASE_URL}/shop?category=${encodeURIComponent(c.name)}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.80</priority>
  </url>`
          )
          .join("\n");

        const productUrls = products
          .map(
            (p) => `  <url>
    <loc>${BASE_URL}/products/${p.slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>${p.image.startsWith("http") ? p.image : `${BASE_URL}${p.image}`}</image:loc>
      <image:title>${p.name} - Ritik Footwear Store Palora</image:title>
      <image:caption>${p.brand} ${p.category} footwear in Palora, Maharashtra</image:caption>
    </image:image>
  </url>`
          )
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pageUrls}
${categoryUrls}
${productUrls}
</urlset>`;

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
