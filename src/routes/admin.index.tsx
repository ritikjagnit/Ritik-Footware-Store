import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Package, ShoppingCart, MessageSquare, Star, TrendingUp } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, orders: 0, inquiries: 0, reviews: 0 });

  useEffect(() => {
    (async () => {
      const [p, o, i, r] = await Promise.all([
        supabase.from("products").select("*", { count: "exact", head: true }),
        supabase.from("orders").select("*", { count: "exact", head: true }),
        supabase.from("inquiries").select("*", { count: "exact", head: true }),
        supabase.from("reviews").select("*", { count: "exact", head: true }),
      ]);
      setStats({
        products: p.count ?? 0,
        orders: o.count ?? 0,
        inquiries: i.count ?? 0,
        reviews: r.count ?? 0,
      });
    })();
  }, []);

  const cards = [
    { label: "Products", value: stats.products, icon: Package, color: "from-orange-500 to-red-500" },
    { label: "Orders", value: stats.orders, icon: ShoppingCart, color: "from-emerald-500 to-teal-500" },
    { label: "Inquiries", value: stats.inquiries, icon: MessageSquare, color: "from-blue-500 to-indigo-500" },
    { label: "Reviews", value: stats.reviews, icon: Star, color: "from-yellow-500 to-amber-500" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Welcome to your store CMS</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, idx) => {
          const Icon = c.icon;
          return (
            <motion.div key={c.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }} className="glass rounded-2xl p-5">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} grid place-items-center mb-3`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-3xl font-display font-bold">{c.value}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{c.label}</div>
            </motion.div>
          );
        })}
      </div>
      <div className="glass rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-3"><TrendingUp className="w-4 h-4 text-primary" /><h2 className="font-display text-lg font-bold">Getting started</h2></div>
        <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
          <li>Add or edit products in <strong>Products</strong></li>
          <li>Manage categories under <strong>Categories</strong></li>
          <li>Inquiries from the contact form land in <strong>Inquiries</strong></li>
          <li>Customize site name, hero, contact, social links in <strong>Settings</strong></li>
        </ul>
      </div>
    </div>
  );
}
