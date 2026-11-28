"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, BadgeCheck, Banknote, Building2, Camera, CheckCircle2, ChevronDown, ClipboardCheck, GraduationCap, HandCoins, Handshake, MapPin, MessageCircle, Search, ShieldCheck, Sparkles, Users, X, Wallet, Quote,
} from "lucide-react";
import { Btn, Container, CountUp, Reveal, SectionHead, Stars, TiltCard, Typewriter, cx } from "./ui";
import { HostelArt } from "./HostelArt";
import { HostelCard } from "./HostelCard";
import { CITIES, FAQS, HOSTELS, PROBLEMS, STEPS, TESTIMONIALS, UNIVERSITIES, pkr, type City } from "@/lib/data";
import { useApp } from "@/lib/store";

/* =============== HERO =============== */
function SearchCard() {
  const router = useRouter();
  const { city, setCity } = useApp();
  const [uni, setUni] = useState("");
  const [budget, setBudget] = useState("");
  const field = "h-12 w-full appearance-none rounded-xl border border-line bg-surface px-3.5 text-sm font-semibold outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const q = new URLSearchParams({ city });
        if (uni) q.set("uni", uni);
        if (budget) q.set("budget", budget);
        router.push(`/hostels?${q.toString()}`);
      }}
      className="glass grid gap-3 rounded-3xl p-3 shadow-glow sm:grid-cols-3 sm:p-3.5 xl:grid-cols-[1fr_1fr_1fr_auto]"
    >
      <label className="relative block">
        <span className="mb-1 block px-1 text-[11px] font-bold tracking-wider text-muted uppercase">City</span>
        <select
          className={field}
          value={city}
          onChange={(e) => {
            setCity(e.target.value as City);
            setUni("");
          }}
        >
          {CITIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label className="relative block">
        <span className="mb-1 block px-1 text-[11px] font-bold tracking-wider text-muted uppercase">University</span>
        <select className={field} value={uni} onChange={(e) => setUni(e.target.value)}>
          <option value="">Any university</option>
          {UNIVERSITIES[city].map((u) => (
            <option key={u}>{u}</option>
          ))}
        </select>
      </label>
      <label className="relative block">
        <span className="mb-1 block px-1 text-[11px] font-bold tracking-wider text-muted uppercase">Budget / month</span>
        <select className={field} value={budget} onChange={(e) => setBudget(e.target.value)}>
          <option value="">Any budget</option>
          <option value="15000">Up to Rs 15,000</option>
          <option value="20000">Up to Rs 20,000</option>
          <option value="30000">Up to Rs 30,000</option>
        </select>
      </label>
      <Btn size="lg" className="mt-auto h-12 w-full sm:col-span-3 xl:col-span-1 xl:w-auto">
        <Search size={18} /> Search
      </Btn>
    </form>
  );
}

const TOASTS = [
  "Ayesha booked a double seat · Raiwind Road, Lahore",
  "Hamza saved Rs 2,100 on his first month · H-12, Islamabad",
  "Maryam paid with JazzCash · Clifton, Karachi",
  "Bilal's move-in pass is ready · Johar Town, Lahore",
];

function LiveToast({ className = "w-72" }: { className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % TOASTS.length), 3800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className={cx("glass flex items-center gap-3 rounded-2xl p-3 shadow-card", className)}>
      <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand">
        <CheckCircle2 size={18} />
        <span className="absolute inset-0 rounded-full animate-pulse-ring" />
      </span>
      <AnimatePresence mode="wait">
        <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="text-[13px] leading-snug font-semibold">
          {TOASTS[i]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function PayCard({ className = "" }: { className?: string }) {
  return (
    <div className={cx("glass flex items-center gap-2.5 rounded-2xl p-3 shadow-card", className)}>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand text-on-brand"><ShieldCheck size={20} /></span>
      <div>
        <p className="text-sm font-extrabold">Payment protected</p>
        <p className="text-xs text-muted">Released after check-in</p>
      </div>
    </div>
  );
}

function ChatCard({ className = "" }: { className?: string }) {
  return (
    <div className={cx("glass rounded-2xl rounded-bl-sm p-3.5 shadow-card", className)}>
      <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-brand uppercase"><MessageCircle size={12} /> Hostilify team</p>
      <p className="min-h-[2.6rem] text-[13px] leading-snug font-medium">
        <Typewriter phrases={["Your seat is confirmed. Move-in pass sent.", "We spoke to the owner. You don't need to.", "Agreement ready. Welcome to Lahore!"]} speed={38} deleteSpeed={14} pause={2200} />
      </p>
    </div>
  );
}

function HeroVisual() {
  const h = HOSTELS[0];
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-brand/25 via-transparent to-accent/25 blur-2xl" />
      <TiltCard max={6}>
        <div className="overflow-hidden rounded-[2rem] border border-line bg-surface shadow-glow">
          <div className="relative aspect-[4/3]">
            <HostelArt slug={h.slug} palette={h.palette} scene={0} className="h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-brand shadow">
              <BadgeCheck size={14} /> Verified 12 Nov 2026
            </span>
            <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
              <Camera size={13} /> 14 dated photos
            </span>
          </div>
          <div className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-extrabold">{h.name}</h3>
                <p className="text-sm text-muted">
                  {h.area}, {h.city} · {h.uniKm} km to {h.uni}
                </p>
              </div>
              <div className="text-right">
                <Stars value={h.rating} size={12} />
                <p className="text-xs font-bold">{h.rating} · {h.reviewCount} reviews</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-brand-50 p-3.5">
              <div>
                <p className="text-xs font-semibold text-muted">Double seat / month</p>
                <p className="text-2xl font-extrabold text-brand">Rs 15,400 <span className="text-sm font-semibold text-muted line-through">Rs 17,500</span></p>
              </div>
              <span className="rounded-xl bg-accent px-3 py-2 text-sm font-extrabold text-[#2b1a00]">Save 12%</span>
            </div>
          </div>
        </div>
      </TiltCard>

      {/* Floating banners: beside the card on large screens */}
      <div className="animate-float absolute -top-6 -right-2 hidden lg:block xl:-right-10">
        <PayCard />
      </div>
      <div className="animate-float-slow absolute -bottom-8 -left-12 hidden lg:block">
        <LiveToast />
      </div>
      <div className="animate-float absolute top-1/2 -left-6 hidden lg:block xl:-left-14" style={{ animationDelay: "1.2s" }}>
        <ChatCard className="w-56" />
      </div>

      {/* Same banners, fully visible under the card on phones and tablets */}
      <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:hidden">
        <PayCard className="w-full" />
        <ChatCard className="w-full" />
        <LiveToast className="w-full" />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 sm:pt-40">
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="animate-drift absolute -top-32 -left-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-brand/20 blur-3xl" />
      <div className="animate-drift absolute top-40 right-0 -z-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl" style={{ animationDelay: "4s" }} />
      <Container className="grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-50 py-1.5 pr-4 pl-1.5 text-sm font-bold text-brand">
            <span className="rounded-full bg-brand px-2.5 py-1 text-xs text-on-brand">NEW</span>
            Verified hostels in Lahore · Islamabad · Karachi
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="text-[2.6rem] leading-[1.04] font-extrabold sm:text-6xl xl:text-[4.4rem]">
            Your verified hostel in <br className="hidden sm:block" />
            <span className="gradient-text">
              <Typewriter phrases={["Lahore.", "Islamabad.", "Karachi.", "a new city."]} />
            </span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            Real, dated photos. One honest price. <b className="text-ink">5–15% off</b> rent and security. We deal with the owner, so you only choose, pay and move in.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }} className="mt-8">
            <SearchCard />
          </motion.div>
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-muted">
            {[
              [Camera, "Real photos, team-verified"],
              [Banknote, "Zero broker fee"],
              [ShieldCheck, "Payment held until check-in"],
            ].map(([I, t]) => {
              const Icon = I as typeof Camera;
              return (
                <li key={t as string} className="flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-50 text-brand"><Icon size={15} /></span>
                  {t as string}
                </li>
              );
            })}
          </motion.ul>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <HeroVisual />
        </motion.div>
      </Container>
    </section>
  );
}

/* =============== STATS + MARQUEE =============== */
export function StatsBand() {
  const stats = [
    { n: 3, s: "", l: "Major student cities" },
    { n: 15, s: "%", l: "Max student discount", p: "Up to " },
    { n: 0, s: "", l: "Broker fee for students", p: "Rs " },
    { n: 100, s: "%", l: "Listings verified by our team" },
  ];
  return (
    <section className="relative z-10 -mt-6">
      <Container>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line shadow-card md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="bg-surface p-6 text-center sm:p-8">
              <p className="font-display text-4xl font-extrabold text-brand sm:text-5xl">
                <CountUp to={s.n} prefix={s.p} suffix={s.s} />
              </p>
              <p className="mt-2 text-sm font-semibold text-muted">{s.l}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function UniMarquee() {
  const all = [...UNIVERSITIES.Lahore, ...UNIVERSITIES.Islamabad, ...UNIVERSITIES.Karachi];
  const row = [...all, ...all];
  return (
    <section className="overflow-hidden py-14">
      <p className="mb-6 text-center text-xs font-bold tracking-widest text-muted uppercase">Hostels near the universities students choose</p>
      <div className="relative">
        <div className="animate-marquee flex w-max gap-4">
          {row.map((u, i) => (
            <span key={i} className="flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-bold whitespace-nowrap">
              <GraduationCap size={16} className="text-brand" /> {u}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
      </div>
    </section>
  );
}

/* =============== PROBLEM / SOLUTION =============== */
export function ProblemSolution() {
  return (
    <section className="py-20">
      <Container>
        <SectionHead eyebrow="The problem" title={<>Finding a hostel shouldn't feel like a <span className="gradient-text">gamble.</span></>} sub="Every year thousands of students arrive in Lahore, Islamabad and Karachi knowing nobody. Here is what they face, and how Hostilify fixes it." />
        <div className="mx-auto grid max-w-5xl gap-4">
          {PROBLEMS.map((p, i) => (
            <Reveal key={p.old} delay={i * 0.06}>
              <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]">
                <div className="flex items-start gap-3 rounded-2xl border border-danger/25 bg-danger/5 p-5">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-danger/15 text-danger"><X size={15} /></span>
                  <div>
                    <p className="mb-1 text-[11px] font-bold tracking-wider text-danger uppercase">The old way</p>
                    <p className="font-semibold">{p.old}</p>
                  </div>
                </div>
                <div className="hidden items-center md:flex"><ArrowRight className="text-brand" /></div>
                <div className="flex items-start gap-3 rounded-2xl border border-brand/30 bg-brand-50 p-5">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-on-brand"><CheckCircle2 size={15} /></span>
                  <div>
                    <p className="mb-1 text-[11px] font-bold tracking-wider text-brand uppercase">The Hostilify way</p>
                    <p className="font-semibold">{p.fix}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* =============== HOW IT WORKS =============== */
const STEP_ICONS = [Search, Sparkles, Users, Wallet, Handshake, BadgeCheck];

export function HowItWorks({ full = false }: { full?: boolean }) {
  return (
    <section className={cx("py-20", !full && "bg-surface-2/60")}>
      <Container>
        {!full && <SectionHead eyebrow="How it works" title="From “I'm new here” to moving in, in six steps." sub="You never call an owner, negotiate a price or visit ten hostels to compare." />}
        <div className="relative mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <Reveal key={s.title} delay={i * 0.07}>
                <TiltCard max={5} className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-card transition hover:border-brand/50">
                    <span className="absolute -top-3 right-3 font-display text-8xl font-extrabold text-brand/[0.07] transition group-hover:text-brand/[0.14]">{i + 1}</span>
                    <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-brand text-on-brand shadow-[0_8px_20px_-8px_var(--brand)]"><Icon size={22} /></span>
                    <h3 className="text-xl font-extrabold">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* =============== DISCOUNT CALCULATOR =============== */
export function DiscountCalculator() {
  const [rent, setRent] = useState(20000);
  const [pct, setPct] = useState(10);
  const months = 6;
  const monthly = Math.round((rent * pct) / 100);
  const secSave = Math.round((rent * pct) / 100);
  const total = monthly * months + secSave;
  const range = "h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-100 accent-[var(--brand)]";

  return (
    <section className="py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHead center={false} eyebrow="Student discount" title={<>See what you <span className="gradient-text">save</span> before you book.</>} sub="Owners offer a Hostilify rate in return for pre-paid tenants and zero broker or ad costs. That saving goes straight to you, on both rent and security deposit." />
            <ul className="space-y-3 text-[15px] font-semibold">
              {["5–15% off monthly rent", "Same percentage off the security deposit", "No platform fee for students, ever", "Price locked in your agreement"].map((t) => (
                <li key={t} className="flex items-center gap-3"><CheckCircle2 size={20} className="text-brand" /> {t}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[2rem] border border-line bg-surface p-6 shadow-glow sm:p-8">
              <div className="space-y-6">
                <div>
                  <div className="mb-2 flex justify-between text-sm font-bold"><span>Listed monthly rent</span><span className="text-brand">{pkr(rent)}</span></div>
                  <input type="range" min={10000} max={40000} step={500} value={rent} onChange={(e) => setRent(+e.target.value)} className={range} aria-label="Listed monthly rent" />
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm font-bold"><span>Hostilify discount</span><span className="text-brand">{pct}%</span></div>
                  <input type="range" min={5} max={15} step={1} value={pct} onChange={(e) => setPct(+e.target.value)} className={range} aria-label="Discount percentage" />
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {[
                  ["You pay monthly", pkr(rent - monthly), "was " + pkr(rent)],
                  ["Security deposit", pkr(rent - secSave), "was " + pkr(rent)],
                ].map(([a, b, c]) => (
                  <div key={a} className="rounded-2xl bg-surface-2 p-4">
                    <p className="text-xs font-semibold text-muted">{a}</p>
                    <p className="text-xl font-extrabold">{b}</p>
                    <p className="text-xs text-muted line-through">{c}</p>
                  </div>
                ))}
              </div>

              <motion.div key={total} initial={{ scale: 0.97, opacity: 0.7 }} animate={{ scale: 1, opacity: 1 }} className="mt-4 flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#0b7a5c] to-[#075e46] p-5 text-white">
                <div>
                  <p className="text-sm font-semibold text-white/75">You save in {months} months</p>
                  <p className="text-3xl font-extrabold">{pkr(total)}</p>
                </div>
                <HandCoins size={38} className="text-accent" />
              </motion.div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* =============== VERIFICATION =============== */
const REPORT = [
  "Owner identity checked (CNIC + property papers)",
  "14 room photos taken on site, 12 Nov 2026",
  "Monthly fee proof and receipts collected",
  "Wi-Fi speed and backup power tested",
  "CCTV, gate guard and fire exit confirmed",
  "Listing published with Verified badge",
];

function VerificationReport() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const full = REPORT.join("\n");
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || n >= full.length) return;
    const t = setTimeout(() => setN(n + 1), 24);
    return () => clearTimeout(t);
  }, [inView, n, full]);
  const lines = full.slice(0, n).split("\n");
  return (
    <div ref={ref} className="overflow-hidden rounded-3xl border border-line bg-surface shadow-glow">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3.5">
        <div className="flex items-center gap-2 text-sm font-extrabold"><ClipboardCheck size={18} className="text-brand" /> Verification report · HV-2041</div>
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand">Green Nest Boys Hostel</span>
      </div>
      <ul className="min-h-[19rem] space-y-3.5 p-6">
        {lines.map((l, i) => {
          const done = i < lines.length - 1 || n >= full.length;
          return (
            <li key={i} className="flex items-start gap-3 text-[15px] font-medium">
              <CheckCircle2 size={19} className={cx("mt-0.5 shrink-0 transition", done ? "text-brand" : "text-line")} />
              <span className={cx(!done && "caret")}>{l}</span>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between border-t border-line px-5 py-3.5 text-sm">
        <span className="text-muted">Re-verified every 6 months</span>
        <span className="flex items-center gap-1.5 font-extrabold text-brand"><BadgeCheck size={17} /> VERIFIED</span>
      </div>
    </div>
  );
}

export function VerificationSection() {
  const pillars = [
    { i: Camera, t: "Real-Photo Guarantee", d: "If your room doesn't match the verified listing, report it within 48 hours for a move or refund." },
    { i: ShieldCheck, t: "Payment held until check-in", d: "The owner is paid only after you confirm you moved in. Trust built into the money flow." },
    { i: ClipboardCheck, t: "Digital agreement", d: "Rent, deposit, rules and notice period written once, so nobody can change them later." },
    { i: Users, t: "Resident-only reviews", d: "Only students with a confirmed stay can leave a review." },
  ];
  return (
    <section className="bg-surface-2/60 py-20">
      <Container>
        <SectionHead eyebrow="Trust layer" title="We visit. We photograph. We verify." sub="Every Hostilify listing is checked by a real person before it goes live, and re-checked every six months." />
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr]">
          <Reveal><VerificationReport /></Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-line bg-surface p-5 shadow-card transition hover:-translate-y-1 hover:border-brand/50">
                  <span className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand"><p.i size={21} /></span>
                  <h3 className="font-extrabold">{p.t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* =============== FEATURED + CITIES =============== */
export function FeaturedHostels() {
  const list = HOSTELS.filter((h) => h.featured);
  return (
    <section className="py-20">
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionHead center={false} eyebrow="Featured" title="Popular verified hostels" sub="Hover a card to preview the rooms. Prices already include your student discount." />
          <Btn href="/hostels" variant="outline">Browse all hostels <ArrowRight size={16} /></Btn>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {list.map((h, i) => <HostelCard key={h.slug} hostel={h} index={i} />)}
        </div>
      </Container>
    </section>
  );
}

const CITY_STYLE: Record<City, string> = {
  Lahore: "from-[#0b7a5c] to-[#064e3b]",
  Islamabad: "from-[#0e7490] to-[#164e63]",
  Karachi: "from-[#b45309] to-[#7c2d12]",
};
const CITY_LINE: Record<City, string> = {
  Lahore: "The city of gardens and a thousand campuses.",
  Islamabad: "Quiet sectors, top universities, high rents.",
  Karachi: "The largest city, with the most students.",
};

export function CitiesSection() {
  return (
    <section className="pb-20">
      <Container>
        <SectionHead eyebrow="Where we operate" title="Three cities. Hundreds of newcomers every semester." />
        <div className="grid gap-6 md:grid-cols-3">
          {CITIES.map((c, i) => {
            const hs = HOSTELS.filter((h) => h.city === c);
            return (
              <Reveal key={c} delay={i * 0.1}>
                <TiltCard max={5}>
                  <Link href={`/hostels?city=${c}`} className={cx("group relative block overflow-hidden rounded-3xl bg-gradient-to-br p-7 text-white shadow-glow", CITY_STYLE[c])}>
                    <MapPin className="absolute -top-4 -right-4 h-36 w-36 text-white/10 transition group-hover:scale-110" />
                    <p className="text-sm font-bold text-white/70">{hs.length} verified hostels</p>
                    <h3 className="mt-1 text-4xl font-extrabold">{c}</h3>
                    <p className="mt-2 min-h-12 text-white/80">{CITY_LINE[c]}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {UNIVERSITIES[c].slice(0, 4).map((u) => <span key={u} className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold">{u}</span>)}
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 font-bold">Explore {c} <ArrowRight size={17} className="transition group-hover:translate-x-1" /></span>
                  </Link>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* =============== BENEFITS =============== */
export function Benefits() {
  const students = ["Real, dated photos and a full price breakdown", "5–15% off rent and security deposit", "No broker, no haggling, no calls to the owner", "Pay with NayaPay, JazzCash, Easypaisa, card, bank or cash token", "Move-in pass and digital agreement"];
  const owners = ["Pre-paid, verified student tenants", "Fewer empty seats, no broker commission", "Payout released after check-in", "Free professional photos and a Verified badge", "Occupancy and payout dashboard"];
  const Col = ({ title, icon: I, items, tone }: { title: string; icon: typeof Users; items: string[]; tone: string }) => (
    <div className={cx("h-full rounded-[2rem] p-7 sm:p-9", tone)}>
      <span className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-white/15"><I size={26} /></span>
      <h3 className="text-2xl font-extrabold">{title}</h3>
      <ul className="mt-5 space-y-3.5">
        {items.map((t) => <li key={t} className="flex items-start gap-3 font-medium"><CheckCircle2 size={20} className="mt-0.5 shrink-0 text-accent" />{t}</li>)}
      </ul>
    </div>
  );
  return (
    <section className="pb-20">
      <Container>
        <SectionHead eyebrow="Win-win-win" title="Everyone in the chain gets something better." />
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal><Col title="For students" icon={GraduationCap} items={students} tone="bg-gradient-to-br from-[#0b7a5c] to-[#064e3b] text-white" /></Reveal>
          <Reveal delay={0.1}><Col title="For hostel owners" icon={Building2} items={owners} tone="bg-gradient-to-br from-[#1e293b] to-[#0f172a] text-white" /></Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-accent/40 bg-accent-50 p-6">
            <p className="max-w-3xl font-semibold text-accent-ink"><b>For Hostilify:</b> owner subscriptions, a small booking commission, featured listings and partner ads, with students always free. Full numbers on the business model page.</p>
            <Btn variant="accent" href="/business-model">See the business model <ArrowRight size={16} /></Btn>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* =============== TESTIMONIALS =============== */
export function Testimonials() {
  return (
    <section className="bg-surface-2/60 py-20">
      <Container>
        <SectionHead eyebrow="Student stories" title="What newcomers tell us" sub="Illustrative stories used for this prototype." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.07}>
              <div className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 shadow-card">
                <Quote size={26} className="text-brand/40" />
                <p className="mt-3 flex-1 leading-relaxed">{t.text}</p>
                <Stars value={5} size={14} />
                <div className="mt-3 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-extrabold text-on-brand">{t.name[0]}</span>
                  <div>
                    <p className="text-sm font-bold">{t.name} · {t.city}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* =============== FAQ =============== */
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20">
      <Container className="max-w-3xl">
        <SectionHead eyebrow="FAQ" title="Questions students ask us" />
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <div key={f.q} className={cx("overflow-hidden rounded-2xl border bg-surface transition", open === i ? "border-brand/50 shadow-card" : "border-line")}>
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold" aria-expanded={open === i}>
                {f.q}
                <ChevronDown size={19} className={cx("shrink-0 text-brand transition-transform", open === i && "rotate-180")} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-5 pb-5 leading-relaxed text-muted">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* =============== CTA =============== */
export function FinalCTA() {
  return (
    <section className="pb-6">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#0b7a5c] via-[#096a50] to-[#064e3b] p-8 text-center text-white sm:p-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-70" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b7a5c]/80 via-[#096a50]/70 to-[#064e3b]/85" />
          <div className="animate-drift absolute -top-24 -left-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
          <div className="animate-drift absolute -right-20 -bottom-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" style={{ animationDelay: "5s" }} />
          <h2 className="relative mx-auto max-w-3xl text-3xl font-extrabold sm:text-5xl">Your seat is waiting. <span className="text-accent">No owner calls needed.</span></h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/80">Search verified hostels, see your discount, and book in about three minutes.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Btn variant="accent" size="lg" href="/hostels">Find my hostel <ArrowRight size={18} /></Btn>
            <Btn size="lg" href="/owners" className="!bg-white/15 !shadow-none backdrop-blur hover:!bg-white/25">I own a hostel</Btn>
          </div>
        </div>
      </Container>
    </section>
  );
}
