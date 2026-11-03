import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { MapPin, Phone, MessageCircle, Send, Clock, CheckCircle2, Navigation } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { STORE, telLink, contactWhatsApp } from "@/lib/whatsapp";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us, Store Location & WhatsApp Ordering — Ritik Footwear Store Palora" },
      {
        name: "description",
        content:
          "Visit, call or WhatsApp Ritik Footwear Store in Palora, Maharashtra. Open all 7 days from 9:00 AM to 9:30 PM. Order directly on WhatsApp or call +91-7666407223 for inquiries and doorstep delivery.",
      },
      {
        name: "keywords",
        content:
          "contact Ritik Footwear, Palora shoe shop phone number, shoe shop location Palora, WhatsApp footwear ordering Palora, Ritik Footwear address Maharashtra, Bhandara shoe store contact",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Contact Ritik Footwear Store Palora — Showroom & Phone" },
      {
        property: "og:description",
        content: "Main Road Palora, Maharashtra. Phone: +91-7666407223. Open 7 days a week.",
      },
      { property: "og:url", content: "https://ritikfootwear.com/contact" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contact Us — Ritik Footwear Store Palora" },
    ],
    links: [{ rel: "canonical", href: "https://ritikfootwear.com/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Ritik Footwear Store Palora",
          url: "https://ritikfootwear.com/contact",
          mainEntity: {
            "@type": "ShoeStore",
            name: "Ritik Footwear Store Palora",
            telephone: "+91-7666407223",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Main Road, Palora",
              addressLocality: "Palora",
              addressRegion: "Maharashtra",
              postalCode: "441904",
              addressCountry: "IN",
            },
            openingHours: "Mo-Su 09:00-21:30",
          },
        }),
      },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  phone: z.string().trim().min(7, "Valid mobile number is required").max(20),
  email: z.string().trim().email("Invalid email").max(255).optional().or(z.literal("")),
  productInterest: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Please enter your message").max(1000),
});

function ContactPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd) as Record<string, string>;
    const parsed = schema.safeParse(data);

    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        errs[i.path[0] as string] = i.message;
      });
      setErrors(errs);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      // Save inquiry to Supabase for admin tracking
      await supabase.from("inquiries").insert({
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email || null,
        product_interest: parsed.data.productInterest || null,
        message: parsed.data.message,
        source: "contact_form",
      });
    } catch {
      // ignore network errors if any
    }

    toast.success("Opening WhatsApp with your inquiry...");
    window.open(contactWhatsApp(parsed.data), "_blank");
    setIsSubmitting(false);
  }

  return (
    <PageShell>
      <PageHeader
        eyebrow="Visit or Reach Out"
        title="We're Here in Palora."
        subtitle="Have a question about sizes, available models, or bulk inquiries? Message us on WhatsApp or visit our showroom."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 grid lg:grid-cols-[1.1fr_1fr] gap-8">
        {/* Contact Form */}
        <form
          onSubmit={onSubmit}
          className="glass rounded-3xl p-6 sm:p-10 border border-border/60 space-y-4 shadow-card"
        >
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Send us an Inquiry
            </h2>
            <p className="text-xs text-muted-foreground">
              Fill this quick form to connect directly with Ritik bhai via WhatsApp.
            </p>
          </div>

          <Field label="Your Full Name *" name="name" error={errors.name} placeholder="e.g. Anand Deshmukh" required />

          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="WhatsApp / Mobile Number *"
              name="phone"
              type="tel"
              error={errors.phone}
              placeholder="e.g. 9876543210"
              required
            />
            <Field
              label="Email Address (Optional)"
              name="email"
              type="email"
              error={errors.email}
              placeholder="e.g. anand@gmail.com"
            />
          </div>

          <Field
            label="Footwear Interest (Optional)"
            name="productInterest"
            placeholder="e.g. Paragon Max Men's Formal (Size 9)"
            error={errors.productInterest}
          />

          <div>
            <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
              Your Message or Question *
            </label>
            <textarea
              name="message"
              rows={4}
              required
              maxLength={1000}
              placeholder="Tell us what size you're looking for, or ask about delivery in your village..."
              className="mt-1.5 w-full px-4 py-3 rounded-xl bg-background/50 border border-border/60 focus:outline-none focus:border-primary text-xs sm:text-sm text-foreground"
            />
            {errors.message && (
              <p className="text-xs text-destructive mt-1">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-gradient-ember text-background font-bold text-xs uppercase tracking-wider shadow-card hover:scale-[1.01] active:scale-95 transition"
          >
            <Send className="w-4 h-4" />
            {isSubmitting ? "Connecting..." : "Send Inquiry via WhatsApp"}
          </button>
          <p className="text-[11px] text-muted-foreground text-center">
            Submits directly to our official WhatsApp (+91 {STORE.phone}). Instant replies during store hours.
          </p>
        </form>

        {/* Store Location & Timings */}
        <div className="space-y-6">
          <div className="glass rounded-3xl p-6 sm:p-8 border border-border/60 space-y-5 shadow-card">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Showroom Details
            </h2>

            <ul className="space-y-4 text-xs sm:text-sm">
              <li className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-primary/20 text-primary grid place-items-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-foreground">Physical Store Address</div>
                  <div className="text-muted-foreground mt-0.5">{STORE.address}</div>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-green-500/20 text-green-400 grid place-items-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-foreground">Showroom Timings</div>
                  <div className="text-muted-foreground mt-0.5">
                    Monday to Sunday: <strong>9:00 AM – 9:30 PM</strong> (Open All 7 Days)
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-primary/20 text-primary grid place-items-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-foreground">Phone Support</div>
                  <a
                    href={telLink()}
                    className="text-primary hover:underline font-semibold mt-0.5 block"
                  >
                    +91 {STORE.phone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[#25D366]/20 text-[#25D366] grid place-items-center shrink-0 mt-0.5">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-foreground">WhatsApp Direct Support</div>
                  <a
                    href={`https://wa.me/${STORE.intlPhone}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#25D366] hover:underline font-semibold mt-0.5 block"
                  >
                    +91 {STORE.phone} (Chat Now)
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Google Maps Embed */}
          <div className="rounded-3xl overflow-hidden glass border border-border/60 aspect-[4/3] shadow-card">
            <iframe
              src={STORE.mapsEmbed}
              loading="lazy"
              className="w-full h-full border-0"
              title="Ritik Footwear Location in Palora"
            />
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-1.5 w-full px-4 py-2.5 rounded-xl bg-background/50 border border-border/60 focus:outline-none focus:border-primary text-xs sm:text-sm text-foreground"
      />
      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
    </div>
  );
}
