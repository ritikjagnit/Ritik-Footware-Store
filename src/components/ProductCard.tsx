import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { Product } from "@/data/products";

export function ProductCard({ p, i = 0 }: { p: Product; i?: number }) {
  const discount = p.offerPrice ? Math.round(100 - (p.offerPrice / p.price) * 100) : 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: i * 0.06 }}
    >
      <Link
        to="/products/$slug"
        params={{ slug: p.slug }}
        className="group block relative overflow-hidden rounded-2xl glass shadow-card"
      >
        <div className="relative aspect-square overflow-hidden bg-gradient-noir">
          {p.badges?.[0] && (
            <span className={`absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
              p.badges[0] === "Hot" || p.badges[0] === "Limited"
                ? "bg-gradient-ember text-background"
                : "glass text-foreground"
            }`}>
              {p.badges[0]}
            </span>
          )}
          {discount > 0 && (
            <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-bold bg-destructive text-destructive-foreground">
              -{discount}%
            </span>
          )}
          <img
            src={p.image}
            alt={p.name}
            loading="lazy"
            width={1024}
            height={1024}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="p-4 sm:p-5">
          <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">{p.brand} · {p.gender}</div>
          <h3 className="font-display font-semibold text-base sm:text-lg leading-tight mb-2 group-hover:text-primary transition-colors">
            {p.name}
          </h3>
          <div className="flex items-center gap-1 mb-3 text-xs text-muted-foreground">
            <Star className="w-3.5 h-3.5 fill-primary text-primary" />
            <span className="text-foreground font-medium">{p.rating}</span>
            <span>({p.reviews})</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-display text-lg sm:text-xl font-bold">
              ₹{(p.offerPrice ?? p.price).toLocaleString("en-IN")}
            </span>
            {p.offerPrice && (
              <span className="text-sm text-muted-foreground line-through">₹{p.price.toLocaleString("en-IN")}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
