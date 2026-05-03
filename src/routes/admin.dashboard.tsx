import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { isAdminLoggedIn, getQuestions, saveQuestions, setAdminSession, resetQuestions } from "@/lib/storage";
import { DEFAULT_QUESTIONS, type Question } from "@/data/questions";
import { NeonBackground } from "@/components/NeonBackground";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Admin" }, { name: "robots", content: "noindex" }] }),
  component: Dashboard,
});

function emptyQ(): Question {
  return { id: `q_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`, question: "", options: ["", "", "", ""], correct: 0, category: "" };
}

function Dashboard() {
  const nav = useNavigate();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [editing, setEditing] = useState<Question | null>(null);
  const [search, setSearch] = useState("");
  const [msg, setMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isAdminLoggedIn()) { nav({ to: "/admin" }); return; }
    setQuestions(getQuestions());
  }, [nav]);

  function persist(qs: Question[]) {
    setQuestions(qs);
    saveQuestions(qs);
  }

  function logout() {
    setAdminSession(false);
    nav({ to: "/admin" });
  }

  function startNew() { setEditing(emptyQ()); }
  function startEdit(q: Question) { setEditing({ ...q, options: [...q.options] }); }

  function saveEditing() {
    if (!editing) return;
    if (!editing.question.trim()) return setMsg("Question text required");
    if (editing.options.some((o) => !o.trim())) return setMsg("All 4 options required");
    const exists = questions.find((q) => q.id === editing.id);
    const next = exists
      ? questions.map((q) => (q.id === editing.id ? editing : q))
      : [editing, ...questions];
    persist(next);
    setEditing(null);
    flash("Saved");
  }

  function del(id: string) {
    if (!confirm("Delete this question?")) return;
    persist(questions.filter((q) => q.id !== id));
  }

  function flash(t: string) {
    setMsg(t);
    setTimeout(() => setMsg(""), 2000);
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(questions, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "sada-questions.json"; a.click();
    URL.revokeObjectURL(url);
  }

  function importJson(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) throw new Error("Not an array");
        const valid: Question[] = parsed.filter((q: any) =>
          q && typeof q.question === "string" && Array.isArray(q.options) && q.options.length === 4 && typeof q.correct === "number"
        ).map((q: any) => ({
          id: q.id || `q_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          question: String(q.question),
          options: q.options.map(String),
          correct: Math.max(0, Math.min(3, Number(q.correct))),
          category: q.category ? String(q.category) : "",
        }));
        if (valid.length === 0) throw new Error("No valid questions");
        if (confirm(`Import ${valid.length} questions? This REPLACES current questions.`)) {
          persist(valid);
          flash(`Imported ${valid.length} questions`);
        }
      } catch (e: any) {
        flash("Import failed: " + e.message);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  function restoreDefaults() {
    if (!confirm("Restore default 80 Malayalam questions? Your edits will be lost.")) return;
    resetQuestions();
    persist([...DEFAULT_QUESTIONS]);
    flash("Defaults restored");
  }

  const filtered = search
    ? questions.filter((q) => q.question.toLowerCase().includes(search.toLowerCase()) || (q.category || "").toLowerCase().includes(search.toLowerCase()))
    : questions;

  return (
    <div className="relative min-h-screen overflow-hidden">
      <NeonBackground />
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-6">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link to="/" className="font-display text-xs tracking-widest text-muted-foreground hover:text-primary">← HOME</Link>
            <h1 className="text-shimmer mt-1 font-display text-3xl font-black tracking-widest">ADMIN PANEL</h1>
            <p className="text-sm text-muted-foreground">{questions.length} questions in bank</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/admin/change-password" className="rounded-lg border border-primary/40 px-4 py-2 font-display text-xs tracking-widest hover:bg-primary/20">PASSWORD</Link>
            <button onClick={logout} className="rounded-lg border border-destructive/40 px-4 py-2 font-display text-xs tracking-widest text-destructive hover:bg-destructive/20">LOGOUT</button>
          </div>
        </header>

        {msg && <div className="mb-4 rounded-lg border border-primary/40 bg-primary/10 p-3 text-sm">{msg}</div>}

        <div className="mb-4 flex flex-wrap gap-2">
          <button onClick={startNew} className="btn-neon rounded-lg px-4 py-2 font-display text-sm tracking-widest">+ ADD QUESTION</button>
          <button onClick={() => fileRef.current?.click()} className="rounded-lg border border-primary/40 px-4 py-2 font-display text-sm tracking-widest hover:bg-primary/20">↑ IMPORT JSON</button>
          <button onClick={exportJson} className="rounded-lg border border-primary/40 px-4 py-2 font-display text-sm tracking-widest hover:bg-primary/20">↓ EXPORT JSON</button>
          <button onClick={restoreDefaults} className="rounded-lg border border-muted px-4 py-2 font-display text-sm tracking-widest hover:bg-muted/40">RESTORE DEFAULTS</button>
          <input ref={fileRef} type="file" accept="application/json" onChange={importJson} className="hidden" />
        </div>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search questions..."
          className="mb-4 w-full rounded-lg border border-primary/30 bg-background/40 px-4 py-3 outline-none focus:border-primary"
        />

        <div className="space-y-2">
          {filtered.map((q, i) => (
            <div key={q.id} className="glass flex items-start gap-3 rounded-lg p-4">
              <div className="font-display w-8 shrink-0 text-sm text-muted-foreground">{i + 1}</div>
              <div className="flex-1">
                <div className="font-malayalam text-base">{q.question}</div>
                <div className="mt-1 flex flex-wrap gap-2 text-xs">
                  {q.options.map((o, j) => (
                    <span key={j} className={`rounded px-2 py-0.5 ${j === q.correct ? "bg-success/20 text-success border border-success/40" : "bg-muted/30 text-muted-foreground"}`}>
                      {String.fromCharCode(65 + j)}. {o}
                    </span>
                  ))}
                </div>
                {q.category && <div className="mt-1 font-malayalam text-xs text-primary/70">{q.category}</div>}
              </div>
              <div className="flex shrink-0 gap-1">
                <button onClick={() => startEdit(q)} className="rounded border border-primary/40 px-3 py-1 text-xs hover:bg-primary/20">Edit</button>
                <button onClick={() => del(q.id)} className="rounded border border-destructive/40 px-3 py-1 text-xs text-destructive hover:bg-destructive/20">Del</button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <div className="text-center text-muted-foreground py-8">No questions</div>}
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm">
          <div className="glass max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold tracking-widest text-primary">EDIT QUESTION</h2>
              <button onClick={() => setEditing(null)} className="text-muted-foreground hover:text-foreground">✕</button>
            </div>

            <label className="mb-3 block">
              <span className="mb-1 block font-display text-xs tracking-widest text-primary/80">QUESTION (Malayalam)</span>
              <textarea
                value={editing.question}
                onChange={(e) => setEditing({ ...editing, question: e.target.value })}
                rows={2}
                className="font-malayalam w-full rounded-lg border border-primary/30 bg-background/40 px-3 py-2 outline-none focus:border-primary"
              />
            </label>

            <label className="mb-3 block">
              <span className="mb-1 block font-display text-xs tracking-widest text-primary/80">CATEGORY (optional)</span>
              <input
                value={editing.category || ""}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="w-full rounded-lg border border-primary/30 bg-background/40 px-3 py-2 outline-none focus:border-primary"
              />
            </label>

            <div className="mb-4 space-y-2">
              <div className="font-display text-xs tracking-widest text-primary/80">OPTIONS — SELECT CORRECT</div>
              {editing.options.map((opt, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={editing.correct === i}
                    onChange={() => setEditing({ ...editing, correct: i })}
                    className="h-5 w-5 accent-primary"
                  />
                  <div className="font-display w-6 text-sm text-primary">{String.fromCharCode(65 + i)}</div>
                  <input
                    value={opt}
                    onChange={(e) => {
                      const ops = [...editing.options];
                      ops[i] = e.target.value;
                      setEditing({ ...editing, options: ops });
                    }}
                    className="font-malayalam flex-1 rounded-lg border border-primary/30 bg-background/40 px-3 py-2 outline-none focus:border-primary"
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <button onClick={() => setEditing(null)} className="flex-1 rounded-lg border border-muted px-4 py-3 font-display text-sm tracking-widest hover:bg-muted/40">CANCEL</button>
              <button onClick={saveEditing} className="btn-neon flex-1 rounded-lg px-4 py-3 font-display text-sm tracking-widest">SAVE</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
