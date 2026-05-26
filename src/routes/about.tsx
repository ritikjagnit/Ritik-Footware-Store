import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Award, Users, Sparkles, MapPin } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { STORE } from "@/lib/whatsapp";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Ritik Footwear Store Palora" },
      { name: "description", content: "The story behind Ritik Footwear Store — Palora's home for premium sneakers and formal shoes." },
      { property: "og:title", content: "About Ritik Footwear" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const values = [
  { icon: Award, title: "Genuine quality", text: "Every pair handpicked. No knockoffs, no shortcuts." },
  { icon: Users, title: "Built for Palora", text: "A neighbourhood store with a national-grade selection." },
  { icon: Sparkles, title: "Style that lasts", text: "We curate trends that look as good next year." },
  { icon: MapPin, title: "Local-first", text: "Visit our store. Touch the leather. Try the fit." },
];

function AboutPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Our Story" title={`From Palora, with passion.`} subtitle={`${STORE.name} was born from a love for honest footwear — comfortable, stylish, and crafted to last.`} />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="glass rounded-3xl p-8 sm:p-12 shadow-card">
          <p className="text-lg leading-relaxed text-muted-foreground">
            What started as a small shop in Palora is now a destination for sneakerheads, runners and well-dressed gentlemen across Maharashtra. We hand-pick every model, work directly with trusted brands, and obsess over fit and finish — so you walk out confident.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Whether it's a first pair for a kid, a courtside high-top, or a wedding-day oxford — we treat every customer like family.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {values.map((v, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-6">
              <div className="w-11 h-11 rounded-xl bg-gradient-ember grid place-items-center text-background mb-4"><v.icon className="w-5 h-5" /></div>
              <h3 className="font-display font-bold text-lg mb-1">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
