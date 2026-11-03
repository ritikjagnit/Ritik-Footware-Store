import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Image as ImageIcon,
  Copy,
  Plus,
  Search,
  ExternalLink,
  Trash2,
  Check,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import p1 from "@/assets/paragon-1.png";
import p2 from "@/assets/paragon-2.png";
import p3 from "@/assets/paragon-3.png";
import p4 from "@/assets/paragon-4.png";
import p5 from "@/assets/paragon-5.png";
import p6 from "@/assets/paragon-6.png";
import heroImg from "@/assets/paragon-hero.png";
import logoImg from "@/assets/logo.png";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/admin/media")({
  head: () => ({ meta: [{ title: "Media Library CMS — Ritik Footwear" }] }),
  component: AdminMediaPage,
});

type MediaItem = {
  id: string;
  name: string;
  url: string;
  type: "product" | "banner" | "logo";
  size: string;
  dimensions: string;
};

const INITIAL_MEDIA: MediaItem[] = [
  { id: "1", name: "Paragon Hero Showcase", url: heroImg, type: "banner", size: "894 KB", dimensions: "1536 x 1536" },
  { id: "2", name: "Paragon Max Formal Men", url: p1, type: "product", size: "490 KB", dimensions: "1024 x 1024" },
  { id: "3", name: "Paragon Vertex Sandals Men", url: p2, type: "product", size: "498 KB", dimensions: "1024 x 1024" },
  { id: "4", name: "Paragon Solea Ladies Sandal", url: p3, type: "product", size: "531 KB", dimensions: "1024 x 1024" },
  { id: "5", name: "Paragon Kids Play Shoes", url: p4, type: "product", size: "609 KB", dimensions: "1024 x 1024" },
  { id: "6", name: "Paragon Solea Ladies Chappal", url: p5, type: "product", size: "532 KB", dimensions: "1024 x 1024" },
  { id: "7", name: "Paragon Vertex Daily Chappal", url: p6, type: "product", size: "546 KB", dimensions: "1024 x 1024" },
  { id: "8", name: "Ritik Footwear Logo Badge", url: logoImg, type: "logo", size: "130 KB", dimensions: "512 x 512" },
];

function AdminMediaPage() {
  const [items, setItems] = useState<MediaItem[]>(INITIAL_MEDIA);
  const [query, setQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewItem, setPreviewItem] = useState<MediaItem | null>(null);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [newUrl, setNewUrl] = useState("");
  const [newName, setNewName] = useState("");
  const [newType, setNewType] = useState<"product" | "banner" | "logo">("product");

  const copyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    toast.success("Image URL copied to clipboard!");
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl.trim() || !newName.trim()) {
      toast.error("Please enter image title and image URL");
      return;
    }
    const item: MediaItem = {
      id: Date.now().toString(),
      name: newName.trim(),
      url: newUrl.trim(),
      type: newType,
      size: "Custom",
      dimensions: "Web URL",
    };
    setItems([item, ...items]);
    toast.success("Media asset added successfully!");
    setUploadModalOpen(false);
    setNewUrl("");
    setNewName("");
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this media asset from list?")) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      toast.info("Media item removed");
    }
  };

  const filtered = items.filter((m) => {
    if (filterType !== "all" && m.type !== filterType) return false;
    if (query && !m.name.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-wider text-primary font-bold mb-1">
            Asset Storage & CDN
          </div>
          <h1 className="font-display text-3xl font-extrabold text-foreground">
            Media Library
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage product photos, shoe banners, and promotional artwork.
          </p>
        </div>

        <button
          onClick={() => setUploadModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-ember text-background font-bold text-xs uppercase tracking-wider hover:opacity-90 shadow-md transition self-start sm:self-auto"
        >
          <Upload className="w-4 h-4" /> Add Image Asset
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search images..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-secondary/50 border border-border/60 text-xs focus:outline-none focus:border-primary"
          />
        </div>

        <div className="flex flex-wrap gap-2 self-start sm:self-auto">
          {["all", "product", "banner", "logo"].map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
                filterType === t
                  ? "bg-gradient-ember text-background font-bold"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Media Assets */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((item) => {
          const isCopied = copiedId === item.id;
          return (
            <div
              key={item.id}
              className="glass rounded-2xl border border-border/60 overflow-hidden group shadow-card flex flex-col justify-between"
            >
              <div
                className="relative aspect-square bg-gradient-noir p-4 flex items-center justify-center cursor-pointer overflow-hidden"
                onClick={() => setPreviewItem(item)}
              >
                <img
                  src={item.url}
                  alt={item.name}
                  className="max-h-full max-w-full object-contain group-hover:scale-108 transition-transform duration-300"
                />
                <span className="absolute top-2 left-2 text-[9px] uppercase tracking-wider font-bold bg-secondary/80 text-foreground px-2 py-0.5 rounded backdrop-blur">
                  {item.type}
                </span>
              </div>

              <div className="p-3 border-t border-border/40 space-y-1.5">
                <div className="font-semibold text-xs text-foreground truncate">{item.name}</div>
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>{item.dimensions}</span>
                  <span>{item.size}</span>
                </div>

                <div className="flex gap-2 pt-1.5 border-t border-border/30">
                  <button
                    onClick={() => copyUrl(item.id, item.url)}
                    className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg glass text-[11px] font-semibold hover:bg-secondary transition"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3 h-3 text-green-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-muted-foreground" /> Copy URL
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 rounded-lg glass hover:text-destructive transition"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Preview Dialog */}
      <Dialog open={!!previewItem} onOpenChange={(open) => !open && setPreviewItem(null)}>
        <DialogContent className="max-w-xl bg-card border border-border/70 p-6 rounded-3xl">
          {previewItem && (
            <div className="space-y-4">
              <DialogHeader>
                <DialogTitle className="font-display text-lg font-bold">
                  {previewItem.name}
                </DialogTitle>
              </DialogHeader>
              <div className="aspect-square bg-gradient-noir rounded-2xl p-6 flex items-center justify-center">
                <img
                  src={previewItem.url}
                  alt={previewItem.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="flex justify-between items-center text-xs text-muted-foreground">
                <span>Resolution: {previewItem.dimensions}</span>
                <span>File Size: {previewItem.size}</span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Media Dialog */}
      <Dialog open={uploadModalOpen} onOpenChange={setUploadModalOpen}>
        <DialogContent className="max-w-md bg-card border border-border/70 p-6 sm:p-8 rounded-3xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold">
              Add New Image Asset
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleAddMedia} className="space-y-4 mt-2">
            <div>
              <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                Asset Name *
              </label>
              <input
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Paragon Red Sneaker Lateral View"
                className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border/60 text-xs focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                Asset Type
              </label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border/60 text-xs focus:outline-none focus:border-primary cursor-pointer"
              >
                <option value="product">Product Photo</option>
                <option value="banner">Store Banner</option>
                <option value="logo">Brand Logo</option>
              </select>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                Image URL (Cloudinary, Supabase or Web URL) *
              </label>
              <input
                required
                type="url"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://images.unsplash.com/... or storage url"
                className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border/60 text-xs font-mono focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-border/40">
              <button
                type="button"
                onClick={() => setUploadModalOpen(false)}
                className="px-4 py-2 rounded-xl glass hover:bg-secondary text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl bg-gradient-ember text-background font-bold text-xs uppercase tracking-wider hover:opacity-90 shadow-md transition"
              >
                Add Asset
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
