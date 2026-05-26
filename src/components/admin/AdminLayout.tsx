import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Package, FolderTree, ShoppingCart, MessageSquare,
  Star, FileText, Image as ImageIcon, Settings, LogOut, Menu, X, Home
} from "lucide-react";
import { useState } from "react";
import { signOut } from "@/lib/auth";
import { toast } from "sonner";

const nav = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/categories", label: "Categories", icon: FolderTree },
  { to: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { to: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  { to: "/admin/reviews", label: "Reviews", icon: Star },
  { to: "/admin/blog", label: "Blog", icon: FileText },
  { to: "/admin/media", label: "Media", icon: ImageIcon },
  { to: "/admin/settings", label: "Settings", icon: Settings },
] as const;

export function AdminLayout() {
  const path = useRouterState({ select: (r) => r.location.pathname });
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  async function handleLogout() {
    await signOut();
    toast.success("Signed out");
    navigate({ to: "/login" });
  }

  const SidebarItems = () => (
    <>
      {nav.map((n) => {
        const active = "exact" in n && n.exact ? path === n.to : path.startsWith(n.to);
        const Icon = n.icon;
        return (
          <Link key={n.to} to={n.to} onClick={() => setOpen(false)}
            className={`relative flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}>
            <Icon className="w-4 h-4" /> {n.label}
          </Link>
        );
      })}
    </>
  );

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-16 inset-x-0 z-40 glass border-b border-border/50 px-4 py-3 flex items-center justify-between">
        <div className="font-display font-bold text-sm">Admin</div>
        <button onClick={() => setOpen(!open)} className="w-9 h-9 grid place-items-center rounded-lg glass">
          {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="hidden lg:flex flex-col w-64 min-h-[calc(100vh-4rem)] border-r border-border/50 p-4 sticky top-16 self-start">
          <div className="px-3 py-2 mb-3">
            <div className="font-display text-lg font-bold">Admin CMS</div>
            <div className="text-xs text-muted-foreground">Ritik Footwear</div>
          </div>
          <nav className="flex-1 space-y-1"><SidebarItems /></nav>
          <div className="space-y-1 pt-3 border-t border-border/50">
            <Link to="/" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary">
              <Home className="w-4 h-4" /> View store
            </Link>
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary">
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </div>
        </aside>

        {/* Mobile drawer */}
        {open && (
          <motion.aside initial={{ x: -260 }} animate={{ x: 0 }}
            className="lg:hidden fixed top-[7.5rem] left-0 bottom-0 z-40 w-64 glass border-r border-border/50 p-4 overflow-y-auto">
            <nav className="space-y-1"><SidebarItems /></nav>
            <div className="space-y-1 pt-3 border-t border-border/50 mt-3">
              <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground">
                <Home className="w-4 h-4" /> View store
              </Link>
              <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground">
                <LogOut className="w-4 h-4" /> Sign out
              </button>
            </div>
          </motion.aside>
        )}

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 pt-20 lg:pt-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
