"use client";

import { motion } from "framer-motion";
import { Fragment, useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowRight, Building2, Compass, GraduationCap, Handshake, Megaphone, Rocket, ShieldCheck, Smartphone, Target, Users } from "lucide-react";
import { Container, PageHero, Reveal, SectionHead, TypeOnView, cx } from "./ui";
import { BRAND } from "@/lib/brand";
import { pkr } from "@/lib/data";

const COSTS = [
  { n: "Website/app development, hosting, domain", v: 50000, t: "Fixed" },
  { n: "Field verifiers (2 part-time)", v: 240000, t: "Semi-variable" },
  { n: "Marketing (social media, campus campaigns)", v: 120000, t: "Variable" },
  { n: "Photography and equipment", v: 35000, t: "Fixed" },
  { n: "Customer support and miscellaneous", v: 60000, t: "Variable" },
  { n: "Registration, legal and payment fees", v: 50000, t: "Fixed" },
];
const COST_TOTAL = COSTS.reduce((a, c) => a + c.v, 0);

const REVENUE = [
  { s: "Verified listing subscription", who: "Hostel owner", d: "Monthly fee for a verified page with photos and leads", p: "Rs 3,500 / month" },
  { s: "Booking commission", who: "Hostel owner", d: "Fee when a student books through the platform", p: "About 5% of first month's rent" },
  { s: "Featured listing", who: "Hostel owner", d: "Top placement in search results", p: "Rs 2,000 extra / month" },
  { s: "Partner advertising", who: "Local businesses", d: "Mess, laundry and transport providers advertise to students", p: "Per campaign" },
];

const CANVAS = [
  { t: "Core strategy", i: Compass, items: ["Mission: honest, easy, affordable student hostel search", "Customers: newcomer and existing students; hostel owners (paying side)", "Differentiation: verified photos and prices, no brokers, area-wise price guide"] },
  { t: "Resources", i: ShieldCheck, items: ["Tech skills: CS students build and maintain the platform", "Field verification checklist and team", "Verified hostel database, reviews, brand trust"] },
  { t: "Financials", i: Target, items: ["Revenue: subscriptions, commission, featured listings, ads", "Year-1 cost estimate: Rs 555,000", "Funding: savings, competitions, incubators, angels"] },
  { t: "Operations", i: Handshake, items: ["Onboard → verify → list → match → book → review", "Channels: website, app, WhatsApp, university groups, ambassadors", "Partners: owners, universities, societies, payment providers"] },
];

const CHANNELS = [
  { i: GraduationCap, t: "Campus ambassadors", d: "One trusted student per university and society, rewarded per verified booking." },
  { i: Megaphone, t: "Admission-season launches", d: "Campaigns in August and January, when newcomers search most." },
  { i: Users, t: "Parent-first trust", d: "Messaging for parents: verified, safe, wardens, CCTV, held payment." },
  { i: Smartphone, t: "Short video content", d: "Instagram and TikTok room tours of verified hostels." },
  { i: Handshake, t: "University groups", d: "Admission WhatsApp and Facebook groups, with university partnerships." },
  { i: Building2, t: "Owner referrals", d: "Happy owners refer neighbours. Founding-member offers for early joiners." },
];

const ROADMAP = [
  { p: "Phase 1", w: "Months 0–3", t: "Pilot in Lahore", d: "Verify 15–20 hostels near the biggest campuses. Prove demand and the verification process." },
  { p: "Phase 2", w: "Months 4–6", t: "Online booking and payments", d: "Launch booking with JazzCash, Easypaisa and NayaPay. Start commission." },
  { p: "Phase 3", w: "Months 7–12", t: "Islamabad and Karachi", d: "Hire local verifiers, onboard partner ads, add roommate matching." },
  { p: "Phase 4", w: "Year 2", t: "App and scale", d: "Android/iOS apps, more cities, price benchmark by area." },
];

function Simulator() {
  const [H, setH] = useState(30);
  const [bk, setBk] = useState(1);
  const [rent, setRent] = useState(16000);
  const [feat, setFeat] = useState(10);
  const [ads, setAds] = useState(10000);

  const { data, month1, year, breakEven } = useMemo(() => {
    const cost = COST_TOTAL / 12;
    let cum = 0;
    let be: number | null = null;
    const data = Array.from({ length: 12 }, (_, m) => {
      const h = Math.max(1, Math.round(H * (0.25 + (0.75 * m) / 11)));
      const sub = h * 3500;
      const com = Math.round(h * bk * rent * 0.05);
      const fea = Math.round((h * feat) / 100) * 2000;
      const ad = Math.round((ads * m) / 11);
      const rev = sub + com + fea + ad;
      cum += rev - cost;
      if (be === null && cum >= 0) be = m + 1;
      return { m: `M${m + 1}`, Revenue: rev, Cost: Math.round(cost), sub, com, fea, ad, h };
    });
    return { data, month1: data[11], year: data.reduce((a, d) => a + d.Revenue, 0), breakEven: be };
  }, [H, bk, rent, feat, ads]);

  const slider = "h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-100 accent-[var(--brand)]";
  const ctrls: [string, number, (n: number) => void, number, number, number, string][] = [
    ["Verified hostels by month 12", H, setH, 10, 200, 5, ""],
    ["Bookings per hostel per month", bk, setBk, 0.5, 6, 0.5, ""],
    ["Average rent per seat", rent, setRent, 10000, 35000, 500, "Rs"],
    ["Hostels with Featured listing", feat, setFeat, 0, 40, 5, "%"],
    ["Partner ad income by month 12", ads, setAds, 0, 80000, 5000, "Rs"],
  ];

  return (
    <div className="grid gap-8 rounded-[2rem] border border-line bg-surface p-5 shadow-glow sm:p-8 lg:grid-cols-[360px_1fr]">
      <div className="space-y-5">
        {ctrls.map(([l, v, set, mn, mx, st, u]) => (
          <div key={l}>
            <div className="mb-2 flex justify-between text-sm font-bold"><span>{l}</span><span className="text-brand">{u === "Rs" ? pkr(v) : `${v}${u}`}</span></div>
            <input type="range" min={mn} max={mx} step={st} value={v} onChange={(e) => set(+e.target.value)} className={slider} aria-label={l} />
          </div>
        ))}
        <p className="text-xs text-muted">Pricing from the submitted business model. Hostel count ramps from 25% to 100% across the year.</p>
      </div>

      <div className="min-w-0">
        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[["Month-12 revenue / mo", pkr(month1.Revenue)], ["Year-1 revenue", pkr(year)], ["Year-1 cost", pkr(COST_TOTAL)], ["Break-even", breakEven ? `Month ${breakEven}` : "After year 1"]].map(([a, b]) => (
            <motion.div key={a + b} initial={{ opacity: 0.5, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-surface-2 p-3.5"><p className="text-xs font-semibold text-muted">{a}</p><p className="text-base font-extrabold text-brand sm:text-lg">{b}</p></motion.div>
          ))}
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ left: -10, right: 8, top: 8 }}>
              <defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#19b98a" stopOpacity={0.5} /><stop offset="100%" stopColor="#19b98a" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#8884" vertical={false} />
              <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fill: "#8a9a94", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#8a9a94", fontSize: 12 }} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #8884", fontSize: 13 }} formatter={(v) => [pkr(Number(v)), ""]} />
              <ReferenceLine y={Math.round(COST_TOTAL / 12)} stroke="#f5a524" strokeDasharray="6 4" label={{ value: "Monthly cost", fill: "#f5a524", fontSize: 12, position: "insideTopLeft" }} />
              <Area type="monotone" dataKey="Revenue" stroke="#19b98a" strokeWidth={3} fill="url(#rg)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 grid gap-2 text-xs font-semibold text-muted sm:grid-cols-4">
          {[["Subscriptions", month1.sub], ["Commission", month1.com], ["Featured", month1.fea], ["Partner ads", month1.ad]].map(([a, b]) => <span key={a as string} className="rounded-xl bg-surface-2 px-3 py-2">{a as string}: <b className="text-ink">{pkr(b as number)}</b></span>)}
        </div>
      </div>
    </div>
  );
}

export function BusinessModelPage() {
  return (
    <>
      <PageHero eyebrow="Business model" title={<>How Hostilify <span className="gradient-text">creates and captures value.</span></>} sub="Based on the Barringer & Ireland business model framework from our Assignment-03 submission.">
        <p className="mt-6 max-w-3xl rounded-2xl border border-brand/25 bg-brand-50 p-5 text-lg font-semibold text-brand">
          <TypeOnView text="“To give every student a safe, affordable and transparent place to stay by providing verified hostel information, real photos and honest prices on one platform.”" speed={16} />
        </p>
      </PageHero>

      <section className="py-20">
        <Container>
          <SectionHead eyebrow="Customers" title="Two sides, one platform." sub="Students use Hostilify free of charge. Hostel owners and local businesses pay." />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { t: "Newcomer students", tag: "Primary", d: "Freshmen and out-of-city students.", n: "Trustworthy hostel at a fair price" },
              { t: "Existing students", tag: "Secondary", d: "Students who want to change hostel or find cheaper options.", n: "Comparison and reviews" },
              { t: "Hostel owners", tag: "Paying customer", d: "Small and medium hostel owners and managers.", n: "Genuine students, fewer vacant seats, no broker cost" },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.08}>
                <div className={cx("h-full rounded-3xl border p-6 shadow-card", i === 2 ? "border-accent/50 bg-accent-50" : "border-line bg-surface")}>
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand">{c.tag}</span>
                  <h3 className="mt-3 text-xl font-extrabold">{c.t}</h3>
                  <p className="mt-1 text-muted">{c.d}</p>
                  <p className="mt-4 border-t border-dashed border-line pt-3 text-sm font-semibold">Need: {c.n}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface-2/60 py-20">
        <Container>
          <SectionHead eyebrow="The money flow" title="Where the student discount comes from." sub="The discount does not come out of the student's or Hostilify's pocket. Owners offer a Hostilify rate because we remove their biggest costs." />
          <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {[
              { t: "Owner offers a Hostilify rate", d: "e.g. 12% off Rs 17,500, so the student pays Rs 15,400.", i: Building2 },
              { t: "Owner saves more than they give", d: "No broker fee (often a full month's rent), no ad spend, pre-paid tenants, fewer empty seats.", i: ShieldCheck },
              { t: "Hostilify earns from the owner", d: "Rs 3,500 subscription, about 5% commission on the first month, optional featured listing.", i: Rocket },
            ].map((x, i) => (
              <Fragment key={x.t}>
                <Reveal delay={i * 0.1} className="h-full">
                  <div className="h-full rounded-3xl border border-line bg-surface p-6 shadow-card">
                    <span className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-brand text-on-brand"><x.i size={22} /></span>
                    <h3 className="font-extrabold">{x.t}</h3><p className="mt-1.5 text-sm text-muted">{x.d}</p>
                  </div>
                </Reveal>
                {i < 2 && <div className="hidden items-center lg:flex"><ArrowRight className="text-brand" /></div>}
              </Fragment>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted">Illustrative example. Final discount levels are agreed with each owner (5–15%).</p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHead eyebrow="Framework" title="Barringer & Ireland business model" sub="Core strategy, resources, financials and operations, all aligned around verified, honest data." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CANVAS.map((c, i) => (
              <Reveal key={c.t} delay={i * 0.07}>
                <div className="h-full rounded-3xl border border-line bg-surface p-6 shadow-card">
                  <span className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand"><c.i size={21} /></span>
                  <h3 className="text-lg font-extrabold">{c.t}</h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-muted">{c.items.map((x) => <li key={x} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{x}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface-2/60 py-20">
        <Container>
          <SectionHead eyebrow="Financials" title="Revenue streams and cost structure" />
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
              <div className="border-b border-line bg-surface-2 px-6 py-4 font-extrabold">Revenue streams</div>
              <ul className="divide-y divide-line">
                {REVENUE.map((r) => (
                  <li key={r.s} className="px-6 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-extrabold">{r.s}</p><p className="font-bold text-brand">{r.p}</p></div>
                    <p className="text-sm text-muted">{r.d} · paid by {r.who}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
              <div className="flex items-center justify-between border-b border-line bg-surface-2 px-6 py-4 font-extrabold"><span>Year-1 cost structure</span><span className="text-brand">{pkr(COST_TOTAL)}</span></div>
              <ul className="space-y-4 p-6">
                {COSTS.map((c) => (
                  <li key={c.n}>
                    <div className="mb-1.5 flex justify-between gap-3 text-sm"><span className="font-semibold">{c.n}</span><span className="shrink-0 font-bold">{pkr(c.v)}</span></div>
                    <div className="h-2 overflow-hidden rounded-full bg-surface-2"><motion.div className="h-full rounded-full bg-brand" initial={{ width: 0 }} whileInView={{ width: `${(c.v / COST_TOTAL) * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.9 }} /></div>
                    <p className="mt-1 text-xs text-muted">{c.t}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHead eyebrow="Revenue simulator" title={<>Move the sliders. <span className="gradient-text">Watch the business.</span></>} sub="An interactive model using our real pricing and the Year-1 cost estimate." />
          <Simulator />
        </Container>
      </section>

      <section className="bg-surface-2/60 py-20">
        <Container>
          <SectionHead eyebrow="Marketing" title="How we reach newcomers and owners" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CHANNELS.map((c, i) => (
              <Reveal key={c.t} delay={i * 0.06}>
                <div className="flex h-full gap-4 rounded-3xl border border-line bg-surface p-5 shadow-card">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand text-on-brand"><c.i size={22} /></span>
                  <div><h3 className="font-extrabold">{c.t}</h3><p className="mt-1 text-sm text-muted">{c.d}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHead eyebrow="Roadmap" title="From a Lahore pilot to three cities" />
          <div className="relative mx-auto grid max-w-5xl gap-5 md:grid-cols-4">
            {ROADMAP.map((r, i) => (
              <Reveal key={r.p} delay={i * 0.1}>
                <div className="relative h-full rounded-3xl border border-line bg-surface p-6 shadow-card">
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-[#2b1a00]">{r.p}</span>
                  <p className="mt-3 text-xs font-bold text-muted">{r.w}</p>
                  <h3 className="mt-1 text-lg font-extrabold">{r.t}</h3>
                  <p className="mt-2 text-sm text-muted">{r.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-muted">Funding: founders' savings, startup competitions and grants, incubators such as Plan9, and angel investors once the pilot shows traction.</p>
        </Container>
      </section>

      <section className="pb-6">
        <Container>
          <div className="rounded-[2rem] bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-8 text-white sm:p-12">
            <p className="text-sm font-bold tracking-widest text-accent uppercase">The team</p>
            <h2 className="mt-2 text-3xl font-extrabold">{BRAND.name} · {BRAND.course}</h2>
            <p className="mt-1 text-white/70">{BRAND.university} · {BRAND.department}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {BRAND.team.map((t) => <div key={t.name} className="rounded-2xl bg-white/10 p-4"><p className="font-extrabold">{t.name}</p></div>)}
            </div>
            <p className="mt-6 text-white/70">Submitted to {BRAND.teacher}</p>
          </div>
        </Container>
      </section>
    </>
  );
}
