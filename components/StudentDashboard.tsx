"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { BadgeCheck, CalendarCheck, FileText, Heart, LogIn, MessageCircle, PiggyBank, Send, Ticket, Wallet } from "lucide-react";
import { HostelArt } from "./HostelArt";
import { QR } from "./QR";
import { Btn, Container, CountUp, Pill, TypeOnView, cx } from "./ui";
import { HostelCard } from "./HostelCard";
import { HOSTELS, PAY_METHODS, getHostel, pkr } from "@/lib/data";
import { useApp, type Booking } from "@/lib/store";

const TRACK = [
  { t: "Booked & paid", d: "Payment received and held by Hostilify" },
  { t: "Seat confirmed with owner", d: "We spoke to the owner for you" },
  { t: "Agreement signed", d: "Digital agreement sent to you" },
  { t: "Moved in", d: "You confirmed check-in" },
  { t: "Payment released", d: "Owner paid, deposit protected" },
];

function Tracker({ step }: { step: number }) {
  return (
    <ol className="relative space-y-5">
      <span className="absolute top-2 bottom-2 left-[15px] w-0.5 bg-line" />
      <motion.span className="absolute top-2 left-[15px] w-0.5 bg-brand" initial={false} animate={{ height: `${Math.min(step, 4) * 25}%` }} transition={{ duration: 0.6 }} style={{ maxHeight: "calc(100% - 1rem)" }} />
      {TRACK.map((s, i) => {
        const done = i < step;
        const cur = i === step;
        return (
          <li key={s.t} className="relative flex gap-4">
            <span className={cx("relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-extrabold transition", done ? "bg-brand text-on-brand" : cur ? "bg-brand text-on-brand ring-4 ring-brand/20" : "bg-surface-2 text-muted")}>
              {done ? "✓" : i + 1}
              {cur && <span className="absolute inset-0 rounded-full animate-pulse-ring" />}
            </span>
            <div className={cx(!done && !cur && "opacity-50")}>
              <p className="font-bold">{s.t}</p>
              <p className="text-sm text-muted">{s.d}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

const REPLIES: Record<string, string> = {
  "When can I move in?": "Your move-in date is confirmed with the owner. Arrive any time after 10 am with your pass and CNIC. The hostel manager will hand you the keys.",
  "Change my room": "No problem. Seats can be swapped before move-in at no cost if another seat is free. I have asked the owner and will message you in a few minutes.",
  "Report a problem": "I'm sorry about that. Tell us what's wrong and attach a photo. Under the Real-Photo Guarantee we can move you or refund you within 48 hours of check-in.",
  "Refund policy": "Your security deposit is fully refundable at move-out. If the room doesn't match the verified listing, report within 48 hours for a move or refund.",
};

function SupportChat() {
  const [msgs, setMsgs] = useState<{ from: "bot" | "me"; text: string }[]>([{ from: "bot", text: "Hi! I'm your Hostilify support. Your owner chats go through us. How can I help?" }]);
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.parentElement?.scrollTo({ top: end.current.offsetTop, behavior: "smooth" });
  }, [msgs, busy]);

  const ask = (q: string) => {
    if (busy) return;
    setBusy(true);
    setMsgs((m) => [...m, { from: "me", text: q }]);
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text: REPLIES[q] }]);
      setBusy(false);
    }, 900);
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
      <div className="flex items-center gap-3 border-b border-line px-5 py-4">
        <span className="relative grid h-10 w-10 place-items-center rounded-full bg-brand text-on-brand"><MessageCircle size={19} /><span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-surface bg-green-400" /></span>
        <div><p className="font-extrabold">Hostilify Support</p><p className="text-xs text-muted">Replies instantly · you never talk to the owner</p></div>
      </div>
      <div className="max-h-72 min-h-64 flex-1 space-y-3 overflow-y-auto p-4">
        {msgs.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={cx("max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed", m.from === "me" ? "ml-auto rounded-br-sm bg-brand text-on-brand" : "rounded-bl-sm bg-surface-2")}>
            {m.from === "bot" && i > 0 ? <TypeOnView text={m.text} speed={14} /> : m.text}
          </motion.div>
        ))}
        {busy && <div className="flex w-16 gap-1 rounded-2xl rounded-bl-sm bg-surface-2 px-4 py-3">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${i * 0.15}s` }} />)}</div>}
        <div ref={end} />
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line p-3">
        {Object.keys(REPLIES).map((q) => <button key={q} onClick={() => ask(q)} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-bold transition hover:border-brand hover:text-brand"><Send size={11} /> {q}</button>)}
      </div>
    </div>
  );
}

function BookingCard({ b }: { b: Booking }) {
  const { advanceBooking } = useApp();
  const h = getHostel(b.slug);
  const pm = PAY_METHODS.find((m) => m.id === b.payMethod);
  const savings = (b.listedRent - b.rent) * b.months + (Math.round(b.listedRent) - b.security);
  const labels = ["Simulate: owner confirms seat", "Simulate: agreement signed", "Simulate: I've checked in", "Simulate: release payment", "Journey complete"];
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
      <div className="grid md:grid-cols-[260px_1fr]">
        <div className="relative min-h-48">
          {h && <HostelArt slug={h.slug} palette={h.palette} className="absolute inset-0 h-full w-full" />}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4 text-white"><Pill className="mb-2 bg-white/95 text-brand"><BadgeCheck size={12} /> {b.id}</Pill><p className="text-lg font-extrabold">{b.hostelName}</p><p className="text-xs text-white/80">{b.area}, {b.city}</p></div>
        </div>
        <div className="grid gap-6 p-6 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="mb-5 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
              {[["Room", b.room], ["Stay", `${b.months} months`], ["Move-in", b.moveIn], ["Paid with", pm?.name.split(" (")[0] ?? "—"]].map(([a, v]) => <div key={a}><p className="text-xs font-semibold text-muted">{a}</p><p className="font-bold">{v}</p></div>)}
            </div>
            <Tracker step={b.step} />
            <Btn variant={b.step >= 4 ? "soft" : "outline"} size="sm" className="mt-6" disabled={b.step >= 4} onClick={() => advanceBooking(b.id)}>{labels[Math.min(b.step, 4)]}</Btn>
            <p className="mt-2 text-xs text-muted">Demo helper: moves the tracker forward for the presentation.</p>
          </div>
          <div className="flex flex-col items-center rounded-2xl bg-surface-2 p-4">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-muted uppercase"><Ticket size={13} /> Move-in pass</p>
            <QR value={b.id + b.slug} size={138} />
            <p className="mt-3 text-center text-xs text-muted">You saved <b className="text-brand">{pkr(savings)}</b></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function StudentDashboard() {
  const { ready, role, user, bookings, saved, loginDemo } = useApp();

  if (!ready) return <div className="min-h-screen" />;
  if (role !== "student") {
    return (
      <Container className="grid min-h-[70vh] place-items-center pt-32">
        <div className="max-w-md rounded-3xl border border-line bg-surface p-8 text-center shadow-card">
          <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand"><LogIn /></span>
          <h1 className="text-2xl font-extrabold">Log in to see your bookings</h1>
          <p className="mt-2 text-muted">For the demo you can jump straight into a sample student account.</p>
          <div className="mt-6 flex flex-col gap-3"><Btn size="lg" onClick={() => loginDemo("student")}>Continue as demo student</Btn><Btn variant="outline" href="/auth?mode=login">Log in / sign up</Btn></div>
        </div>
      </Container>
    );
  }

  const totalSaved = bookings.reduce((a, b) => a + (b.listedRent - b.rent) * b.months + (b.listedRent - b.security), 0);
  const savedHostels = HOSTELS.filter((h) => saved.includes(h.slug));
  const kpis = [
    { i: CalendarCheck, l: "Active bookings", v: bookings.length, p: "" },
    { i: PiggyBank, l: "Total saved", v: totalSaved, p: "Rs " },
    { i: Heart, l: "Saved hostels", v: savedHostels.length, p: "" },
    { i: Wallet, l: "Platform fees paid", v: 0, p: "Rs " },
  ];

  return (
    <div className="pt-28 pb-10 sm:pt-32">
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Pill className="mb-3">Student dashboard</Pill>
            <h1 className="text-3xl font-extrabold sm:text-4xl">Hello, {user?.name.split(" ")[0]} 👋</h1>
            <p className="mt-1 text-muted">{user?.university} · {user?.city}</p>
          </div>
          <Btn href="/hostels">Find another hostel</Btn>
        </div>

        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map((k, i) => (
            <motion.div key={k.l} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="rounded-3xl border border-line bg-surface p-5 shadow-card">
              <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand"><k.i size={19} /></span>
              <p className="font-display text-2xl font-extrabold sm:text-3xl"><CountUp to={k.v} prefix={k.p} duration={1.2} /></p>
              <p className="text-sm font-semibold text-muted">{k.l}</p>
            </motion.div>
          ))}
        </div>

        <h2 className="mb-4 text-xl font-extrabold">My bookings</h2>
        <div className="space-y-6">
          <AnimatePresence>
            {bookings.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-line bg-surface p-10 text-center"><p className="text-lg font-extrabold">No bookings yet</p><Btn className="mt-4" href="/hostels">Browse hostels</Btn></div>
            ) : bookings.map((b) => <motion.div key={b.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><BookingCard b={b} /></motion.div>)}
          </AnimatePresence>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <SupportChat />
          <div className="rounded-3xl border border-line bg-surface p-6 shadow-card">
            <h3 className="flex items-center gap-2 text-lg font-extrabold"><FileText className="text-brand" /> Your documents</h3>
            <ul className="mt-4 divide-y divide-line">
              {["Digital agreement", "Payment receipt", "Move-in pass", "Hostel verification report"].map((d) => (
                <li key={d} className="flex items-center justify-between py-3.5 text-sm font-semibold"><span>{d}</span><span className="rounded-lg bg-brand-50 px-3 py-1 text-xs font-bold text-brand">Ready</span></li>
              ))}
            </ul>
            <p className="mt-4 rounded-2xl bg-accent-50 p-4 text-sm font-semibold text-accent-ink">Referral: invite a friend and you both get Rs 1,000 off your next month.</p>
          </div>
        </div>

        {savedHostels.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 text-xl font-extrabold">Saved hostels</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{savedHostels.map((h, i) => <HostelCard key={h.slug} hostel={h} index={i} />)}</div>
          </section>
        )}
        <p className="mt-10 text-center text-xs text-muted">Prototype data is stored only in this browser. <Link href="/" className="font-bold text-brand">Reset from the demo guide.</Link></p>
      </Container>
    </div>
  );
}
