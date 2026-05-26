import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/categories")({ component: CategoriesAdmin });

type Cat = { id: string; name: string; slug: string; is_active: boolean; sort_order: number };

function CategoriesAdmin() {
  const [items, setItems] = useState<Cat[]>([]);
  const [name, setName] = useState("");

  async function load() {
    const { data } = await supabase.from("categories").select("*").order("sort_order");
    setItems((data ?? []) as Cat[]);
  }
  useEffect(() => { load(); }, []);

  async function add() {
    if (!name) return;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const { error } = await supabase.from("categories").insert({ name, slug, sort_order: items.length });
    if (error) return toast.error(error.message);
    setName(""); load();
  }
  async function toggle(c: Cat) {
    await supabase.from("categories").update({ is_active: !c.is_active }).eq("id", c.id);
    load();
  }
  async function remove(id: string) {
    if (!confirm("Delete?")) return;
    await supabase.from("categories").delete().eq("id", id);
    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Categories</h1>
      <div className="glass rounded-2xl p-4 flex gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New category name"
          className="flex-1 px-4 py-2.5 rounded-xl bg-background/40 border border-border text-sm" />
        <button onClick={add} className="px-5 py-2.5 rounded-full bg-gradient-ember text-background text-sm font-semibold">Add</button>
      </div>
      <div className="glass rounded-2xl divide-y divide-border/30">
        {items.map((c) => (
          <div key={c.id} className="flex items-center justify-between px-4 py-3">
            <div>
              <div className="font-medium">{c.name}</div>
              <div className="text-xs text-muted-foreground">{c.slug}</div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => toggle(c)} className={`text-xs px-3 py-1 rounded-full ${c.is_active ? "bg-emerald-500/20 text-emerald-400" : "bg-muted text-muted-foreground"}`}>
                {c.is_active ? "Active" : "Hidden"}
              </button>
              <button onClick={() => remove(c.id)} className="text-xs px-3 py-1 rounded-full bg-destructive/20 text-destructive">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
