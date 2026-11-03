import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  FileText,
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  Calendar,
  Tag,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/blog")({
  head: () => ({ meta: [{ title: "Blog & Announcements CMS — Ritik Footwear" }] }),
  component: AdminBlogPage,
});

type BlogPost = {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  isPublished: boolean;
  views: number;
};

const INITIAL_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "paragon-summer-sandals-collection-2026",
    title: "Paragon Summer Sandals Collection 2026 Arrives in Palora",
    category: "New Arrivals",
    excerpt: "Discover the newest Vertex and Solea models engineered for monsoon resistance and high-breathability.",
    content: "The latest 2026 Paragon summer drop brings water-resistant PU leather and non-skid soles designed specifically for Indian weather conditions. Available in UK sizes 6 through 11 in our Palora showroom.",
    author: "Ritik Deshmukh",
    publishedAt: "2026-03-15",
    isPublished: true,
    views: 420,
  },
  {
    id: "2",
    slug: "how-to-choose-the-perfect-formal-shoe-size",
    title: "How to Choose the Perfect Formal Shoe Size for Indian Feet",
    category: "Footwear Guide",
    excerpt: "Tips on UK sizing vs Indian foot shapes, leather break-in periods, and all-day office comfort.",
    content: "Indian feet often have wider forefeet than Western sizes. When picking a formal shoe for daily office or wedding wear, always measure your foot length in centimeters in the evening when feet are naturally swollen.",
    author: "Ritik Deshmukh",
    publishedAt: "2026-02-28",
    isPublished: true,
    views: 312,
  },
  {
    id: "3",
    slug: "chappal-care-and-durability-tips",
    title: "5 Simple Ways to Make Your Daily Chappals Last 2x Longer",
    category: "Care Tips",
    excerpt: "Essential cleaning and storage tips to keep your daily wear chappals looking brand new.",
    content: "Avoid leaving PU chappals in direct scorching sun for days at a time. Clean mud with mild soap water and a soft brush to prevent outsole hardening.",
    author: "Ritik Deshmukh",
    publishedAt: "2026-02-10",
    isPublished: true,
    views: 185,
  },
];

function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_POSTS);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("New Arrivals");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [isPublished, setIsPublished] = useState(true);

  const openNewPost = () => {
    setEditingPost(null);
    setTitle("");
    setSlug("");
    setCategory("New Arrivals");
    setExcerpt("");
    setContent("");
    setIsPublished(true);
    setModalOpen(true);
  };

  const openEditPost = (p: BlogPost) => {
    setEditingPost(p);
    setTitle(p.title);
    setSlug(p.slug);
    setCategory(p.category);
    setExcerpt(p.excerpt);
    setContent(p.content);
    setIsPublished(p.isPublished);
    setModalOpen(true);
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!editingPost) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "")
      );
    }
  };

  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("Please provide both title and content.");
      return;
    }

    if (editingPost) {
      setPosts((prev) =>
        prev.map((p) =>
          p.id === editingPost.id
            ? {
                ...p,
                title: title.trim(),
                slug: slug.trim() || p.slug,
                category,
                excerpt: excerpt.trim(),
                content: content.trim(),
                isPublished,
              }
            : p
        )
      );
      toast.success("Post updated successfully!");
    } else {
      const newPost: BlogPost = {
        id: Date.now().toString(),
        title: title.trim(),
        slug:
          slug.trim() ||
          title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)+/g, ""),
        category,
        excerpt: excerpt.trim(),
        content: content.trim(),
        author: "Ritik Deshmukh",
        publishedAt: new Date().toISOString().split("T")[0],
        isPublished,
        views: 0,
      };
      setPosts([newPost, ...posts]);
      toast.success("New blog post created!");
    }
    setModalOpen(false);
  };

  const handleDeletePost = (id: string) => {
    if (confirm("Are you sure you want to delete this blog post?")) {
      setPosts((prev) => prev.filter((p) => p.id !== id));
      toast.info("Blog post deleted.");
    }
  };

  const filtered = posts.filter((p) =>
    `${p.title} ${p.category} ${p.excerpt}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-wider text-primary font-bold mb-1">
            Store Content CMS
          </div>
          <h1 className="font-display text-3xl font-extrabold text-foreground">
            Blog Posts & News
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Publish footwear care guides, new Paragon announcements, and festival sale notices.
          </p>
        </div>

        <button
          onClick={openNewPost}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-ember text-background font-bold text-xs uppercase tracking-wider hover:opacity-90 shadow-md transition self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Create New Post
        </button>
      </div>

      {/* Search and Stats Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-secondary/50 border border-border/60 text-xs focus:outline-none focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground self-start sm:self-auto">
          <span>
            Total: <strong>{posts.length}</strong> posts
          </span>
          <span>•</span>
          <span>
            Published: <strong>{posts.filter((p) => p.isPublished).length}</strong>
          </span>
        </div>
      </div>

      {/* Posts Table / Cards */}
      <div className="glass rounded-2xl border border-border/60 overflow-hidden shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-secondary/40 text-muted-foreground font-semibold uppercase text-[11px] tracking-wider border-b border-border/50">
              <tr>
                <th className="p-4">Post Title</th>
                <th className="p-4">Category</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Views</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {filtered.map((post) => (
                <tr key={post.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="p-4 font-semibold text-foreground max-w-xs">
                    <div className="truncate">{post.title}</div>
                    <div className="text-[11px] text-muted-foreground truncate">{post.excerpt}</div>
                  </td>
                  <td className="p-4">
                    <span className="bg-primary/10 text-primary px-2.5 py-1 rounded-lg text-xs font-medium">
                      {post.category}
                    </span>
                  </td>
                  <td className="p-4 text-muted-foreground text-xs whitespace-nowrap">
                    {post.publishedAt}
                  </td>
                  <td className="p-4">
                    {post.isPublished ? (
                      <span className="text-green-400 font-semibold text-xs inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Published
                      </span>
                    ) : (
                      <span className="text-muted-foreground text-xs font-medium">Draft</span>
                    )}
                  </td>
                  <td className="p-4 text-muted-foreground font-mono">{post.views}</td>
                  <td className="p-4 text-right space-x-2 whitespace-nowrap">
                    <button
                      onClick={() => openEditPost(post)}
                      className="p-1.5 rounded-lg glass hover:text-primary transition"
                      aria-label="Edit"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeletePost(post.id)}
                      className="p-1.5 rounded-lg glass hover:text-destructive transition"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Post Dialog */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-2xl bg-card border border-border/70 p-6 sm:p-8 rounded-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-bold">
              {editingPost ? "Edit Blog Post" : "Create New Post"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSavePost} className="space-y-4 mt-2">
            <div>
              <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                Post Title *
              </label>
              <input
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Best Rainy Season Footwear for Palora"
                className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border/60 text-xs focus:outline-none focus:border-primary"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                  URL Slug
                </label>
                <input
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. best-rainy-season-footwear"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border/60 text-xs font-mono focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border/60 text-xs focus:outline-none focus:border-primary cursor-pointer"
                >
                  <option value="New Arrivals">New Arrivals</option>
                  <option value="Footwear Guide">Footwear Guide</option>
                  <option value="Care Tips">Care Tips</option>
                  <option value="Festive Offers">Festive Offers</option>
                  <option value="Palora Store News">Palora Store News</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                Short Excerpt
              </label>
              <input
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Brief 1-line summary that appears on cards..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border/60 text-xs focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                Post Content (Markdown or Text) *
              </label>
              <textarea
                required
                rows={6}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write the full post here..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border/60 text-xs focus:outline-none focus:border-primary leading-relaxed"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="isPublished"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="rounded accent-primary w-4 h-4 cursor-pointer"
              />
              <label htmlFor="isPublished" className="text-xs font-medium cursor-pointer">
                Publish immediately to website
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-border/40">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2.5 rounded-xl glass hover:bg-secondary text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-ember text-background font-bold text-xs uppercase tracking-wider hover:opacity-90 shadow-md transition"
              >
                Save Post
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
