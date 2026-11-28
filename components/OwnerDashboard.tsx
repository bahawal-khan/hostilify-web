"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BadgeCheck, Banknote, BedDouble, Building2, CalendarClock, LogIn, Percent, Star, TrendingUp } from "lucide-react";
import { Btn, Container, CountUp, Pill, cx } from "./ui";
import { HostelArt } from "./HostelArt";
import { getHostel, pkr } from "@/lib/data";
import { useApp } from "@/lib/store";

const WEEKLY = [
  { w: "W1", bookings: 3, payout: 46000 },
  { w: "W2", bookings: 5, payout: 78000 },
  { w: "W3", bookings: 4, payout: 61000 },
  { w: "W4", bookings: 7, payout: 108000 },
  { w: "W5", bookings: 6, payout: 94000 },
  { w: "W6", bookings: 9, payout: 141000 },
  { w: "W7", bookings: 8, payout: 126000 },
  { w: "W8", bookings: 11, payout: 172000 },
];

const ROWS = [
  { name: "Ayesha K.", room: "Double", move: "01 Dec", amt: 30800, st: "Seat confirmed", tone: "brand" },
  { name: "Hamza R.", room: "Single", move: "28 Nov", amt: 42400, st: "Checked in", tone: "brand" },
  { name: "Saad M.", room: "Triple", move: "05 Dec", amt: 25000, st: "Awaiting check-in", tone: "accent" },
  { name: "Bilal A.", room: "Double", move: "03 Dec", amt: 30800, st: "Awaiting check-in", tone: "accent" },
  { name: "Usman T.", room: "Triple", move: "10 Dec", amt: 25000, st: "Payment held", tone: "neutral" },
] as const;

export function OwnerDashboard() {
  const { ready, role, user, loginDemo } = useApp();
  const h = getHostel("green-nest-boys-raiwind-road")!;
  const [pct, setPct] = useState(h.discount);
  const [featured, setFeatured] = useState(true);

  if (!ready) return <div className="min-h-screen" />;
  if (role !== "owner") {
    return (
      <Container className="grid min-h-[70vh] place-items-center pt-32">
        <div className="max-w-md rounded-3xl border border-line bg-surface p-8 text-center shadow-card">
          <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand"><LogIn /></span>
          <h1 className="text-2xl font-extrabold">Owner dashboard</h1>
          <p className="mt-2 text-muted">Open the sample owner account to see how hostel owners track bookings and payouts.</p>
          <div className="mt-6 flex flex-col gap-3"><Btn size="lg" onClick={() => loginDemo("owner")}>Continue as demo owner</Btn><Btn variant="outline" href="/owners">Why list with Hostilify</Btn></div>
        </div>
      </Container>
    );
  }

  const seats = h.rooms.map((r, i) => ({ type: r.type, total: [6, 18, 24][i] ?? 12, free: r.seatsLeft }));
  const occupied = seats.reduce((a, s) => a + (s.total - s.free), 0);
  const total = seats.reduce((a, s) => a + s.total, 0);
  const occ = Math.round((occupied / total) * 100);

  const kpis = [
    { i: BedDouble, l: "Occupancy", v: occ, s: "%", p: "" },
    { i: CalendarClock, l: "Bookings this month", v: 14, s: "", p: "" },
    { i: Banknote, l: "Next payout", v: 215600, s: "", p: "Rs " },
    { i: Star, l: "Resident rating", v: 4.7, s: "", p: "", d: 1 },
  ];

  return (
    <div className="pt-28 pb-10 sm:pt-32">
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Pill className="mb-3">Owner dashboard</Pill>
            <h1 className="text-3xl font-extrabold sm:text-4xl">Welcome, {user?.name.split(" ")[0]}</h1>
            <p className="mt-1 text-muted">{h.name} · {h.area}, {h.city}</p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-brand/30 bg-brand-50 px-4 py-2.5 text-sm font-bold text-brand"><BadgeCheck size={18} /> Verified · next re-check 12 May 2027</div>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map((k, i) => (
            <motion.div key={k.l} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="rounded-3xl border border-line bg-surface p-5 shadow-card">
              <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand"><k.i size={19} /></span>
              <p className="font-display text-2xl font-extrabold sm:text-3xl"><CountUp to={k.v} prefix={k.p} suffix={k.s} decimals={k.d ?? 0} duration={1.3} /></p>
              <p className="text-sm font-semibold text-muted">{k.l}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl border border-line bg-surface p-6 shadow-card">
            <div className="mb-4 flex items-center justify-between"><div><h2 className="text-lg font-extrabold">Pre-paid bookings per week</h2><p className="text-sm text-muted">Sample data · last 8 weeks</p></div><Pill><TrendingUp size={13} /> +38%</Pill></div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={WEEKLY} margin={{ left: -20, right: 8, top: 8 }}>
                  <defs><linearGradient id="og" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#19b98a" stopOpacity={0.5} /><stop offset="100%" stopColor="#19b98a" stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#8884" vertical={false} />
                  <XAxis dataKey="w" tickLine={false} axisLine={false} tick={{ fill: "#8a9a94", fontSize: 12 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: "#8a9a94", fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #8884", fontSize: 13 }} formatter={(v) => [`${v} bookings`, ""]} />
                  <Area type="monotone" dataKey="bookings" stroke="#19b98a" strokeWidth={3} fill="url(#og)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-surface p-6 shadow-card">
            <h2 className="text-lg font-extrabold">Seat occupancy</h2>
            <div className="mt-4 space-y-4">
              {seats.map((s) => {
                const p = Math.round(((s.total - s.free) / s.total) * 100);
                return (
                  <div key={s.type}>
                    <div className="mb-1.5 flex justify-between text-sm font-bold"><span>{s.type}</span><span className="text-muted">{s.total - s.free}/{s.total} · {p}%</span></div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-surface-2"><motion.div className="h-full rounded-full bg-gradient-to-r from-[#0b7a5c] to-[#19b98a]" initial={{ width: 0 }} animate={{ width: `${p}%` }} transition={{ duration: 1, delay: 0.3 }} /></div>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl"><HostelArt slug={h.slug} palette={h.palette} scene={0} className="h-32 w-full" /></div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
            <div className="flex items-center justify-between px-6 pt-6 pb-4"><h2 className="text-lg font-extrabold">Recent bookings</h2><span className="text-xs font-semibold text-muted">Students are handled by Hostilify</span></div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-surface-2 text-xs tracking-wider text-muted uppercase"><tr>{["Student", "Room", "Move-in", "Amount held", "Status"].map((x) => <th key={x} className="px-6 py-3 font-bold">{x}</th>)}</tr></thead>
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r.name} className="border-t border-line">
                      <td className="px-6 py-3.5 font-bold">{r.name}</td><td className="px-6 py-3.5">{r.room}</td><td className="px-6 py-3.5">{r.move}</td><td className="px-6 py-3.5 font-bold">{pkr(r.amt)}</td>
                      <td className="px-6 py-3.5"><Pill tone={r.tone}>{r.st}</Pill></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-line px-6 py-3 text-xs text-muted">Payouts are released after each student confirms check-in.</p>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-line bg-surface p-6 shadow-card">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><Percent size={18} className="text-brand" /> Your Hostilify rate</h2>
              <p className="mt-1 text-sm text-muted">The student discount you offer in return for pre-paid tenants and no broker fee.</p>
              <div className="mt-4 flex items-center justify-between text-sm font-bold"><span>Discount</span><span className="text-brand">{pct}%</span></div>
              <input type="range" min={5} max={15} value={pct} onChange={(e) => setPct(+e.target.value)} className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-100 accent-[var(--brand)]" aria-label="Discount percentage" />
              <div className="mt-4 rounded-2xl bg-surface-2 p-4 text-sm">
                <div className="flex justify-between"><span className="text-muted">Double seat, listed</span><span>{pkr(17500)}</span></div>
                <div className="flex justify-between font-bold"><span>Student pays</span><span className="text-brand">{pkr(Math.round((17500 * (1 - pct / 100)) / 50) * 50)}</span></div>
                <div className="flex justify-between text-muted"><span>Broker fee you avoid</span><span>~ {pkr(17500)}</span></div>
              </div>
            </div>

            <div className="rounded-3xl border border-line bg-surface p-6 shadow-card">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><Building2 size={18} className="text-brand" /> Your plan</h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex justify-between"><span>Verified listing</span><b>Rs 3,500 / month</b></li>
                <li className="flex justify-between"><span>Booking commission</span><b>5% of first month</b></li>
                <li className="flex items-center justify-between"><span>Featured placement</span>
                  <button onClick={() => setFeatured((f) => !f)} className={cx("relative h-6 w-11 rounded-full transition", featured ? "bg-brand" : "bg-line")} aria-pressed={featured} aria-label="Toggle featured listing"><span className={cx("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all", featured ? "left-[22px]" : "left-0.5")} /></button>
                </li>
              </ul>
              <p className="mt-3 text-xs text-muted">{featured ? "Featured: +Rs 2,000 / month, shown at the top of search results." : "Turn on Featured to appear first in search."}</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
