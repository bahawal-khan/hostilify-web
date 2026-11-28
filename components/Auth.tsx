"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";
import { Building2, CheckCircle2, GraduationCap, ShieldCheck, Sparkles, Wand2 } from "lucide-react";
import { Btn, LogoMark, Typewriter, cx } from "./ui";
import { Field, Input, Select } from "./forms";
import { CITIES, UNIVERSITIES, type City } from "@/lib/data";
import { useApp, type Role } from "@/lib/store";
import { validateAccount } from "@/lib/validate";

export { validateAccount };

export interface AccountValues {
  name: string;
  email: string;
  phone: string;
  password: string;
  university: string;
  city: City;
}

export const emptyAccount: AccountValues = { name: "", email: "", phone: "", password: "", university: "", city: "Lahore" };
export const demoAccount: AccountValues = { name: "Ayesha Khan", email: "ayesha.khan@student.pk", phone: "0300 1234567", password: "demo1234", university: "University of Lahore", city: "Lahore" };

/** Reusable registration fields (used on /auth and inside the booking flow). */
export function AccountFields({ v, set, errors }: { v: AccountValues; set: (v: AccountValues) => void; errors: Partial<Record<keyof AccountValues, string>> }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Field label="Full name" error={errors.name}>
          <Input value={v.name} onChange={(e) => set({ ...v, name: e.target.value })} placeholder="e.g. Ayesha Khan" autoComplete="name" />
        </Field>
      </div>
      <Field label="Email" error={errors.email}>
        <Input type="email" value={v.email} onChange={(e) => set({ ...v, email: e.target.value })} placeholder="you@student.pk" autoComplete="email" />
      </Field>
      <Field label="Mobile number" error={errors.phone} hint="We send your booking updates here">
        <Input inputMode="tel" value={v.phone} onChange={(e) => set({ ...v, phone: e.target.value })} placeholder="03XX XXXXXXX" autoComplete="tel" />
      </Field>
      <Field label="City you are moving to">
        <Select value={v.city} onChange={(e) => set({ ...v, city: e.target.value as City, university: "" })}>
          {CITIES.map((c) => <option key={c}>{c}</option>)}
        </Select>
      </Field>
      <Field label="University" error={errors.university}>
        <Select value={v.university} onChange={(e) => set({ ...v, university: e.target.value })}>
          <option value="">Select university</option>
          {UNIVERSITIES[v.city].map((u) => <option key={u}>{u}</option>)}
        </Select>
      </Field>
      <div className="sm:col-span-2">
        <Field label="Password" error={errors.password}>
          <Input type="password" value={v.password} onChange={(e) => set({ ...v, password: e.target.value })} placeholder="At least 6 characters" autoComplete="new-password" />
        </Field>
      </div>
    </div>
  );
}

export function AuthForm() {
  const sp = useSearchParams();
  const router = useRouter();
  const { login, loginDemo } = useApp();
  const [mode, setMode] = useState<"login" | "register">(sp.get("mode") === "login" ? "login" : "register");
  const [role, setRole] = useState<"student" | "owner">("student");
  const [v, setV] = useState<AccountValues>(emptyAccount);
  const [errors, setErrors] = useState<Partial<Record<keyof AccountValues, string>>>({});
  const [le, setLe] = useState({ email: "", password: "" });

  const dest = (r: Role) => (r === "owner" ? "/owner" : r === "admin" ? "/admin" : "/dashboard");

  const submitRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const er = validateAccount(role === "owner" ? { ...v, university: v.university || "—" } : v);
    setErrors(er);
    if (Object.keys(er).length) return;
    login({ name: v.name, email: v.email, phone: v.phone, university: v.university || "—", city: v.city }, role);
    router.push(dest(role));
  };

  const submitLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginDemo("student");
    router.push("/dashboard");
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[0.9fr_1.1fr]">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#0b7a5c] via-[#096a50] to-[#043d2f] p-12 pt-32 text-white lg:flex lg:flex-col">
        <div className="animate-drift absolute -top-20 -right-20 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <LogoMark size={56} />
        <h2 className="relative mt-8 text-4xl leading-tight font-extrabold xl:text-5xl">
          Welcome to the <span className="text-accent">honest</span> way to find a hostel.
        </h2>
        <p className="relative mt-5 min-h-14 text-lg text-white/80">
          <Typewriter phrases={["Verified photos. Real prices.", "No brokers. No haggling.", "Pay securely. Move in confidently."]} speed={45} pause={1500} />
        </p>
        <ul className="relative mt-auto space-y-4">
          {[[ShieldCheck, "Payment held until you check in"], [Sparkles, "5–15% student discount on rent and deposit"], [CheckCircle2, "One short form. We handle the owner."]].map(([I, t]) => {
            const Icon = I as typeof Sparkles;
            return <li key={t as string} className="flex items-center gap-3 font-semibold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15"><Icon size={19} /></span>{t as string}</li>;
          })}
        </ul>
      </div>

      <div className="flex items-center justify-center px-4 pt-28 pb-16 sm:px-10 lg:pt-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-xl">
          <div className="mb-6 grid grid-cols-2 rounded-2xl border border-line bg-surface p-1.5">
            {(["register", "login"] as const).map((m) => (
              <button key={m} onClick={() => setMode(m)} className={cx("h-11 rounded-xl text-sm font-bold transition", mode === m ? "bg-brand text-on-brand shadow" : "text-muted hover:text-ink")}>
                {m === "register" ? "Create account" : "Log in"}
              </button>
            ))}
          </div>

          {mode === "register" ? (
            <form onSubmit={submitRegister} className="rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-8">
              <h1 className="text-2xl font-extrabold">Create your Hostilify account</h1>
              <p className="mt-1 text-sm text-muted">It takes under a minute.</p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {([["student", "I'm a student", GraduationCap], ["owner", "I own a hostel", Building2]] as const).map(([r, l, I]) => (
                  <button type="button" key={r} onClick={() => setRole(r)} className={cx("flex items-center gap-3 rounded-2xl border-2 p-4 text-left font-bold transition", role === r ? "border-brand bg-brand-50 text-brand" : "border-line hover:border-brand/50")}>
                    <I size={22} /> {l}
                  </button>
                ))}
              </div>

              <div className="mt-6"><AccountFields v={v} set={setV} errors={errors} /></div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Btn size="lg" className="flex-1">Create account</Btn>
                <Btn type="button" size="lg" variant="soft" onClick={() => { setV(demoAccount); setErrors({}); }}><Wand2 size={17} /> Autofill demo</Btn>
              </div>
              <p className="mt-4 text-center text-xs text-muted">Prototype: no data leaves your browser.</p>
            </form>
          ) : (
            <form onSubmit={submitLogin} className="rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-8">
              <h1 className="text-2xl font-extrabold">Welcome back</h1>
              <p className="mt-1 text-sm text-muted">Log in to see your bookings.</p>
              <div className="mt-6 space-y-4">
                <Field label="Email"><Input type="email" value={le.email} onChange={(e) => setLe({ ...le, email: e.target.value })} placeholder="you@student.pk" /></Field>
                <Field label="Password"><Input type="password" value={le.password} onChange={(e) => setLe({ ...le, password: e.target.value })} placeholder="••••••••" /></Field>
              </div>
              <Btn size="lg" className="mt-6 w-full">Log in</Btn>
              <div className="my-6 flex items-center gap-3 text-xs font-bold tracking-wider text-muted uppercase"><span className="h-px flex-1 bg-line" /> Or jump in with a demo account <span className="h-px flex-1 bg-line" /></div>
              <div className="grid gap-2 sm:grid-cols-3">
                {(["student", "owner", "admin"] as const).map((r) => (
                  <Btn type="button" key={r} variant="outline" onClick={() => { loginDemo(r); router.push(dest(r)); }} className="capitalize">{r}</Btn>
                ))}
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
