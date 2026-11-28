"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowLeft, ArrowRight, BadgeCheck, Banknote, Camera, CheckCircle2, ClipboardCheck, Handshake, ShieldCheck, TrendingUp, Upload, UserCheck, Users, Wallet, X } from "lucide-react";
import { Btn, Container, CountUp, PageHero, Reveal, SectionHead, TiltCard, TypeOnView, Typewriter, cx } from "./ui";
import { Field, Input, Select } from "./forms";
import { CITIES, FACILITY_LIST, pkr, type City } from "@/lib/data";
import { FACILITY_ICON } from "./HostelCard";

export function OwnersLanding() {
  const [seats, setSeats] = useState(40);
  const [occ, setOcc] = useState(65);
  const [rent, setRent] = useState(16000);
  const empty = Math.round(seats * (1 - occ / 100));
  const filled = Math.round(empty * 0.5);
  const gain = filled * rent;
  const net = Math.round(gain - 3500 - 0.05 * rent * filled);

  const perks = [
    { i: Users, t: "Verified, pre-paid tenants", d: "Students pay before they arrive. No more chasing monthly rent from strangers." },
    { i: Banknote, t: "No broker commission", d: "Brokers usually take a month's rent. We charge a small fixed subscription instead." },
    { i: TrendingUp, t: "Fewer empty seats", d: "Thousands of newcomers search Hostilify every admission season." },
    { i: Camera, t: "Professional photos, free", d: "Our team photographs your rooms and shows them on a verified page." },
    { i: ShieldCheck, t: "Trust badge", d: "The Verified badge lets you charge fairly and stand apart from fake listings." },
    { i: Wallet, t: "Reliable payouts", d: "Payment is released after the student checks in. Clear records, every month." },
  ];

  return (
    <>
      <PageHero
        eyebrow="For hostel owners"
        title={<>Fill every seat with <span className="gradient-text"><Typewriter phrases={["verified students.", "pre-paid tenants.", "zero broker fees."]} /></span></>}
        sub="List your hostel on Hostilify. We verify, photograph and market it to newcomer students, and we handle the booking and payment."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Btn size="lg" href="/owners/list">List your hostel <ArrowRight size={18} /></Btn>
          <Btn size="lg" variant="outline" href="/owner">See owner dashboard</Btn>
        </div>
        <div className="mt-10 max-w-xl overflow-hidden rounded-3xl border border-line shadow-glow xl:absolute xl:top-32 xl:right-[max(1.5rem,calc((100vw-1216px)/2))] xl:mt-0 xl:w-[420px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/owners.jpg" alt="Sample hostel building with gate and guard cabin" className="aspect-[4/3] w-full object-cover" loading="lazy" />
          <p className="bg-surface px-4 py-2 text-xs font-medium text-muted">Sample image of a verified hostel building</p>
        </div>
      </PageHero>

      <section className="py-20">
        <Container>
          <SectionHead eyebrow="Why list with us" title="What you get as an owner" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.06}>
                <TiltCard max={5} className="h-full">
                  <div className="h-full rounded-3xl border border-line bg-surface p-6 shadow-card transition hover:border-brand/50">
                    <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-brand text-on-brand"><p.i size={22} /></span>
                    <h3 className="text-lg font-extrabold">{p.t}</h3>
                    <p className="mt-2 text-muted">{p.d}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface-2/60 py-20">
        <Container>
          <SectionHead eyebrow="Simple pricing" title="Pay for results, not promises." sub="Students never pay to use Hostilify. Owners pay a small, predictable fee." />
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
            {[
              { n: "Verified listing", p: "Rs 3,500", u: "/ month", d: ["Verified page with photos", "Leads and bookings", "Owner dashboard"], hot: false },
              { n: "Booking commission", p: "~5%", u: "of first month's rent", d: ["Charged only when a student books", "No booking, no fee", "Payout after check-in"], hot: true },
              { n: "Featured listing", p: "+ Rs 2,000", u: "/ month", d: ["Top placement in search", "Featured badge", "Best for new hostels"], hot: false },
            ].map((x, i) => (
              <Reveal key={x.n} delay={i * 0.08}>
                <div className={cx("relative h-full rounded-3xl border p-7", x.hot ? "border-brand bg-gradient-to-br from-[#0b7a5c] to-[#064e3b] text-white shadow-glow" : "border-line bg-surface shadow-card")}>
                  {x.hot && <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-[#2b1a00]">Pay only on results</span>}
                  <p className={cx("text-sm font-bold", x.hot ? "text-white/80" : "text-muted")}>{x.n}</p>
                  <p className="mt-2 font-display text-4xl font-extrabold">{x.p}</p>
                  <p className={cx("text-sm", x.hot ? "text-white/70" : "text-muted")}>{x.u}</p>
                  <ul className="mt-5 space-y-2.5 text-sm font-semibold">{x.d.map((t) => <li key={t} className="flex items-center gap-2"><CheckCircle2 size={17} className={x.hot ? "text-accent" : "text-brand"} /> {t}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHead center={false} eyebrow="Estimate" title={<>How much could Hostilify <span className="gradient-text">add</span>?</>} sub="A rough guide: filling half of your empty seats with students from Hostilify." />
              <ul className="space-y-3 font-semibold">{["No broker fee on any of these bookings", "Rent is pre-paid before arrival", "We handle the paperwork"].map((t) => <li key={t} className="flex items-center gap-3"><CheckCircle2 className="text-brand" size={20} /> {t}</li>)}</ul>
            </div>
            <div className="rounded-[2rem] border border-line bg-surface p-7 shadow-glow">
              {[["Total seats in your hostel", seats, setSeats, 10, 120, 5, ""], ["Current occupancy", occ, setOcc, 30, 100, 5, "%"], ["Average rent per seat", rent, setRent, 8000, 35000, 500, "Rs"]].map(([l, v, set, mn, mx, st, u]) => (
                <div key={l as string} className="mb-5">
                  <div className="mb-2 flex justify-between text-sm font-bold"><span>{l as string}</span><span className="text-brand">{u === "Rs" ? pkr(v as number) : `${v}${u}`}</span></div>
                  <input type="range" min={mn as number} max={mx as number} step={st as number} value={v as number} onChange={(e) => (set as (n: number) => void)(+e.target.value)} className="h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-100 accent-[var(--brand)]" aria-label={l as string} />
                </div>
              ))}
              <div className="rounded-2xl bg-gradient-to-r from-[#0b7a5c] to-[#075e46] p-5 text-white">
                <p className="text-sm font-semibold text-white/75">Estimated extra monthly rent</p>
                <p className="text-3xl font-extrabold"><CountUp key={gain} to={Math.max(gain, 0)} prefix="Rs " duration={0.8} /></p>
                <p className="mt-1 text-xs text-white/70">≈ {pkr(Math.max(net, 0))} after the Hostilify subscription and commission (illustrative)</p>
              </div>
              <p className="mt-3 text-xs text-muted">Occupancy {occ}% today · {empty} empty seats · {filled} filled through Hostilify</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface-2/60 py-20">
        <Container>
          <SectionHead eyebrow="Getting listed" title="Live in four simple steps" />
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-4">
            {[[ClipboardCheck, "Apply", "Fill a 3-minute form."], [UserCheck, "Field visit", "Our team verifies and photographs."], [BadgeCheck, "Go live", "Your verified page is published."], [Handshake, "Get paid", "Bookings in, payouts after check-in."]].map(([I, t, d], i) => {
              const Icon = I as typeof Users;
              return (
                <Reveal key={t as string} delay={i * 0.08}>
                  <div className="relative h-full rounded-3xl border border-line bg-surface p-6 text-center shadow-card">
                    <span className="absolute -top-3 left-1/2 grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full bg-accent text-xs font-extrabold text-[#2b1a00]">{i + 1}</span>
                    <span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand"><Icon size={22} /></span>
                    <h3 className="font-extrabold">{t as string}</h3><p className="mt-1 text-sm text-muted">{d as string}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-10 text-center"><Btn size="lg" href="/owners/list">Start your listing <ArrowRight size={18} /></Btn></div>
        </Container>
      </section>
    </>
  );
}

/* ---------------- Listing form ---------------- */
interface RoomRow { type: string; seats: number; rent: number }

export function ListHostelForm() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState({ name: "", owner: "", phone: "", city: "Lahore" as City, area: "", gender: "Boys", address: "" });
  const [rooms, setRooms] = useState<RoomRow[]>([{ type: "Double", seats: 12, rent: 17500 }, { type: "Triple", seats: 18, rent: 14500 }]);
  const [disc, setDisc] = useState(10);
  const [fac, setFac] = useState<string[]>(["Wi-Fi", "CCTV"]);
  const [files, setFiles] = useState<string[]>([]);
  const [err, setErr] = useState("");
  const steps = ["Hostel", "Rooms & rent", "Facilities", "Photos", "Review"];

  const next = () => {
    setErr("");
    if (step === 0 && (f.name.trim().length < 3 || f.owner.trim().length < 3 || f.phone.replace(/\D/g, "").length < 10 || f.area.trim().length < 2)) return setErr("Please fill hostel name, owner name, mobile number and area.");
    if (step === 1 && rooms.some((r) => !r.seats || !r.rent)) return setErr("Each room type needs seats and rent.");
    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const fill = () => {
    setF({ name: "Al-Hira Boys Hostel", owner: "Hanif Ahmad", phone: "0300 5551234", city: "Lahore", area: "Johar Town", gender: "Boys", address: "Block C, Johar Town, Lahore" });
    setFiles(["front-gate.jpg", "double-room-1.jpg", "mess-hall.jpg"]);
  };

  const card = "rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-8";

  return (
    <div className="pt-28 pb-10 sm:pt-32">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-extrabold sm:text-4xl">List your hostel</h1>
        <p className="mt-2 mb-8 text-muted">Takes about 3 minutes. Our team will visit to verify and photograph your hostel.</p>

        {step < 5 && (
          <ol className="mb-8 grid grid-cols-5 gap-2">
            {steps.map((s, i) => (
              <li key={s}>
                <div className="h-1.5 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-brand" initial={false} animate={{ width: i <= step ? "100%" : "0%" }} /></div>
                <p className={cx("mt-2 hidden text-xs font-bold sm:block", i <= step ? "text-brand" : "text-muted")}>{s}</p>
              </li>
            ))}
          </ol>
        )}

        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className={card}>
            {step === 0 && (
              <>
                <div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-extrabold">About your hostel</h2><Btn size="sm" variant="soft" onClick={fill}>Autofill demo</Btn></div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2"><Field label="Hostel name"><Input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="e.g. Al-Hira Boys Hostel" /></Field></div>
                  <Field label="Owner / manager name"><Input value={f.owner} onChange={(e) => setF({ ...f, owner: e.target.value })} /></Field>
                  <Field label="Mobile number"><Input inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} placeholder="03XX XXXXXXX" /></Field>
                  <Field label="City"><Select value={f.city} onChange={(e) => setF({ ...f, city: e.target.value as City })}>{CITIES.map((c) => <option key={c}>{c}</option>)}</Select></Field>
                  <Field label="Area / sector"><Input value={f.area} onChange={(e) => setF({ ...f, area: e.target.value })} placeholder="e.g. Johar Town" /></Field>
                  <Field label="Hostel for"><Select value={f.gender} onChange={(e) => setF({ ...f, gender: e.target.value })}><option>Boys</option><option>Girls</option></Select></Field>
                  <Field label="Full address"><Input value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} /></Field>
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h2 className="mb-1 text-xl font-extrabold">Rooms and rent</h2>
                <p className="mb-5 text-sm text-muted">List the rent you normally charge per seat. We apply your Hostilify rate for students.</p>
                <div className="space-y-3">
                  {rooms.map((r, i) => (
                    <div key={i} className="grid grid-cols-[1fr_90px_1fr_auto] items-end gap-3">
                      <Field label={i === 0 ? "Room type" : ""}><Select value={r.type} onChange={(e) => setRooms(rooms.map((x, j) => (j === i ? { ...x, type: e.target.value } : x)))}>{["Single", "Double", "Triple", "Dorm (4+)"].map((t) => <option key={t}>{t}</option>)}</Select></Field>
                      <Field label={i === 0 ? "Seats" : ""}><Input type="number" min={1} value={r.seats} onChange={(e) => setRooms(rooms.map((x, j) => (j === i ? { ...x, seats: +e.target.value } : x)))} /></Field>
                      <Field label={i === 0 ? "Rent / month (Rs)" : ""}><Input type="number" min={1000} step={500} value={r.rent} onChange={(e) => setRooms(rooms.map((x, j) => (j === i ? { ...x, rent: +e.target.value } : x)))} /></Field>
                      <button onClick={() => setRooms(rooms.filter((_, j) => j !== i))} disabled={rooms.length === 1} className="mb-1 grid h-10 w-10 place-items-center rounded-xl text-muted hover:bg-surface-2 disabled:opacity-30" aria-label="Remove room type"><X size={17} /></button>
                    </div>
                  ))}
                </div>
                <Btn variant="outline" size="sm" className="mt-4" onClick={() => setRooms([...rooms, { type: "Single", seats: 4, rent: 22000 }])}>+ Add room type</Btn>
                <div className="mt-7 rounded-2xl bg-surface-2 p-5">
                  <div className="flex justify-between text-sm font-bold"><span>Your Hostilify student discount</span><span className="text-brand">{disc}%</span></div>
                  <input type="range" min={5} max={15} value={disc} onChange={(e) => setDisc(+e.target.value)} className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-100 accent-[var(--brand)]" aria-label="Discount" />
                  <p className="mt-2 text-xs text-muted">In return you get pre-paid tenants and no broker fee. Example: {pkr(rooms[0].rent)} becomes {pkr(Math.round((rooms[0].rent * (1 - disc / 100)) / 50) * 50)} for the student.</p>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="mb-5 text-xl font-extrabold">Facilities</h2>
                <div className="flex flex-wrap gap-2.5">
                  {FACILITY_LIST.map((x) => {
                    const I = FACILITY_ICON[x];
                    const on = fac.includes(x);
                    return <button key={x} onClick={() => setFac(on ? fac.filter((y) => y !== x) : [...fac, x])} className={cx("inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2.5 text-sm font-bold transition", on ? "border-brand bg-brand-50 text-brand" : "border-line hover:border-brand/50")}><I size={16} /> {x}</button>;
                  })}
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h2 className="mb-1 text-xl font-extrabold">Photos (optional)</h2>
                <p className="mb-5 text-sm text-muted">Our team will take professional, dated photos during the verification visit. You can add a few now.</p>
                <button onClick={() => setFiles([...files, `photo-${files.length + 1}.jpg`])} className="flex w-full flex-col items-center gap-2 rounded-3xl border-2 border-dashed border-line p-10 text-center transition hover:border-brand hover:bg-brand-50">
                  <Upload className="text-brand" size={30} /><span className="font-bold">Click to add a sample photo</span><span className="text-xs text-muted">Demo: nothing is uploaded</span>
                </button>
                {files.length > 0 && <ul className="mt-4 flex flex-wrap gap-2">{files.map((x, i) => <li key={x + i} className="flex items-center gap-2 rounded-xl bg-surface-2 py-1.5 pr-2 pl-3 text-sm font-semibold"><Camera size={14} className="text-brand" /> {x}<button onClick={() => setFiles(files.filter((_, j) => j !== i))} aria-label={`Remove ${x}`}><X size={14} /></button></li>)}</ul>}
              </>
            )}

            {step === 4 && (
              <>
                <h2 className="mb-5 text-xl font-extrabold">Review and submit</h2>
                <dl className="grid gap-3 text-sm sm:grid-cols-2">
                  {[["Hostel", f.name || "—"], ["Owner", f.owner || "—"], ["Location", `${f.area || "—"}, ${f.city}`], ["For", f.gender], ["Rooms", rooms.map((r) => `${r.seats} × ${r.type}`).join(", ")], ["Student discount", `${disc}%`], ["Facilities", fac.join(", ") || "—"], ["Photos", `${files.length} added`]].map(([a, b]) => (
                    <div key={a} className="rounded-2xl bg-surface-2 p-4"><dt className="text-xs font-bold text-muted">{a}</dt><dd className="font-bold">{b}</dd></div>
                  ))}
                </dl>
                <p className="mt-4 text-xs text-muted">By submitting you agree to a Hostilify field visit and the listing plan (Rs 3,500/month + about 5% booking commission).</p>
              </>
            )}

            {step === 5 && (
              <div className="py-6 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }} className="relative mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full bg-brand text-on-brand"><CheckCircle2 size={42} /><span className="absolute inset-0 rounded-full animate-pulse-ring" /></motion.div>
                <h2 className="text-3xl font-extrabold">Application received!</h2>
                <p className="mx-auto mt-3 max-w-md text-muted"><TypeOnView text={`Thank you, ${f.owner.split(" ")[0] || "owner"}. Our verification team will call you within 24 hours to schedule a visit to ${f.name || "your hostel"}.`} speed={22} /></p>
                <div className="mt-6 flex flex-wrap justify-center gap-3"><Btn href="/owner">See owner dashboard</Btn><Btn variant="outline" href="/owners">Back to owners page</Btn></div>
              </div>
            )}

            {err && <p className="mt-4 text-sm font-semibold text-danger">{err}</p>}
            {step < 5 && (
              <div className="mt-8 flex justify-between gap-3">
                <Btn variant="outline" disabled={step === 0} onClick={() => setStep((s) => s - 1)}><ArrowLeft size={16} /> Back</Btn>
                {step < 4 ? <Btn onClick={next}>Continue <ArrowRight size={16} /></Btn> : <Btn size="lg" onClick={() => { setStep(5); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Submit for verification</Btn>}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </Container>
    </div>
  );
}
