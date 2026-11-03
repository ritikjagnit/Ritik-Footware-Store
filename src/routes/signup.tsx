import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, UserPlus } from "lucide-react";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Create Account — Ritik Footwear" }] }),
  component: SignupPage,
});

function SignupPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 6) return toast.error("Password must be at least 6 characters");
    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/admin` },
      });
      setLoading(false);
      if (error) return toast.error(error.message);
      toast.success("Account created — signing you in…");
      // Try immediate sign-in (works if email confirmation is auto-confirmed)
      const { error: signInErr } = await supabase.auth.signInWithPassword({ email, password });
      if (!signInErr) navigate({ to: "/admin" });
      else toast.info("Please check your email to confirm your account.");
    } catch (err: any) {
      setLoading(false);
      toast.error(
        "Supabase connection failed (DNS/Network error). Please verify your VITE_SUPABASE_URL in .env"
      );
    }
  }

  return (
    <main className="min-h-screen grid place-items-center px-4 pt-20">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass rounded-3xl p-8">
        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-ember grid place-items-center font-display text-2xl font-black text-background glow-ember">R</div>
          <h1 className="font-display text-2xl font-bold mt-3">Create Account</h1>
          <p className="text-sm text-muted-foreground mt-1">First user becomes the admin</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full px-4 py-3 rounded-xl bg-background/40 border border-border focus:outline-none focus:border-primary text-sm" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">Password (min 6)</label>
            <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full px-4 py-3 rounded-xl bg-background/40 border border-border focus:outline-none focus:border-primary text-sm" />
          </div>
          <button disabled={loading} className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-gradient-ember text-background font-semibold text-sm glow-ember disabled:opacity-60">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />} Create account
          </button>
        </form>
        <p className="text-xs text-center text-muted-foreground mt-4">
          Already registered? <Link to="/login" className="text-primary font-medium">Sign in</Link>
        </p>
      </motion.div>
    </main>
  );
}
