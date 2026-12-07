"use client";
import { useState, FormEvent } from "react";

type F = { name: string; email: string; company: string };
const EMAIL = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

export default function Waitlist() {
  const [form, setForm] = useState<F>({ name: "", email: "", company: "" });
  const [errors, setErrors] = useState<Partial<F>>({});
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const er: Partial<F> = {};
    if (!form.name.trim()) er.name = "Name is required";
    if (!form.email.trim()) er.email = "Email is required";
    else if (!EMAIL.test(form.email)) er.email = "Please enter a valid email";
    setErrors(er);
    if (Object.keys(er).length) return;
    setLoading(true);
    setMsg(null);
    try {
      const r = await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.message || "Request failed");
      setMsg({ ok: true, text: "You're on the list — welcome to Aleyo! 🎉" });
      setForm({ name: "", email: "", company: "" });
    } catch (x) {
      setMsg({ ok: false, text: x instanceof Error ? x.message : "Something went wrong" });
    } finally {
      setLoading(false);
    }
  }

  const input = (bad?: string) => `w-full rounded-2xl border bg-white px-4 py-3.5 text-sm outline-none transition focus:ring-4 ${bad ? "border-red-300 focus:ring-red-100" : "border-slate-200 focus:border-amber-400 focus:ring-amber-100"}`;
  const fields: [keyof F, string, string, string, string][] = [
    ["name", "Full Name", "Jane Doe", "text", "name"],
    ["email", "Email Address", "jane@company.com", "email", "email"],
    ["company", "Company (optional)", "Acme Inc.", "text", "organization"],
  ];

  return (
    <section id="waitlist" className="sec">
      <div className="mx-auto max-w-2xl px-6">
        <div className="rounded-[2.5rem] border border-amber-100 bg-white p-8 shadow-2xl shadow-amber-200/40 sm:p-12">
          <div className="mb-9 text-center">
            <span className="eyebrow">Early Access</span>
            <h2 className="h2">Join the waitlist</h2>
            <p className="mt-3 text-slate-600">Get early access and help shape the future of AI-powered development.</p>
          </div>
          <form onSubmit={submit} noValidate className="space-y-5">
            {fields.map(([k, label, ph, type, ac]) => (
              <div key={k}>
                <label htmlFor={k} className="mb-2 block text-sm font-medium text-slate-700">{label}</label>
                <input id={k} type={type} placeholder={ph} autoComplete={ac} value={form[k]} aria-invalid={!!errors[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className={input(errors[k])} />
                {errors[k] && <p className="mt-1.5 text-xs text-red-500">{errors[k]}</p>}
              </div>
            ))}
            <button disabled={loading} className="btn-gold w-full disabled:opacity-60">{loading ? "Joining…" : "Join Waitlist"}</button>
            {msg && <p role="status" aria-live="polite" className={`text-center text-sm font-medium ${msg.ok ? "text-emerald-600" : "text-red-500"}`}>{msg.text}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}