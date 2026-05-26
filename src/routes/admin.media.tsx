import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/admin/media")({
  component: () => (
    <div className="space-y-3">
      <h1 className="font-display text-3xl font-bold">Media Library</h1>
      <div className="glass rounded-2xl p-6 text-sm text-muted-foreground">Coming in Phase B — drag-and-drop uploads via storage buckets.</div>
    </div>
  ),
});
