import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Award, Users, Sparkles, MapPin, CheckCircle2, ShieldCheck, Heart, ArrowRight } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { STORE } from "@/lib/whatsapp";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Our Story & Heritage | Ritik Footwear Store Palora" },
      {
        name: "description",
        content:
          "The story behind Ritik Footwear Store in Palora, Maharashtra. Authorized Paragon retailer providing 100% genuine, durable footwear with personal care, village prices, and 7-day exchange guarantee.",
      },
      {
        name: "keywords",
        content:
          "about Ritik Footwear, Palora shoe shop story, Paragon retailer Palora, trusted footwear store Maharashtra, shoe store founder Palora",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "About Ritik Footwear Store Palora — From Palora With Passion" },
      {
        property: "og:description",
        content: "Genuine footwear for men, women & kids. Our history, values, and promise to Palora.",
      },
      { property: "og:url", content: "https://ritikfootwear.com/about" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About Us — Ritik Footwear Store Palora" },
    ],
    links: [{ rel: "canonical", href: "https://ritikfootwear.com/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Ritik Footwear Store Palora",
          url: "https://ritikfootwear.com/about",
          description: "Learn about Ritik Footwear Store in Palora, Maharashtra, authorized Paragon dealer.",
          mainEntity: {
            "@type": "ShoeStore",
            name: "Ritik Footwear Store Palora",
            telephone: "+91-7666407223",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Palora",
              addressRegion: "Maharashtra",
              postalCode: "441904",
              addressCountry: "IN",
            },
          },
        }),
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Award,
    title: "100% Genuine Quality",
    text: "Every single pair in our showroom is sourced directly from certified brand distributors. No knockoffs, ever.",
  },
  {
    icon: Users,
    title: "Palora Community First",
    text: "We treat every customer who walks in or texts us like family, offering honest advice on comfort and longevity.",
  },
  {
    icon: Sparkles,
    title: "Modern Style & Durability",
    text: "From classic wedding formals to heavy-duty farm and monsoon chappals, our collection stands the test of time.",
  },
  {
    icon: MapPin,
    title: "Showroom Experience",
    text: "Visit our physical store on Main Road Palora. Try the cushion, measure your size accurately, and take your pair home.",
  },
];

function AboutPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Our Heritage"
        title="From Palora, With Passion."
        subtitle={`${STORE.name} is built on a simple foundation: genuine footwear, honest village prices, and relationships that last years.`}
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 space-y-12">
        {/* Main Story Block */}
        <div className="glass rounded-3xl p-8 sm:p-12 border border-border/60 shadow-card space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 fill-primary" /> Dedicated to Palora & Vidarbha
          </div>

          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-foreground leading-tight">
            Footwear that understands Indian lifestyles.
          </h2>

          <div className="space-y-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
            <p>
              Started right here in Palora, Maharashtra, Ritik Footwear Store was founded to bring top-tier, certified national footwear brands like <strong className="text-foreground">Paragon</strong> within easy reach of our local community.
            </p>
            <p>
              We realized that finding comfortable, durable footwear shouldn't require long bus rides to big cities. Whether you need rugged sandals for the fields, feather-light chappals for around the house, office-ready formals, or joyful school shoes for children, we curate pairs that give you real value for your hard-earned money.
            </p>
            <p>
              Now with our digital WhatsApp storefront, customers in Palora and neighboring towns can view our entire stock on their phone, pick their exact size, and have shoes delivered right to their doorstep!
            </p>
          </div>

          <div className="pt-4 border-t border-border/40 grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-gradient-ember">
                2,400+
              </div>
              <div className="text-[10px] sm:text-xs uppercase text-muted-foreground mt-0.5">
                Happy Customers
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-gradient-ember">
                100%
              </div>
              <div className="text-[10px] sm:text-xs uppercase text-muted-foreground mt-0.5">
                Genuine Brand Warranty
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-gradient-ember">
                7 Days
              </div>
              <div className="text-[10px] sm:text-xs uppercase text-muted-foreground mt-0.5">
                Size Exchange
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars */}
        <div>
          <h3 className="font-display text-2xl font-bold mb-6 text-center">
            Why Our Customers Trust Us
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-2xl p-6 border border-border/50 hover:border-primary/40 transition flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-gradient-ember grid place-items-center text-background mb-4 shadow">
                    <v.icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-bold text-base mb-1.5 text-foreground">{v.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{v.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Showroom CTA */}
        <div className="glass rounded-3xl p-8 sm:p-10 border border-primary/40 text-center space-y-4">
          <h3 className="font-display text-2xl sm:text-3xl font-bold">
            Drop by our showroom in Palora
          </h3>
          <p className="text-sm text-muted-foreground max-w-lg mx-auto">
            Located on Main Road, Palora. Open 7 days a week from 9:00 AM to 9:30 PM.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/contact"
              className="px-6 py-3 rounded-full bg-gradient-ember text-background font-bold text-xs uppercase tracking-wider hover:scale-105 transition"
            >
              Get Directions & Store Hours
            </Link>
            <Link
              to="/shop"
              className="px-6 py-3 rounded-full glass border border-border/60 hover:bg-secondary font-bold text-xs uppercase tracking-wider transition"
            >
              Browse Footwear Catalog <ArrowRight className="w-3.5 h-3.5 inline ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
