"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Building2, Check, GraduationCap, Landmark, Scale, ShieldCheck, X } from "lucide-react";
import { Btn, Container, PageHero, Reveal, SectionHead, Stars, cx } from "./ui";
import { FAQ, HowItWorks } from "./home";
import { HostelArt } from "./HostelArt";
import { COMPETITORS, FACILITY_LIST, HOSTELS, discounted, minRent, pkr, totalSeats } from "@/lib/data";
import { useApp } from "@/lib/store";

function FlowNode({ icon: I, title, text, tone }: { icon: typeof Building2; title: string; text: string; tone: string }) {
  return (
    <div className="h-full rounded-3xl border border-line bg-surface p-6 text-center shadow-card">
      <span className={cx("mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl text-white", tone)}><I size={28} /></span>
      <h3 className="text-lg font-extrabold">{title}</h3>
      <p className="mt-1.5 text-sm text-muted">{text}</p>
    </div>
  );
}

function FlowLine({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-2 lg:px-2">
      <span className="mb-2 rounded-full bg-accent-50 px-3 py-1 text-xs font-bold text-accent-ink">{label}</span>
      <div className="relative h-10 w-0.5 overflow-hidden rounded-full bg-line lg:h-0.5 lg:w-24">
        <motion.span className="absolute h-3 w-3 rounded-full bg-brand lg:h-2 lg:w-8" animate={{ y: ["-100%", "400%"] }} transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }} style={{ left: 0 }} />
      </div>
    </div>
  );
}

export function HowPage() {
  return (
    <>
      <PageHero eyebrow="How it works" title={<>From search to move-in, <span className="gradient-text">without calling the owner.</span></>} sub="Here is exactly what happens, step by step, and where your money is at every stage." />
      <HowItWorks full />

      <section className="py-16">
        <Container>
          <SectionHead eyebrow="Your money" title="Held safely, released only after check-in" />
          <div className="mx-auto grid max-w-5xl items-center lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <Reveal><FlowNode icon={GraduationCap} title="Student pays" text="Rent + deposit, discounted. By NayaPay, JazzCash, Easypaisa, card, bank or a cash token." tone="bg-[#0e7490]" /></Reveal>
            <FlowLine label="1 · Pay" />
            <Reveal delay={0.1}><FlowNode icon={ShieldCheck} title="Hostilify holds it" text="We confirm the seat with the owner and send the agreement and move-in pass." tone="bg-brand" /></Reveal>
            <FlowLine label="2 · After check-in" />
            <Reveal delay={0.2}><FlowNode icon={Building2} title="Owner is paid" text="Released once the student confirms they moved in. Deposit stays protected." tone="bg-[#b45309]" /></Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-surface-2/60 py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-line bg-surface p-7 shadow-card">
              <h3 className="mb-4 text-xl font-extrabold">What you do</h3>
              <ul className="space-y-3 font-medium">{["Search and pick a hostel", "Register and fill one form", "Choose a payment method and pay", "Show your pass and move in"].map((t) => <li key={t} className="flex gap-3"><Check className="shrink-0 text-brand" size={20} />{t}</li>)}</ul>
            </div>
            <div className="rounded-3xl border border-brand/30 bg-brand-50 p-7 shadow-card">
              <h3 className="mb-4 text-xl font-extrabold">What Hostilify does for you</h3>
              <ul className="space-y-3 font-medium">{["Verifies and photographs the hostel", "Talks to the owner, confirms your seat", "Locks the price and prepares the agreement", "Holds your payment and handles any dispute"].map((t) => <li key={t} className="flex gap-3"><BadgeCheck className="shrink-0 text-brand" size={20} />{t}</li>)}</ul>
            </div>
          </div>
        </Container>
      </section>
      <FAQ />
    </>
  );
}

export function WhyPage() {
  const cols = [["Hostilify", true], ["OLX", false], ["Facebook groups", false], ["Brokers", false]] as const;
  const Cell = ({ on, brand }: { on: boolean; brand?: boolean }) => (
    <span className={cx("mx-auto grid h-7 w-7 place-items-center rounded-full", on ? (brand ? "bg-brand text-on-brand" : "bg-brand-50 text-brand") : "bg-danger/10 text-danger")}>{on ? <Check size={16} strokeWidth={3} /> : <X size={15} strokeWidth={3} />}</span>
  );
  return (
    <>
      <PageHero eyebrow="Why Hostilify" title={<>The only platform built <span className="gradient-text">for students, not brokers.</span></>} sub="OLX, Facebook groups and brokers list hostels. Hostilify verifies them, protects your money and negotiates a student price." />
      <section className="py-16">
        <Container>
          <div className="overflow-x-auto rounded-3xl border border-line bg-surface shadow-card">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="bg-surface-2">
                  <th className="px-6 py-4 text-left font-extrabold">Feature</th>
                  {cols.map(([c, us]) => <th key={c} className={cx("px-4 py-4 text-center font-extrabold", us && "bg-brand text-on-brand")}>{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {COMPETITORS.map((r) => (
                  <tr key={r.feature} className="border-t border-line">
                    <td className="px-6 py-4 font-semibold">{r.feature}</td>
                    <td className="bg-brand-50/60 px-4 py-4"><Cell on={r.us} brand /></td>
                    <td className="px-4 py-4"><Cell on={r.olx} /></td>
                    <td className="px-4 py-4"><Cell on={r.fb} /></td>
                    <td className="px-4 py-4"><Cell on={r.broker} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <SectionHead eyebrow="Our promises" title="Three promises we put in writing" />
          <div className="grid gap-5 md:grid-cols-3">
            {[[BadgeCheck, "Real-Photo Guarantee", "If your room doesn't match the verified listing, report it within 48 hours of check-in and we will move you or refund you."], [Landmark, "Honest price, locked", "The rent, deposit and rules in your agreement cannot change after you book. No surprise charges at the gate."], [ShieldCheck, "Money held until check-in", "Owners are paid only after you confirm you moved in. If something is wrong, you still have your payment."]].map(([I, t, d], i) => {
              const Icon = I as typeof Landmark;
              return <Reveal key={t as string} delay={i * 0.08}><div className="h-full rounded-3xl border border-line bg-surface p-7 shadow-card"><span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-brand text-on-brand"><Icon size={22} /></span><h3 className="text-xl font-extrabold">{t as string}</h3><p className="mt-2 text-muted">{d as string}</p></div></Reveal>;
            })}
          </div>
        </Container>
      </section>

      <section id="refund" className="scroll-mt-28 pb-16">
        <Container className="max-w-3xl">
          <div className="rounded-3xl border border-accent/40 bg-accent-50 p-7 sm:p-9">
            <h2 className="text-2xl font-extrabold text-accent-ink">Refund policy (summary)</h2>
            <ul className="mt-4 space-y-3 font-medium text-accent-ink">
              <li>• Full refund if the owner cannot provide your seat.</li>
              <li>• Move or refund if the room does not match the verified listing (report within 48 hours).</li>
              <li>• Security deposit is returned at move-out after a damage check, normally within 7 working days.</li>
              <li>• Cash-token bookings: the token is refundable until 24 hours before move-in.</li>
            </ul>
            <p className="mt-4 text-xs text-accent-ink/70">Prototype summary for presentation purposes. Final terms would be reviewed by a lawyer.</p>
          </div>
          <div className="mt-10 text-center"><Btn size="lg" href="/hostels">Find my hostel <ArrowRight size={18} /></Btn></div>
        </Container>
      </section>
    </>
  );
}

export function ComparePage() {
  const sp = useSearchParams();
  const { compare, toggleCompare } = useApp();
  const ids = (sp.get("ids") ?? compare.join(",")).split(",").filter(Boolean);
  const items = ids.map((id) => HOSTELS.find((h) => h.slug === id)).filter(Boolean) as typeof HOSTELS;

  if (items.length === 0) {
    return (
      <Container className="grid min-h-[70vh] place-items-center pt-32">
        <div className="max-w-md rounded-3xl border border-line bg-surface p-8 text-center shadow-card">
          <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand"><Scale /></span>
          <h1 className="text-2xl font-extrabold">Nothing to compare yet</h1>
          <p className="mt-2 text-muted">Tap “Compare” on up to three hostels, then come back here.</p>
          <Btn className="mt-6" href="/hostels">Browse hostels</Btn>
        </div>
      </Container>
    );
  }

  const bestPrice = Math.min(...items.map((h) => discounted(minRent(h), h.discount)));
  const bestRating = Math.max(...items.map((h) => h.rating));
  const bestDist = Math.min(...items.map((h) => h.uniKm));
  const rows: [string, (h: (typeof items)[number]) => React.ReactNode, ((h: (typeof items)[number]) => boolean)?][] = [
    ["Location", (h) => `${h.area}, ${h.city}`],
    ["For", (h) => h.gender],
    ["Rating", (h) => <span className="inline-flex items-center gap-1.5"><Stars value={h.rating} size={12} /> {h.rating}</span>, (h) => h.rating === bestRating],
    ["Distance to university", (h) => `${h.uniKm} km · ${h.uni}`, (h) => h.uniKm === bestDist],
    ["Student discount", (h) => `${h.discount}%`],
    ["Cheapest seat (after discount)", (h) => pkr(discounted(minRent(h), h.discount)), (h) => discounted(minRent(h), h.discount) === bestPrice],
    ["Security deposit (cheapest)", (h) => pkr(discounted(Math.min(...h.rooms.map((r) => r.security)), h.discount))],
    ["Mess", (h) => (h.mess.included ? "Included" : `Optional · ${pkr(h.mess.price)}`)],
    ["Seats left", (h) => totalSeats(h)],
    ["Verified on", (h) => h.verifiedOn],
  ];

  return (
    <div className="pt-28 pb-10 sm:pt-32">
      <Container>
        <h1 className="text-3xl font-extrabold sm:text-4xl">Compare hostels</h1>
        <p className="mt-2 mb-8 text-muted">Best value in each row is highlighted.</p>
        <div className="overflow-x-auto rounded-3xl border border-line bg-surface shadow-card">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr>
                <th className="w-48 bg-surface-2 p-4 text-left text-xs tracking-wider text-muted uppercase">Hostel</th>
                {items.map((h) => (
                  <th key={h.slug} className="min-w-56 p-4 text-left align-top">
                    <div className="overflow-hidden rounded-2xl"><HostelArt slug={h.slug} palette={h.palette} className="h-28 w-full" /></div>
                    <Link href={`/hostels/${h.slug}`} className="mt-3 block text-base font-extrabold hover:text-brand">{h.name}</Link>
                    <button onClick={() => toggleCompare(h.slug)} className="text-xs font-semibold text-muted hover:text-danger">Remove</button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, f, best]) => (
                <tr key={label} className="border-t border-line">
                  <td className="bg-surface-2 p-4 font-bold">{label}</td>
                  {items.map((h) => <td key={h.slug} className={cx("p-4 font-semibold", best?.(h) && "bg-brand-50 text-brand")}>{f(h)} {best?.(h) && <BadgeCheck size={14} className="ml-1 inline" />}</td>)}
                </tr>
              ))}
              {FACILITY_LIST.map((fc) => (
                <tr key={fc} className="border-t border-line">
                  <td className="bg-surface-2 p-4 font-bold">{fc}</td>
                  {items.map((h) => <td key={h.slug} className="p-4">{h.facilities.includes(fc) ? <Check size={18} className="text-brand" strokeWidth={3} /> : <X size={17} className="text-muted/50" />}</td>)}
                </tr>
              ))}
              <tr className="border-t border-line">
                <td className="bg-surface-2 p-4" />
                {items.map((h) => <td key={h.slug} className="p-4"><Btn href={`/book/${h.slug}`} size="sm">Book now</Btn></td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </Container>
    </div>
  );
}
