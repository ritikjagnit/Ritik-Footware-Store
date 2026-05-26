import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/settings")({ component: SettingsAdmin });

function SettingsAdmin() {
  const [s, setS] = useState<any>(null);
  useEffect(() => {
    supabase.from("site_settings").select("*").eq("id", 1).single().then(({ data }) => setS(data));
  }, []);
  async function save() {
    const { error } = await supabase.from("site_settings").update(s).eq("id", 1);
    if (error) return toast.error(error.message);
    toast.success("Settings saved");
  }
  if (!s) return <div className="text-muted-foreground text-sm">Loading…</div>;
  const F = (k: string, label: string, type = "text") => (
    <div>
      <label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</label>
      <input type={type} value={s[k] ?? ""} onChange={(e) => setS({ ...s, [k]: e.target.value })}
        className="mt-1.5 w-full px-4 py-2.5 rounded-xl bg-background/40 border border-border text-sm" />
    </div>
  );
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold">Site Settings</h1>
        <button onClick={save} className="px-5 py-2.5 rounded-full bg-gradient-ember text-background text-sm font-semibold glow-ember">Save</button>
      </div>
      <div className="glass rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold">Branding</h2>
        <div className="grid sm:grid-cols-2 gap-3">{F("site_name", "Site name")}{F("tagline", "Tagline")}{F("logo_url", "Logo URL")}</div>
      </div>
      <div className="glass rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold">Hero section</h2>
        <div className="grid sm:grid-cols-2 gap-3">{F("hero_title", "Title")}{F("hero_subtitle", "Subtitle")}{F("hero_cta_text", "Button text")}{F("hero_cta_link", "Button link")}{F("hero_image_url", "Image URL")}</div>
      </div>
      <div className="glass rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold">Contact & social</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {F("contact_phone", "Phone")}{F("whatsapp_number", "WhatsApp (e.g. 917666407223)")}
          {F("contact_email", "Email")}{F("contact_address", "Address")}
          {F("instagram_url", "Instagram URL")}{F("facebook_url", "Facebook URL")}{F("youtube_url", "YouTube URL")}
        </div>
      </div>
      <div className="glass rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold">SEO</h2>
        <div className="grid sm:grid-cols-2 gap-3">{F("meta_title", "Meta title")}{F("meta_keywords", "Meta keywords")}</div>
        <div>
          <label className="text-xs uppercase tracking-wider text-muted-foreground">Meta description</label>
          <textarea rows={3} value={s.meta_description ?? ""} onChange={(e) => setS({ ...s, meta_description: e.target.value })}
            className="mt-1.5 w-full px-4 py-2.5 rounded-xl bg-background/40 border border-border text-sm" />
        </div>
      </div>
      <div className="glass rounded-2xl p-6 space-y-3">
        <h2 className="font-display text-lg font-bold">Sections on/off</h2>
        {(["show_offers_section", "show_reviews_section", "show_blog_section"] as const).map((k) => (
          <label key={k} className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!s[k]} onChange={(e) => setS({ ...s, [k]: e.target.checked })} className="w-4 h-4 accent-primary" />
            {k.replace(/_/g, " ")}
          </label>
        ))}
      </div>
    </div>
  );
}
