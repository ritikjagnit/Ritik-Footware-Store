import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { MapPin, Phone, MessageCircle, Send } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { STORE, telLink, contactWhatsApp } from "@/lib/whatsapp";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Ritik Footwear Store Palora" },
      { name: "description", content: "Visit, call or WhatsApp Ritik Footwear Store in Palora, Maharashtra." },
      { property: "og:title", content: "Contact Ritik Footwear" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  phone: z.string().trim().min(7, "Phone required").max(20),
  email: z.string().trim().email("Invalid email").max(255).optional().or(z.literal("")),
  productInterest: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Message required").max(1000),
});

function ContactPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd) as Record<string, string>;
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach(i => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    // Persist to DB so admin sees it in Inquiries
    await supabase.from("inquiries").insert({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email || null,
      product_interest: parsed.data.productInterest || null,
      message: parsed.data.message,
      source: "contact_form",
    });
    window.open(contactWhatsApp(parsed.data), "_blank");
  }

  return (
    <PageShell>
      <PageHeader eyebrow="Get in touch" title="We're here, in Palora." subtitle="Drop us a line — we usually reply within minutes on WhatsApp." />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 grid lg:grid-cols-[1.1fr_1fr] gap-6">
        <form onSubmit={onSubmit} className="glass rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-2xl font-bold">Send us an inquiry</h2>
          <Field label="Your name" name="name" error={errors.name} required />
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Mobile number" name="phone" type="tel" error={errors.phone} required />
            <Field label="Email (optional)" name="email" type="email" error={errors.email} />
          </div>
          <Field label="Product interest (optional)" name="productInterest" placeholder="e.g. Ember Runner, size 9" error={errors.productInterest} />
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">Message *</label>
            <textarea name="message" rows={4} required maxLength={1000}
              className="mt-1.5 w-full px-4 py-3 rounded-xl bg-background/40 border border-border focus:outline-none focus:border-primary text-sm" />
            {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
          </div>
          <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-gradient-ember text-background font-semibold text-sm glow-ember">
            <Send className="w-4 h-4" /> Send via WhatsApp
          </button>
          <p className="text-xs text-muted-foreground text-center">Submits directly to our admin WhatsApp (+91 {STORE.phone}).</p>
        </form>

        <div className="space-y-4">
          <div className="glass rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold mb-4">Reach us</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3"><MapPin className="w-5 h-5 text-primary mt-0.5" /><span>{STORE.address}</span></li>
              <li><a href={telLink()} className="flex items-center gap-3 hover:text-primary"><Phone className="w-5 h-5 text-primary" /><span>+91 {STORE.phone}</span></a></li>
              <li><a href={`https://wa.me/${STORE.intlPhone}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-primary"><MessageCircle className="w-5 h-5 text-primary" />WhatsApp +91 {STORE.phone}</a></li>
            </ul>
          </div>
          <div className="rounded-3xl overflow-hidden glass aspect-[4/3]">
            <iframe src={STORE.mapsEmbed} loading="lazy" className="w-full h-full" title="Store location" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Field({ label, name, type = "text", error, required, placeholder }:
  { label: string; name: string; type?: string; error?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-muted-foreground">{label}{required && " *"}</label>
      <input name={name} type={type} required={required} placeholder={placeholder} maxLength={255}
        className="mt-1.5 w-full px-4 py-3 rounded-xl bg-background/40 border border-border focus:outline-none focus:border-primary text-sm" />
      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
    </div>
  );
}
