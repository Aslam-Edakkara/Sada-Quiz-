import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getAdmin, isAdminLoggedIn, updateAdmin } from "@/lib/storage";
import { NeonBackground } from "@/components/NeonBackground";

export const Route = createFileRoute("/admin/change-password")({
  head: () => ({ meta: [{ title: "Change Password — Admin" }, { name: "robots", content: "noindex" }] }),
  component: ChangePassword,
});

function ChangePassword() {
  const nav = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!isAdminLoggedIn()) { nav({ to: "/admin" }); return; }
    setUsername(getAdmin().username);
  }, [nav]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (!username.trim()) return setErr("Username required");
    if (password.length < 6) return setErr("Password must be at least 6 characters");
    if (password !== confirm) return setErr("Passwords do not match");
    updateAdmin(username.trim(), password);
    nav({ to: "/admin/dashboard" });
  }

  const mustChange = getAdmin().mustChange;

  return (
    <div className="relative min-h-screen overflow-hidden">
      <NeonBackground />
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <form onSubmit={submit} className="glass w-full max-w-md rounded-2xl p-8">
          {!mustChange && <Link to="/admin/dashboard" className="mb-6 inline-block font-display text-xs tracking-widest text-muted-foreground hover:text-primary">← BACK</Link>}
          <h1 className="text-shimmer mb-2 font-display text-2xl font-black tracking-widest">
            {mustChange ? "SET YOUR CREDENTIALS" : "CHANGE PASSWORD"}
          </h1>
          <p className="mb-6 font-malayalam text-sm text-muted-foreground">
            {mustChange ? "ആദ്യം നിങ്ങളുടെ ക്രെഡൻഷ്യൽസ് മാറ്റണം" : "നിങ്ങളുടെ പാസ്‌വേഡ് മാറ്റുക"}
          </p>

          <label className="mb-4 block">
            <span className="mb-1 block font-display text-xs tracking-widest text-primary/80">USERNAME</span>
            <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full rounded-lg border border-primary/30 bg-background/40 px-4 py-3 outline-none focus:border-primary" required />
          </label>
          <label className="mb-4 block">
            <span className="mb-1 block font-display text-xs tracking-widest text-primary/80">NEW PASSWORD</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-lg border border-primary/30 bg-background/40 px-4 py-3 outline-none focus:border-primary" required />
          </label>
          <label className="mb-6 block">
            <span className="mb-1 block font-display text-xs tracking-widest text-primary/80">CONFIRM PASSWORD</span>
            <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="w-full rounded-lg border border-primary/30 bg-background/40 px-4 py-3 outline-none focus:border-primary" required />
          </label>

          {err && <div className="mb-4 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">{err}</div>}

          <button type="submit" className="btn-neon w-full rounded-lg py-3 font-display text-base font-bold tracking-widest">SAVE</button>
        </form>
      </div>
    </div>
  );
}
