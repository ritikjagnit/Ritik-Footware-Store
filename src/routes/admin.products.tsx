import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, X } from "lucide-react";

export const Route = createFileRoute("/admin/products")({
  component: ProductsAdmin,
});

type Product = {
  id: string; name: string; slug: string; price: number; stock: number;
  is_active: boolean; is_featured: boolean; is_trending: boolean;
  category_id: string | null; description: string | null;
  sizes: string[]; colors: string[]; images: string[];
};
type Category = { id: string; name: string };

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function ProductsAdmin() {
  const [items, setItems] = useState<Product[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [editing, setEditing] = useState<Partial<Product> | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const [{ data: products }, { data: categories }] = await Promise.all([
      supabase.from("products").select("*").order("created_at", { ascending: false }),
      supabase.from("categories").select("id,name").order("sort_order"),
    ]);
    setItems((products ?? []) as Product[]);
    setCats((categories ?? []) as Category[]);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function save() {
    if (!editing) return;
    const payload = {
      name: editing.name ?? "",
      slug: editing.slug || slugify(editing.name ?? ""),
      description: editing.description ?? "",
      price: Number(editing.price ?? 0),
      stock: Number(editing.stock ?? 0),
      category_id: editing.category_id || null,
      sizes: editing.sizes ?? [],
      colors: editing.colors ?? [],
      images: editing.images ?? [],
      is_active: editing.is_active ?? true,
      is_featured: editing.is_featured ?? false,
      is_trending: editing.is_trending ?? false,
    };
    if (!payload.name) return toast.error("Name required");
    const { error } = editing.id
      ? await supabase.from("products").update(payload).eq("id", editing.id)
      : await supabase.from("products").insert(payload);
    if (error) return toast.error(error.message);
    toast.success("Saved");
    setEditing(null);
    load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold">Products</h1>
          <p className="text-sm text-muted-foreground mt-1">{items.length} total</p>
        </div>
        <button onClick={() => setEditing({})} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-ember text-background font-semibold text-sm glow-ember">
          <Plus className="w-4 h-4" /> New product
        </button>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/30 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Price</th>
                <th className="text-left px-4 py-3">Stock</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {loading && <tr><td colSpan={5} className="px-4 py-6 text-center text-muted-foreground">Loading…</td></tr>}
              {!loading && items.length === 0 && <tr><td colSpan={5} className="px-4 py-6 text-center text-muted-foreground">No products yet</td></tr>}
              {items.map((p) => (
                <tr key={p.id} className="border-t border-border/30">
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3">₹{Number(p.price).toLocaleString("en-IN")}</td>
                  <td className="px-4 py-3">{p.stock}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${p.is_active ? "bg-emerald-500/20 text-emerald-400" : "bg-muted text-muted-foreground"}`}>
                      {p.is_active ? "Active" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <button onClick={() => setEditing(p)} className="p-2 rounded-lg hover:bg-secondary"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => remove(p.id)} className="p-2 rounded-lg hover:bg-secondary text-destructive"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur grid place-items-center p-4 overflow-y-auto">
          <div className="glass rounded-3xl p-6 w-full max-w-2xl my-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-bold">{editing.id ? "Edit" : "New"} product</h2>
              <button onClick={() => setEditing(null)} className="p-2 rounded-lg hover:bg-secondary"><X className="w-4 h-4" /></button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <Field label="Name *" value={editing.name ?? ""} onChange={(v) => setEditing({ ...editing, name: v, slug: editing.slug || slugify(v) })} />
              <Field label="Slug" value={editing.slug ?? ""} onChange={(v) => setEditing({ ...editing, slug: v })} />
              <Field label="Price (₹) *" type="number" value={String(editing.price ?? "")} onChange={(v) => setEditing({ ...editing, price: Number(v) })} />
              <Field label="Stock" type="number" value={String(editing.stock ?? "")} onChange={(v) => setEditing({ ...editing, stock: Number(v) })} />
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">Category</label>
                <select value={editing.category_id ?? ""} onChange={(e) => setEditing({ ...editing, category_id: e.target.value || null })}
                  className="mt-1.5 w-full px-4 py-3 rounded-xl bg-background/40 border border-border text-sm">
                  <option value="">— none —</option>
                  {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <Field label="Sizes (comma sep.)" value={(editing.sizes ?? []).join(",")} onChange={(v) => setEditing({ ...editing, sizes: v.split(",").map(s => s.trim()).filter(Boolean) })} />
              <Field label="Colors (comma sep.)" value={(editing.colors ?? []).join(",")} onChange={(v) => setEditing({ ...editing, colors: v.split(",").map(s => s.trim()).filter(Boolean) })} />
              <div className="sm:col-span-2">
                <Field label="Image URLs (comma sep.)" value={(editing.images ?? []).join(",")} onChange={(v) => setEditing({ ...editing, images: v.split(",").map(s => s.trim()).filter(Boolean) })} />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">Description</label>
                <textarea rows={3} value={editing.description ?? ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="mt-1.5 w-full px-4 py-3 rounded-xl bg-background/40 border border-border text-sm" />
              </div>
              <Toggle label="Active" value={editing.is_active ?? true} onChange={(v) => setEditing({ ...editing, is_active: v })} />
              <Toggle label="Featured" value={editing.is_featured ?? false} onChange={(v) => setEditing({ ...editing, is_featured: v })} />
              <Toggle label="Trending" value={editing.is_trending ?? false} onChange={(v) => setEditing({ ...editing, is_trending: v })} />
            </div>
            <div className="flex justify-end gap-2 mt-5">
              <button onClick={() => setEditing(null)} className="px-4 py-2.5 rounded-full glass text-sm font-medium">Cancel</button>
              <button onClick={save} className="px-5 py-2.5 rounded-full bg-gradient-ember text-background text-sm font-semibold glow-ember">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full px-4 py-3 rounded-xl bg-background/40 border border-border text-sm" />
    </div>
  );
}
function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="w-4 h-4 accent-primary" />
      <span className="text-sm">{label}</span>
    </label>
  );
}
