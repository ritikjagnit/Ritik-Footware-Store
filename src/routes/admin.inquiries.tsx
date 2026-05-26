import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/inquiries")({ component: InquiriesAdmin });

function InquiriesAdmin() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => {
    supabase.from("inquiries").select("*").order("created_at", { ascending: false }).then(({ data }) => setRows(data ?? []));
  }, []);
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Inquiries</h1>
      <div className="space-y-3">
        {rows.length === 0 && <div className="glass rounded-2xl p-6 text-center text-muted-foreground text-sm">No inquiries yet</div>}
        {rows.map((i) => (
          <div key={i.id} className="glass rounded-2xl p-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <div className="font-medium">{i.name} <span className="text-xs text-muted-foreground">· {i.phone}</span></div>
                {i.email && <div className="text-xs text-muted-foreground">{i.email}</div>}
              </div>
              <div className="text-xs text-muted-foreground">{new Date(i.created_at).toLocaleString("en-IN")}</div>
            </div>
            {i.product_interest && <div className="text-xs mt-2"><span className="text-muted-foreground">Interested in: </span>{i.product_interest}</div>}
            <p className="text-sm mt-2 whitespace-pre-wrap">{i.message}</p>
            <a href={`https://wa.me/91${i.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer"
              className="inline-block mt-3 text-xs px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400">Reply on WhatsApp</a>
          </div>
        ))}
      </div>
    </div>
  );
}
