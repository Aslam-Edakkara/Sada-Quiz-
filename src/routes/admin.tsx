import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getAdmin, isAdminLoggedIn, setAdminSession, verifyAdmin } from "@/lib/storage";
import { NeonBackground } from "@/components/NeonBackground";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — SADA Quiz" },
      { name: "description", content: "Admin login for SADA Quiz management." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  const nav = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    if (isAdminLoggedIn()) {
      nav({ to: "/admin/dashboard" });
    }
  }, [nav]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (!verifyAdmin(username, password)) {
      setErr("Invalid credentials");
      return;
    }
    setAdminSession(true);
    const a = getAdmin();
    if (a.mustChange) nav({ to: "/admin/change-password" });
    else nav({ to: "/admin/dashboard" });
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <NeonBackground />
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <form onSubmit={submit} className="glass w-full max-w-md rounded-2xl p-8 shadow-[0_0_60px_oklch(0.65_0.28_305/0.3)]">
          <Link to="/" className="mb-6 inline-block font-display text-xs tracking-widest text-muted-foreground hover:text-primary">
            ← BACK
          </Link>
          <h1 className="text-shimmer mb-2 font-display text-3xl font-black tracking-widest">ADMIN</h1>
          <p className="mb-6 text-sm text-muted-foreground">Sign in to manage questions</p>

          <label className="mb-4 block">
            <span className="mb-1 block font-display text-xs tracking-widest text-primary/80">USERNAME</span>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-primary/30 bg-background/40 px-4 py-3 font-body text-foreground outline-none focus:border-primary focus:shadow-[0_0_20px_oklch(0.65_0.28_305/0.4)] transition-all"
              required
            />
          </label>
          <label className="mb-6 block">
            <span className="mb-1 block font-display text-xs tracking-widest text-primary/80">PASSWORD</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-primary/30 bg-background/40 px-4 py-3 font-body text-foreground outline-none focus:border-primary focus:shadow-[0_0_20px_oklch(0.65_0.28_305/0.4)] transition-all"
              required
            />
          </label>

          {err && <div className="mb-4 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">{err}</div>}

          <button type="submit" className="btn-neon w-full rounded-lg py-3 font-display text-base font-bold tracking-widest">
            SIGN IN
          </button>

        </form>
      </div>
    </div>
  );
}
