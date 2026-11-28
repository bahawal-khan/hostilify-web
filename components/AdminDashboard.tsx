"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, BadgeCheck, Banknote, Building2, Check, ClipboardCheck, LogIn, Users, Wrench } from "lucide-react";
import { Btn, Container, CountUp, Pill } from "./ui";
import { pkr } from "@/lib/data";
import { useApp } from "@/lib/store";

const QUEUE = [
  { id: "V-118", name: "Al-Hira Boys Hostel", city: "Lahore", area: "Johar Town", owner: "Mr. Hanif", visit: "Today 4 pm", photos: 14 },
  { id: "V-119", name: "Noor Residency Girls", city: "Islamabad", area: "G-10", owner: "Mrs. Saima", visit: "Tomorrow 11 am", photos: 12 },
  { id: "V-120", name: "Bayview Student Inn", city: "Karachi", area: "Clifton", owner: "Mr. Danish", visit: "Sat 2 pm", photos: 16 },
  { id: "V-121", name: "Campus Hub Boys", city: "Lahore", area: "Raiwind Road", owner: "Mr. Rauf", visit: "Sun 10 am", photos: 9 },
];

const DISPUTES = [
  { id: "D-31", who: "Student · Lahore", issue: "Room had no AC as listed", st: "Refund offered", tone: "accent" },
  { id: "D-32", who: "Student · Karachi", issue: "Deposit refund delay", st: "Resolved", tone: "brand" },
] as const;

const FUNNEL = [
  { s: "Search", v: 5200 },
  { s: "Viewed hostel", v: 2100 },
  { s: "Started booking", v: 640 },
  { s: "Paid", v: 312 },
];

export function AdminDashboard() {
  const { ready, role, loginDemo } = useApp();
  const [queue, setQueue] = useState(QUEUE);
  const [approved, setApproved] = useState(0);

  if (!ready) return <div className="min-h-screen" />;
  if (role !== "admin") {
    return (
      <Container className="grid min-h-[70vh] place-items-center pt-32">
        <div className="max-w-md rounded-3xl border border-line bg-surface p-8 text-center shadow-card">
          <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand"><LogIn /></span>
          <h1 className="text-2xl font-extrabold">Admin console</h1>
          <p className="mt-2 text-muted">The internal view our team uses to verify hostels, track revenue and resolve disputes.</p>
          <Btn size="lg" className="mt-6 w-full" onClick={() => loginDemo("admin")}>Continue as demo admin</Btn>
        </div>
      </Container>
    );
  }

  const streams = [
    { n: "Verified listings", v: 47 * 3500, c: "#0b7a5c" },
    { n: "Booking commission", v: 296400, c: "#19b98a" },
    { n: "Featured listings", v: 12 * 2000, c: "#f5a524" },
    { n: "Partner ads", v: 36000, c: "#64748b" },
  ];
  const revenue = streams.reduce((a, s) => a + s.v, 0);

  const kpis = [
    { i: Banknote, l: "Platform revenue / month", v: revenue, p: "Rs " },
    { i: Users, l: "Bookings this month", v: 312, p: "" },
    { i: Building2, l: "Verified hostels", v: 47 + approved, p: "" },
    { i: ClipboardCheck, l: "Awaiting verification", v: queue.length, p: "" },
  ];

  return (
    <div className="pt-28 pb-10 sm:pt-32">
      <Container>
        <div className="mb-8">
          <Pill className="mb-3">Admin console · sample data</Pill>
          <h1 className="text-3xl font-extrabold sm:text-4xl">Operations overview</h1>
          <p className="mt-1 text-muted">Lahore · Islamabad · Karachi</p>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map((k, i) => (
            <motion.div key={k.l} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="rounded-3xl border border-line bg-surface p-5 shadow-card">
              <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand"><k.i size={19} /></span>
              <p className="font-display text-2xl font-extrabold sm:text-3xl"><CountUp to={k.v} prefix={k.p} duration={1.3} /></p>
              <p className="text-sm font-semibold text-muted">{k.l}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-line bg-surface p-6 shadow-card">
            <h2 className="text-lg font-extrabold">Revenue by stream</h2>
            <p className="mb-5 text-sm text-muted">Students are free. Owners and partners pay.</p>
            <div className="space-y-4">
              {streams.map((s) => (
                <div key={s.n}>
                  <div className="mb-1.5 flex justify-between text-sm font-bold"><span>{s.n}</span><span>{pkr(s.v)} <span className="font-semibold text-muted">· {Math.round((s.v / revenue) * 100)}%</span></span></div>
                  <div className="h-3 overflow-hidden rounded-full bg-surface-2"><motion.div className="h-full rounded-full" style={{ background: s.c }} initial={{ width: 0 }} whileInView={{ width: `${(s.v / revenue) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1 }} /></div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-surface p-6 shadow-card">
            <h2 className="text-lg font-extrabold">Student funnel</h2>
            <p className="mb-2 text-sm text-muted">From search to paid booking · 6% conversion</p>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={FUNNEL} layout="vertical" margin={{ left: 20, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#8884" horizontal={false} />
                  <XAxis type="number" tickLine={false} axisLine={false} tick={{ fill: "#8a9a94", fontSize: 12 }} />
                  <YAxis type="category" dataKey="s" width={110} tickLine={false} axisLine={false} tick={{ fill: "#8a9a94", fontSize: 12 }} />
                  <Tooltip cursor={{ fill: "#8882" }} contentStyle={{ borderRadius: 12, border: "1px solid #8884", fontSize: 13 }} />
                  <Bar dataKey="v" radius={[0, 8, 8, 0]}>{FUNNEL.map((_, i) => <Cell key={i} fill={["#0b7a5c", "#14a07a", "#19b98a", "#f5a524"][i]} />)}</Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-3xl border border-line bg-surface p-6 shadow-card">
            <div className="mb-4 flex items-center justify-between"><h2 className="flex items-center gap-2 text-lg font-extrabold"><BadgeCheck className="text-brand" size={20} /> Field verification queue</h2><Pill tone="accent">{queue.length} pending</Pill></div>
            <ul className="space-y-3">
              <AnimatePresence initial={false}>
                {queue.map((q) => (
                  <motion.li key={q.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: 60, height: 0, marginTop: 0 }} className="flex flex-wrap items-center gap-3 rounded-2xl border border-line p-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-extrabold">{q.name} <span className="text-xs font-semibold text-muted">· {q.id}</span></p>
                      <p className="text-sm text-muted">{q.area}, {q.city} · Owner {q.owner} · {q.photos} photos uploaded · Visit {q.visit}</p>
                    </div>
                    <div className="flex gap-2">
                      <Btn size="sm" variant="outline"><Wrench size={14} /> Fix</Btn>
                      <Btn size="sm" onClick={() => { setQueue((x) => x.filter((y) => y.id !== q.id)); setApproved((a) => a + 1); }}><Check size={14} /> Approve</Btn>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
              {queue.length === 0 && <li className="rounded-2xl bg-brand-50 p-6 text-center font-bold text-brand">All caught up. {approved} hostels verified today.</li>}
            </ul>
          </div>

          <div className="rounded-3xl border border-line bg-surface p-6 shadow-card">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold"><AlertTriangle size={19} className="text-accent" /> Disputes</h2>
            <ul className="space-y-3">
              {DISPUTES.map((d) => (
                <li key={d.id} className="rounded-2xl border border-line p-4">
                  <div className="flex items-center justify-between"><span className="text-xs font-bold text-muted">{d.id} · {d.who}</span><Pill tone={d.tone}>{d.st}</Pill></div>
                  <p className="mt-1.5 text-sm font-semibold">{d.issue}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-2xl bg-surface-2 p-3.5 text-xs text-muted">Real-Photo Guarantee: students can report a mismatch within 48 hours of check-in for a move or refund.</p>
          </div>
        </div>
      </Container>
    </div>
  );
}
