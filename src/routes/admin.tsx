import { createFileRoute, Navigate, Outlet } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Ritik Footwear CMS" }, { name: "robots", content: "noindex" }] }),
  component: AdminGate,
});

function AdminGate() {
  const { user, isAdmin, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center pt-20">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }
  if (!user) return <Navigate to="/login" />;
  if (!isAdmin) {
    return (
      <div className="min-h-screen grid place-items-center pt-20 px-4">
        <div className="glass rounded-3xl p-8 max-w-md text-center">
          <h1 className="font-display text-xl font-bold">Not authorized</h1>
          <p className="text-sm text-muted-foreground mt-2">Your account does not have admin access.</p>
        </div>
      </div>
    );
  }
  return <AdminLayout />;
}

// Children render in AdminLayout's <Outlet />
export { Outlet };
