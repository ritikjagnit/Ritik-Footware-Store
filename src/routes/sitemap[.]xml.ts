import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { products } from "@/data/products";

const BASE_URL = "";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", priority: "1.0", changefreq: "weekly" },
          { path: "/shop", priority: "0.9", changefreq: "weekly" },
          { path: "/categories", priority: "0.8" },
          { path: "/offers", priority: "0.8" },
          { path: "/reviews", priority: "0.6" },
          { path: "/about", priority: "0.5" },
          { path: "/contact", priority: "0.7" },
          ...products.map(p => ({ path: `/products/${p.slug}`, priority: "0.7" })),
        ];
        const urls = entries.map(e => `  <url>
    <loc>${BASE_URL}${e.path}</loc>
    ${e.changefreq ? `<changefreq>${e.changefreq}</changefreq>` : ""}
    <priority>${e.priority}</priority>
  </url>`).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
