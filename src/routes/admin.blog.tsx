import { createFileRoute } from "@tanstack/react-router";
function Stub({ title }: { title: string }) {
  return (
    <div className="space-y-3">
      <h1 className="font-display text-3xl font-bold">{title}</h1>
      <div className="glass rounded-2xl p-6 text-sm text-muted-foreground">Coming in Phase B — full management UI for {title.toLowerCase()}.</div>
    </div>
  );
}
export const Route = createFileRoute("/admin/blog")({ component: () => <Stub title="Blog Posts" /> });
