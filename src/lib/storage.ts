import { DEFAULT_QUESTIONS, type Question } from "@/data/questions";

const Q_KEY = "sada_questions_v2";
const ADMIN_KEY = "sada_admin_v3";

export function getQuestions(): Question[] {
  if (typeof window === "undefined") return DEFAULT_QUESTIONS;
  try {
    const raw = localStorage.getItem(Q_KEY);
    if (!raw) return DEFAULT_QUESTIONS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {}
  return DEFAULT_QUESTIONS;
}

export function saveQuestions(qs: Question[]) {
  localStorage.setItem(Q_KEY, JSON.stringify(qs));
}

export function resetQuestions() {
  localStorage.removeItem(Q_KEY);
}

export type AdminCreds = {
  username: string;
  passwordHash: string;
  mustChange: boolean;
};

// Tiny hash (not cryptographic — local-only demo auth)
function hash(s: string): string {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return String(h);
}

export function getAdmin(): AdminCreds {
  if (typeof window === "undefined") return defaultAdmin();
  try {
    const raw = localStorage.getItem(ADMIN_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  const def = defaultAdmin();
  localStorage.setItem(ADMIN_KEY, JSON.stringify(def));
  return def;
}

function defaultAdmin(): AdminCreds {
  return { username: "muhammadaslamt167@gmail.com", passwordHash: hash("As.44297717"), mustChange: false };
}

export function verifyAdmin(username: string, password: string): boolean {
  const a = getAdmin();
  return a.username === username && a.passwordHash === hash(password);
}

export function updateAdmin(username: string, password: string) {
  const a: AdminCreds = { username, passwordHash: hash(password), mustChange: false };
  localStorage.setItem(ADMIN_KEY, JSON.stringify(a));
}

const SESSION_KEY = "sada_admin_session";
export function setAdminSession(v: boolean) {
  if (v) sessionStorage.setItem(SESSION_KEY, "1");
  else sessionStorage.removeItem(SESSION_KEY);
}
export function isAdminLoggedIn(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(SESSION_KEY) === "1";
}
