import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/reviews")({ component: ReviewsAdmin });

function ReviewsAdmin() {
  const [rows, setRows] = useState<any[]>([]);
  async function load() {
    const { data } = await supabase.from("reviews").select("*").order("created_at", { ascending: false });
    setRows(data ?? []);
  }
  useEffect(() => { load(); }, []);
  async function toggle(id: string, val: boolean) {
    await supabase.from("reviews").update({ is_approved: val }).eq("id", id);
    load();
  }
  async function del(id: string) {
    if (!confirm("Delete?")) return;
    await supabase.from("reviews").delete().eq("id", id); load();
  }
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Reviews</h1>
      <div className="space-y-3">
        {rows.length === 0 && <div className="glass rounded-2xl p-6 text-center text-muted-foreground text-sm">No reviews yet</div>}
        {rows.map((r) => (
          <div key={r.id} className="glass rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div className="font-medium">{r.customer_name} · {"★".repeat(r.rating)}</div>
              <div className="flex gap-2">
                <button onClick={() => toggle(r.id, !r.is_approved)} className={`text-xs px-3 py-1 rounded-full ${r.is_approved ? "bg-emerald-500/20 text-emerald-400" : "bg-muted text-muted-foreground"}`}>
                  {r.is_approved ? "Approved" : "Pending"}
                </button>
                <button onClick={() => del(r.id)} className="text-xs px-3 py-1 rounded-full bg-destructive/20 text-destructive">Delete</button>
              </div>
            </div>
            {r.title && <div className="text-sm font-medium mt-2">{r.title}</div>}
            <p className="text-sm text-muted-foreground mt-1">{r.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
