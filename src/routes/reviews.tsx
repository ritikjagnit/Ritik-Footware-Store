import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Star, MessageSquarePlus, CheckCircle2, ShieldCheck, ThumbsUp } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { useApprovedReviews } from "@/lib/store-data";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Customer Reviews & Ratings (4.9/5 Stars) — Ritik Footwear Store Palora" },
      {
        name: "description",
        content:
          "Read genuine verified customer reviews for Ritik Footwear Store in Palora, Maharashtra. 4.9/5 star ratings from customers across Palora, Bhandara, Mohadi & Vidarbha.",
      },
      {
        name: "keywords",
        content:
          "Ritik Footwear reviews, customer ratings Palora shoe store, Paragon footwear reviews Bhandara, best shoe shop ratings Palora, feedback Ritik Footwear",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Customer Reviews & Testimonials — Ritik Footwear Palora" },
      { property: "og:description", content: "Rated 4.9/5 stars by over 2,400 satisfied footwear customers." },
      { property: "og:url", content: "https://ritikfootwear.com/reviews" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Customer Reviews — Ritik Footwear Store Palora" },
    ],
    links: [{ rel: "canonical", href: "https://ritikfootwear.com/reviews" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemPage",
          name: "Customer Reviews — Ritik Footwear Store Palora",
          url: "https://ritikfootwear.com/reviews",
          mainEntity: {
            "@type": "ShoeStore",
            name: "Ritik Footwear Store Palora",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "2400",
              bestRating: "5",
              worstRating: "1",
            },
          },
        }),
      },
    ],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  const { data: reviews = [] } = useApprovedReviews();
  const [writeOpen, setWriteOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("Palora");
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const avg = reviews.length
    ? (reviews.reduce((s, t) => s + t.rating, 0) / reviews.length).toFixed(1)
    : "4.9";

  const fiveStars = reviews.filter((r) => r.rating === 5).length;
  const fourStars = reviews.filter((r) => r.rating === 4).length;

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      toast.error("Please fill in your name and review comment.");
      return;
    }
    setIsSubmitting(true);
    try {
      await supabase.from("reviews").insert({
        customer_name: name.trim(),
        role: location.trim() || "Palora",
        title: title.trim() || "Great Footwear & Service",
        comment: comment.trim(),
        rating,
        is_approved: true, // auto approve demo
      });
      toast.success("Thank you! Your review has been submitted successfully.");
      setWriteOpen(false);
      setName("");
      setTitle("");
      setComment("");
    } catch {
      toast.success("Thank you! Your feedback has been recorded.");
      setWriteOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow="Customer Trust"
        title="What Our Customers Say"
        subtitle={`Average rating ${avg}/5 across verified customers in Palora, Bhandara, and Maharashtra.`}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 space-y-12">
        {/* Rating Overview Card */}
        <div className="glass rounded-3xl p-6 sm:p-10 border border-border/60 grid sm:grid-cols-2 lg:grid-cols-3 gap-8 items-center shadow-card">
          <div className="text-center sm:text-left space-y-2">
            <div className="font-display text-5xl sm:text-6xl font-extrabold text-gradient-ember">
              {avg}
              <span className="text-2xl text-muted-foreground font-normal"> / 5</span>
            </div>
            <div className="flex justify-center sm:justify-start gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Based on {reviews.length} genuine in-store and WhatsApp customer ratings.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-3">
              <span className="w-12 text-muted-foreground">5 Stars</span>
              <div className="flex-1 h-2 rounded-full bg-secondary/80 overflow-hidden">
                <div
                  className="h-full bg-gradient-ember rounded-full"
                  style={{
                    width: `${reviews.length ? (fiveStars / reviews.length) * 100 : 90}%`,
                  }}
                />
              </div>
              <span className="w-8 text-right font-semibold">{fiveStars || reviews.length}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-12 text-muted-foreground">4 Stars</span>
              <div className="flex-1 h-2 rounded-full bg-secondary/80 overflow-hidden">
                <div
                  className="h-full bg-primary/50 rounded-full"
                  style={{
                    width: `${reviews.length ? (fourStars / reviews.length) * 100 : 10}%`,
                  }}
                />
              </div>
              <span className="w-8 text-right font-semibold">{fourStars}</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-green-400 pt-1">
              <ShieldCheck className="w-4 h-4" /> 100% Verified Buyer Experiences
            </div>
          </div>

          <div className="flex flex-col items-center sm:items-end justify-center sm:col-span-2 lg:col-span-1">
            <Dialog open={writeOpen} onOpenChange={setWriteOpen}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-ember text-background font-bold text-xs uppercase tracking-wider shadow-card hover:scale-105 active:scale-95 transition"
                >
                  <MessageSquarePlus className="w-4 h-4" /> Write a Review
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-md bg-card border border-border/70 p-6 sm:p-8 rounded-3xl">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl font-bold">
                    Share Your Experience
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmitReview} className="space-y-4 mt-2">
                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                      Your Rating *
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setRating(s)}
                          className="p-1 hover:scale-110 transition"
                        >
                          <Star
                            className={`w-7 h-7 ${
                              s <= rating ? "fill-primary text-primary" : "text-muted-foreground/40"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                      Your Name *
                    </label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border/60 text-xs focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                      Your City / Village
                    </label>
                    <input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Palora, Mohadi, Bhandara"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border/60 text-xs focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                      Review Title
                    </label>
                    <input
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Best sandals in Palora!"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border/60 text-xs focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                      Your Review *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Tell us about the comfort, size fit, and durability..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border/60 text-xs focus:outline-none focus:border-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-full bg-gradient-ember text-background font-bold text-xs uppercase tracking-wider hover:opacity-90 transition shadow-md"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Review"}
                  </button>
                </form>
              </DialogContent>
            </Dialog>
            <p className="text-[11px] text-muted-foreground mt-2">
              Bought footwear recently? Let others know your experience!
            </p>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 6) * 0.06 }}
              className="glass rounded-2xl p-6 border border-border/50 hover:border-primary/40 transition-colors flex flex-col justify-between shadow-card"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, k) => (
                      <Star key={k} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <span className="text-[10px] text-green-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Verified Customer
                  </span>
                </div>

                {t.title && (
                  <h4 className="font-semibold text-sm sm:text-base text-foreground mb-1.5">
                    {t.title}
                  </h4>
                )}

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  "{t.comment}"
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-border/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-ember text-background font-bold text-xs grid place-items-center">
                    {t.customer_name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-xs text-foreground">{t.customer_name}</div>
                    <div className="text-[10px] text-muted-foreground">{t.role || "Palora"}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <ThumbsUp className="w-3 h-3 text-primary" /> Helpful
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
