"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Eye, EyeOff, KeyRound, LogOut, UserRound } from "lucide-react";
import { API, authFetch, type Profile } from "../lib";
import { Card, PanelHeader, ghostBtn, inputCls, primaryBtn } from "./ui";

const firstError = (v: unknown) => (Array.isArray(v) ? v.join(" ") : typeof v === "string" ? v : undefined);

function Notice({ ok, text }: { ok: boolean; text: string }) {
  return (
    <p
      role={ok ? "status" : "alert"}
      className={`mt-4 flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm ${
        ok ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"
      }`}
    >
      {ok && <CheckCircle2 className="h-4 w-4" />}
      {text}
    </p>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-[#0f1b3d] dark:text-white">{label}</span>
      {children}
    </label>
  );
}

function ProfileForm({ profile, onSaved }: { profile: Profile; onSaved: (p: Profile) => void }) {
  const [form, setForm] = useState(profile);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const dirty = form.first_name !== profile.first_name || form.last_name !== profile.last_name || form.email !== profile.email;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setNotice(null);
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setNotice({ ok: false, text: "Please enter a valid email address." });
    setSaving(true);
    try {
      const res = await authFetch(`${API}/api/accounts/update-profile/`, {
        method: "PUT",
        body: JSON.stringify({ first_name: form.first_name, last_name: form.last_name, email: form.email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setNotice({ ok: false, text: firstError(data?.email) || data?.detail || data?.message || "Could not update your profile." });
        return;
      }
      onSaved(form);
      setNotice({ ok: true, text: "Your details have been saved." });
      // Keep the cached user (used by the header) in sync.
      try {
        const stored = JSON.parse(localStorage.getItem("user") || "{}");
        localStorage.setItem("user", JSON.stringify({ ...stored, first_name: form.first_name, last_name: form.last_name, email: form.email }));
        window.dispatchEvent(new Event("authChanged"));
      } catch {
        /* ignore */
      }
    } catch {
      setNotice({ ok: false, text: "Network error. Please try again." });
    } finally {
      setSaving(false);
    }
  };

  const initials = `${form.first_name?.[0] ?? ""}${form.last_name?.[0] ?? ""}`.toUpperCase() || form.username?.[0]?.toUpperCase() || "Z";

  return (
    <Card className="p-5 sm:p-6">
      <div className="mb-6 flex items-center gap-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#c4237f] to-[#6d28d9] text-xl font-extrabold text-white">
          {initials}
        </span>
        <div>
          <h3 className="text-lg font-bold text-[#0f1b3d] dark:text-white">
            {[form.first_name, form.last_name].filter(Boolean).join(" ") || form.username}
          </h3>
          <p className="text-sm text-slate-500">{form.email}</p>
        </div>
      </div>
      <form onSubmit={submit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First name">
            <input className={inputCls} value={form.first_name} autoComplete="given-name" onChange={(e) => setForm({ ...form, first_name: e.target.value })} />
          </Field>
          <Field label="Last name">
            <input className={inputCls} value={form.last_name} autoComplete="family-name" onChange={(e) => setForm({ ...form, last_name: e.target.value })} />
          </Field>
          <Field label="Email address">
            <input className={inputCls} type="email" value={form.email} autoComplete="email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </Field>
          <Field label="Username">
            <input className={inputCls} value={form.username} disabled />
          </Field>
        </div>
        {notice && <Notice {...notice} />}
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="submit" disabled={saving || !dirty} className={primaryBtn}>
            {saving ? "Saving…" : "Save changes"}
          </button>
          {dirty && (
            <button type="button" onClick={() => setForm(profile)} className={ghostBtn}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </Card>
  );
}

function strength(pw: string) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const levels = [
    { label: "Too weak", color: "#e11d48" },
    { label: "Weak", color: "#e11d48" },
    { label: "Fair", color: "#d97706" },
    { label: "Good", color: "#16a34a" },
    { label: "Strong", color: "#16a34a" },
    { label: "Very strong", color: "#15803d" },
  ];
  return { score, ...levels[score] };
}

function PasswordForm() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const s = strength(next);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setNotice(null);
    if (!current || !next) return setNotice({ ok: false, text: "Please fill in all fields." });
    if (next.length < 8) return setNotice({ ok: false, text: "Your new password must be at least 8 characters." });
    if (next !== confirm) return setNotice({ ok: false, text: "The new passwords don't match." });
    setSaving(true);
    try {
      const res = await authFetch(`${API}/api/accounts/change-password/`, {
        method: "POST",
        body: JSON.stringify({ current_password: current, new_password: next, new_password2: confirm }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setNotice({
          ok: false,
          text:
            firstError(data?.current_password) ||
            firstError(data?.new_password) ||
            firstError(data?.new_password2) ||
            data?.error ||
            data?.message ||
            "Could not change your password.",
        });
        return;
      }
      // The backend rotates the token on password change; keep the new one.
      if (data?.token) localStorage.setItem("token", data.token);
      setCurrent("");
      setNext("");
      setConfirm("");
      setNotice({ ok: true, text: "Password changed successfully." });
    } catch {
      setNotice({ ok: false, text: "Network error. Please try again." });
    } finally {
      setSaving(false);
    }
  };

  const type = show ? "text" : "password";

  return (
    <Card className="p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c4237f]/10 text-[#c4237f]">
            <KeyRound className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-base font-bold text-[#0f1b3d] dark:text-white">Change password</h3>
            <p className="text-xs text-slate-500">Use at least 8 characters with a mix of letters, numbers and symbols.</p>
          </div>
        </div>
        <button type="button" onClick={() => setShow((v) => !v)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#c4237f] dark:text-slate-300">
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          {show ? "Hide" : "Show"}
        </button>
      </div>
      <form onSubmit={submit} className="space-y-4">
        <Field label="Current password">
          <input className={inputCls} type={type} value={current} autoComplete="current-password" onChange={(e) => setCurrent(e.target.value)} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="New password">
            <input className={inputCls} type={type} value={next} autoComplete="new-password" onChange={(e) => setNext(e.target.value)} />
          </Field>
          <Field label="Confirm new password">
            <input className={inputCls} type={type} value={confirm} autoComplete="new-password" onChange={(e) => setConfirm(e.target.value)} />
          </Field>
        </div>
        {next && (
          <div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <span key={i} className="h-1.5 flex-1 rounded-full bg-slate-100 dark:bg-white/10" style={i <= s.score ? { background: s.color } : undefined} />
              ))}
            </div>
            <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">Strength: {s.label}</p>
          </div>
        )}
        {notice && <Notice {...notice} />}
        <button type="submit" disabled={saving} className={primaryBtn}>
          {saving ? "Updating…" : "Update password"}
        </button>
      </form>
    </Card>
  );
}

export default function ProfilePanel({
  profile,
  onProfileSaved,
  onLogout,
}: {
  profile: Profile | null;
  onProfileSaved: (p: Profile) => void;
  onLogout: () => void;
}) {
  return (
    <>
      <PanelHeader title="Profile & security" subtitle="Keep your details up to date and your account secure." />
      <div className="space-y-5">
        {profile ? (
          <ProfileForm profile={profile} onSaved={onProfileSaved} />
        ) : (
          <Card className="flex items-center gap-3 p-6 text-sm text-slate-500">
            <UserRound className="h-5 w-5" /> We couldn&apos;t load your details. Please refresh the page.
          </Card>
        )}
        <PasswordForm />
        <Card className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
          <div>
            <h3 className="text-base font-bold text-[#0f1b3d] dark:text-white">Sign out</h3>
            <p className="text-sm text-slate-500">Sign out of your account on this device.</p>
          </div>
          <button onClick={onLogout} className={`${ghostBtn} hover:border-rose-400 hover:text-rose-600`}>
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </Card>
      </div>
    </>
  );
}
