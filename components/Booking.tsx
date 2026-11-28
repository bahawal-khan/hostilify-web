"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BadgeCheck, Check, CheckCircle2, ChevronDown, Landmark, Loader2, Lock, ScrollText, ShieldCheck, Wand2 } from "lucide-react";
import { HostelArt } from "./HostelArt";
import { AccountFields, demoAccount, emptyAccount, validateAccount, type AccountValues } from "./Auth";
import { Field, Input, Select } from "./forms";
import { QR } from "./QR";
import { Btn, Container, Pill, TypeOnView, cx } from "./ui";
import { CASH_TOKEN, PAY_METHODS, discounted, pkr, type Hostel, type RoomType } from "@/lib/data";
import { useApp, type Booking } from "@/lib/store";

const STEPS = ["Register", "Your details", "Payment", "Confirmed"];

function Stepper({ step }: { step: number }) {
  return (
    <ol className="mb-8 flex items-center">
      {STEPS.map((s, i) => (
        <li key={s} className={cx("flex items-center", i < STEPS.length - 1 && "flex-1")}>
          <div className="flex items-center gap-2.5">
            <span className={cx("grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-extrabold transition-all", i < step ? "bg-brand text-on-brand" : i === step ? "bg-brand text-on-brand ring-4 ring-brand/20" : "bg-surface-2 text-muted")}>
              {i < step ? <Check size={17} /> : i + 1}
            </span>
            <span className={cx("hidden text-sm font-bold sm:block", i <= step ? "text-ink" : "text-muted")}>{s}</span>
          </div>
          {i < STEPS.length - 1 && (
            <div className="relative mx-3 h-0.5 flex-1 overflow-hidden rounded-full bg-line">
              <motion.div className="absolute inset-y-0 left-0 bg-brand" initial={false} animate={{ width: i < step ? "100%" : "0%" }} transition={{ duration: 0.5 }} />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

const AGREEMENT = [
  "The rent and security deposit are fixed at the Hostilify rate shown in this booking.",
  "Security deposit is fully refundable at move-out, subject to damage checks, within 7 working days.",
  "Notice period to leave is one month, in writing through Hostilify.",
  "House rules of the hostel apply, as listed on the verified page.",
  "Payment is held by Hostilify and released to the owner after you confirm check-in.",
  "If the room does not match the verified listing, report within 48 hours for a move or refund.",
];

export function BookingFlow({ hostel: h }: { hostel: Hostel }) {
  const sp = useSearchParams();
  const router = useRouter();
  const { ready, role, user, login, addBooking } = useApp();

  const initRoom = (h.rooms.find((r) => r.type === sp.get("room"))?.type ?? h.rooms[Math.min(1, h.rooms.length - 1)].type) as RoomType;
  const [step, setStep] = useState(0);
  const [acc, setAcc] = useState<AccountValues>(emptyAccount);
  const [accErr, setAccErr] = useState<Partial<Record<keyof AccountValues, string>>>({});
  const [room, setRoom] = useState<RoomType>(initRoom);
  const [months, setMonths] = useState(Number(sp.get("months")) || 6);
  const [d, setD] = useState({ name: "", phone: "", cnic: "", university: "", guardian: "", guardianPhone: "", moveIn: "2026-12-01" });
  const [dErr, setDErr] = useState<Record<string, string>>({});
  const [method, setMethod] = useState("nayapay");
  const [pf, setPf] = useState({ wallet: "", card: "", exp: "", cvv: "" });
  const [pErr, setPErr] = useState("");
  const [processing, setProcessing] = useState<number | null>(null);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [showAgreement, setShowAgreement] = useState(false);

  useEffect(() => {
    if (ready && role !== "guest" && step === 0) {
      setStep(1);
      setD((x) => ({ ...x, name: x.name || user?.name || "", phone: x.phone || user?.phone || "", university: x.university || (user?.university !== "—" ? user?.university || "" : "") }));
    }
  }, [ready, role, step, user]);

  const sel = h.rooms.find((r) => r.type === room)!;
  const rent = discounted(sel.rent, h.discount);
  const sec = discounted(sel.security, h.discount);
  const total = rent + sec;
  const isCash = method === "cash";
  const payNow = isCash ? CASH_TOKEN : total;
  const payLater = isCash ? total - CASH_TOKEN : 0;
  const saved = (sel.rent - rent) * months + (sel.security - sec);
  const pm = PAY_METHODS.find((m) => m.id === method)!;

  const processingSteps = useMemo(
    () => [`Contacting ${pm.name.split(" (")[0]}…`, "Payment received and held safely by Hostilify", "Confirming your seat with the owner (you don't need to)", "Generating your agreement and move-in pass"],
    [pm.name],
  );

  const registerNow = (e: React.FormEvent) => {
    e.preventDefault();
    const er = validateAccount(acc);
    setAccErr(er);
    if (Object.keys(er).length) return;
    login({ name: acc.name, email: acc.email, phone: acc.phone, university: acc.university, city: acc.city }, "student");
  };

  const detailsNext = () => {
    const e: Record<string, string> = {};
    if (d.name.trim().length < 3) e.name = "Enter your full name";
    if (d.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a valid mobile number";
    if (d.cnic.replace(/\D/g, "").length !== 13) e.cnic = "CNIC must have 13 digits";
    if (!d.university) e.university = "Select your university";
    if (d.guardian.trim().length < 3) e.guardian = "Enter guardian name";
    if (d.guardianPhone.replace(/\D/g, "").length < 10) e.guardianPhone = "Enter guardian mobile number";
    if (!d.moveIn) e.moveIn = "Pick a move-in date";
    setDErr(e);
    if (Object.keys(e).length === 0) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const fillDemoDetails = () => {
    setD({ name: user?.name || "Ayesha Khan", phone: "0300 1234567", cnic: "35202-1234567-1", university: h.uni, guardian: "Imran Khan", guardianPhone: "0321 1112223", moveIn: "2026-12-01" });
    setDErr({});
  };

  const pay = () => {
    setPErr("");
    if (["nayapay", "jazzcash", "easypaisa"].includes(method) && pf.wallet.replace(/\D/g, "").length < 11) return setPErr(`Enter your ${pm.name} mobile number (11 digits).`);
    if (method === "card" && (pf.card.replace(/\D/g, "").length < 16 || !pf.exp || pf.cvv.length < 3)) return setPErr("Enter card number, expiry and CVV (use the test card button).");
    setProcessing(0);
    [900, 1900, 2900, 3800].forEach((t, i) => setTimeout(() => setProcessing(i + 1), t));
    setTimeout(() => {
      const b: Booking = {
        id: `HSL-${Math.floor(1000 + Math.random() * 9000)}`,
        slug: h.slug, hostelName: h.name, city: h.city, area: h.area, room, months, moveIn: d.moveIn, payMethod: method,
        listedRent: sel.rent, rent, security: sec, discountPct: h.discount, paidNow: payNow, payAtCheckin: payLater, step: 1,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      addBooking(b);
      setBooking(b);
      setProcessing(null);
      setStep(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 4700);
  };

  const summary = (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
        <div className="relative h-32"><HostelArt slug={h.slug} palette={h.palette} className="h-full w-full" /><div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-3 left-4 text-white"><p className="font-extrabold">{h.name}</p><p className="text-xs text-white/80">{h.area}, {h.city}</p></div>
          <Pill className="absolute top-3 left-3 bg-white/95 text-brand"><BadgeCheck size={12} /> Verified</Pill>
        </div>
        <div className="p-5 text-sm">
          <div className="mb-3 flex justify-between font-bold"><span>{room} seat</span><span>{months} months</span></div>
          <dl className="space-y-2.5">
            <div className="flex justify-between"><dt className="text-muted">Monthly rent (listed)</dt><dd className="text-muted line-through">{pkr(sel.rent)}</dd></div>
            <div className="flex justify-between"><dt>Monthly rent (Hostilify)</dt><dd className="font-bold">{pkr(rent)}</dd></div>
            <div className="flex justify-between"><dt>Security deposit (refundable)</dt><dd className="font-bold">{pkr(sec)}</dd></div>
            <div className="flex justify-between"><dt>Platform fee</dt><dd className="font-bold text-brand">Rs 0</dd></div>
            <div className="flex justify-between border-t border-line pt-3 text-base"><dt className="font-extrabold">{isCash ? "Token now" : "Pay now"}</dt><dd className="font-extrabold text-brand">{pkr(payNow)}</dd></div>
            {isCash && <div className="flex justify-between"><dt className="text-muted">Cash at check-in</dt><dd className="font-bold">{pkr(payLater)}</dd></div>}
          </dl>
          <div className="mt-4 rounded-2xl bg-accent-50 p-3.5 text-center text-accent-ink"><p className="text-xs font-semibold">Your savings with Hostilify</p><p className="text-xl font-extrabold">{pkr(saved)}</p></div>
          <ul className="mt-4 space-y-2 text-xs font-semibold text-muted">
            <li className="flex items-center gap-2"><ShieldCheck size={14} className="text-brand" /> Payment held until check-in</li>
            <li className="flex items-center gap-2"><Lock size={14} className="text-brand" /> You never need to contact the owner</li>
          </ul>
        </div>
      </div>
    </aside>
  );

  const card = "rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-8";

  return (
    <div className="pt-28 pb-10 sm:pt-32">
      <Container>
        <Link href={`/hostels/${h.slug}`} className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-brand"><ArrowLeft size={15} /> Back to hostel</Link>
        <h1 className="mb-6 text-3xl font-extrabold sm:text-4xl">{step === 3 ? "You're booked!" : "Book your seat"}</h1>
        <Stepper step={step} />

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              {/* STEP 0 */}
              {step === 0 && (
                <motion.form key="s0" onSubmit={registerNow} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className={card}>
                  <h2 className="text-2xl font-extrabold">Create your account</h2>
                  <p className="mt-1 mb-6 text-sm text-muted">Already registered? <Link href="/auth?mode=login" className="font-bold text-brand underline">Log in</Link> or use the demo button.</p>
                  <AccountFields v={acc} set={setAcc} errors={accErr} />
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Btn size="lg" className="flex-1">Create account & continue <ArrowRight size={17} /></Btn>
                    <Btn type="button" size="lg" variant="soft" onClick={() => { setAcc(demoAccount); setAccErr({}); }}><Wand2 size={17} /> Autofill demo</Btn>
                  </div>
                </motion.form>
              )}

              {/* STEP 1 */}
              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className={card}>
                  <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
                    <div><h2 className="text-2xl font-extrabold">Choose seat and fill your details</h2><p className="mt-1 text-sm text-muted">One short form. We pass it to the owner for you.</p></div>
                    <Btn type="button" variant="soft" size="sm" onClick={fillDemoDetails}><Wand2 size={15} /> Autofill demo</Btn>
                  </div>

                  <span className="mb-2 block text-sm font-bold">Room type</span>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {h.rooms.map((r) => (
                      <button type="button" key={r.type} onClick={() => setRoom(r.type)} className={cx("rounded-2xl border-2 p-4 text-left transition", room === r.type ? "border-brand bg-brand-50" : "border-line hover:border-brand/50")}>
                        <p className="font-extrabold">{r.type}</p>
                        <p className="font-bold text-brand">{pkr(discounted(r.rent, h.discount))}<span className="text-xs font-semibold text-muted">/mo</span></p>
                        <p className="text-xs text-muted">{r.seatsLeft} seats left</p>
                      </button>
                    ))}
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <Field label="Stay duration"><Select value={months} onChange={(e) => setMonths(+e.target.value)}>{[3, 6, 9, 12].map((m) => <option key={m} value={m}>{m} months</option>)}</Select></Field>
                    <Field label="Move-in date" error={dErr.moveIn}><Input type="date" value={d.moveIn} onChange={(e) => setD({ ...d, moveIn: e.target.value })} /></Field>
                    <Field label="Full name" error={dErr.name}><Input value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} /></Field>
                    <Field label="Mobile number" error={dErr.phone}><Input inputMode="tel" value={d.phone} onChange={(e) => setD({ ...d, phone: e.target.value })} placeholder="03XX XXXXXXX" /></Field>
                    <Field label="CNIC / B-Form" error={dErr.cnic} hint="Demo only: use any 13 digits"><Input inputMode="numeric" value={d.cnic} onChange={(e) => setD({ ...d, cnic: e.target.value })} placeholder="35202-1234567-1" /></Field>
                    <Field label="University" error={dErr.university}>
                      <Select value={d.university} onChange={(e) => setD({ ...d, university: e.target.value })}>
                        <option value="">Select university</option>
                        {[h.uni, ...["University of Lahore", "UET Lahore", "NUST", "FAST-NUCES Lahore", "COMSATS Islamabad", "NED University", "IBA Karachi"].filter((x) => x !== h.uni)].map((u) => <option key={u}>{u}</option>)}
                      </Select>
                    </Field>
                    <Field label="Guardian name" error={dErr.guardian}><Input value={d.guardian} onChange={(e) => setD({ ...d, guardian: e.target.value })} /></Field>
                    <Field label="Guardian mobile" error={dErr.guardianPhone}><Input inputMode="tel" value={d.guardianPhone} onChange={(e) => setD({ ...d, guardianPhone: e.target.value })} placeholder="03XX XXXXXXX" /></Field>
                  </div>
                  <Btn size="lg" className="mt-7 w-full sm:w-auto" onClick={detailsNext}>Continue to payment <ArrowRight size={17} /></Btn>
                </motion.div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className={card}>
                  <h2 className="text-2xl font-extrabold">Choose how to pay</h2>
                  <p className="mt-1 mb-6 text-sm text-muted">Prototype: no real payment is taken and no card details are stored.</p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {PAY_METHODS.map((m) => (
                      <button type="button" key={m.id} onClick={() => { setMethod(m.id); setPErr(""); }} className={cx("relative flex items-center gap-3 rounded-2xl border-2 p-3.5 text-left transition", method === m.id ? "border-brand bg-brand-50" : "border-line hover:border-brand/50")}>
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-xs font-extrabold text-white" style={{ background: `linear-gradient(135deg, ${m.colorFrom}, ${m.colorTo})` }}>
                          {m.id === "bank" ? <Landmark size={19} /> : m.id === "cash" ? "Rs" : m.id === "card" ? "VISA" : m.name[0]}
                        </span>
                        <span className="min-w-0 flex-1"><span className="block text-sm font-extrabold">{m.name}</span><span className="block truncate text-xs text-muted">{m.tag ?? "Secure"}</span></span>
                        {method === m.id && <CheckCircle2 size={19} className="shrink-0 text-brand" />}
                      </button>
                    ))}
                  </div>

                  <motion.div key={method} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-2xl bg-surface-2 p-5">
                    <p className="mb-4 text-sm font-semibold text-muted">{pm.note}</p>
                    {["nayapay", "jazzcash", "easypaisa"].includes(method) && (
                      <>
                        <Field label={`${pm.name} mobile number`}><Input inputMode="tel" value={pf.wallet} onChange={(e) => setPf({ ...pf, wallet: e.target.value })} placeholder="03XX XXXXXXX" /></Field>
                        <Btn type="button" variant="outline" size="sm" className="mt-3" onClick={() => { setPf({ ...pf, wallet: "03001234567" }); setPErr(""); }}><Wand2 size={15} /> Use demo number</Btn>
                      </>
                    )}
                    {method === "card" && (
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2"><Field label="Card number"><Input inputMode="numeric" value={pf.card} onChange={(e) => setPf({ ...pf, card: e.target.value })} placeholder="4242 4242 4242 4242" /></Field></div>
                        <Field label="Expiry"><Input value={pf.exp} onChange={(e) => setPf({ ...pf, exp: e.target.value })} placeholder="MM/YY" /></Field>
                        <Field label="CVV"><Input inputMode="numeric" maxLength={4} value={pf.cvv} onChange={(e) => setPf({ ...pf, cvv: e.target.value })} placeholder="123" /></Field>
                        <Btn type="button" variant="outline" size="sm" className="sm:col-span-2" onClick={() => setPf({ ...pf, card: "4242 4242 4242 4242", exp: "12/29", cvv: "123" })}>Use demo test card</Btn>
                      </div>
                    )}
                    {method === "bank" && (
                      <dl className="grid gap-2 text-sm sm:grid-cols-2">
                        {[["Account title", "Hostilify (Pvt) Ltd, demo"], ["Raast ID", "0300 0000000"], ["IBAN", "PK00 DEMO 0000 0000 0000 0000"], ["Reference", `${h.slug.slice(0, 6).toUpperCase()}-${d.cnic.replace(/\D/g, "").slice(-4) || "0000"}`]].map(([a, b]) => (
                          <div key={a} className="rounded-xl bg-surface p-3"><dt className="text-xs text-muted">{a}</dt><dd className="font-bold">{b}</dd></div>
                        ))}
                      </dl>
                    )}
                    {method === "cash" && (
                      <div className="rounded-xl bg-accent-50 p-4 text-sm text-accent-ink">
                        <p className="font-extrabold">How cash works</p>
                        <p className="mt-1">Pay a refundable <b>{pkr(CASH_TOKEN)}</b> token now to lock your seat. Pay the remaining <b>{pkr(total - CASH_TOKEN)}</b> in cash to the Hostilify agent at check-in. The token is deducted from your total.</p>
                      </div>
                    )}
                  </motion.div>

                  {pErr && <p className="mt-3 text-sm font-semibold text-danger">{pErr}</p>}

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Btn type="button" variant="outline" size="lg" onClick={() => setStep(1)}><ArrowLeft size={17} /> Back</Btn>
                    <Btn size="lg" className="flex-1" onClick={pay}><Lock size={17} /> Pay {pkr(payNow)} securely</Btn>
                  </div>
                  <p className="mt-3 text-center text-xs text-muted">Your money is held by Hostilify and released to the owner only after you confirm check-in.</p>
                </motion.div>
              )}

              {/* STEP 3 */}
              {step === 3 && booking && (
                <motion.div key="s3" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                  <div className={cx(card, "relative overflow-hidden text-center")}>
                    <div className="animate-drift absolute -top-16 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-brand/20 blur-3xl" />
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.15 }} className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand text-on-brand shadow-glow">
                      <Check size={40} strokeWidth={3} />
                      <span className="absolute inset-0 rounded-full animate-pulse-ring" />
                    </motion.div>
                    <h2 className="relative mt-5 text-3xl font-extrabold">Seat confirmed, {d.name.split(" ")[0] || "student"}!</h2>
                    <p className="relative mx-auto mt-2 max-w-md text-muted"><TypeOnView text="We've told the owner. You don't need to call anyone." speed={28} /></p>
                    <div className="relative mt-6 inline-flex items-center gap-3 rounded-2xl bg-brand-50 px-5 py-3"><span className="text-sm font-semibold text-muted">Booking ID</span><span className="font-display text-xl font-extrabold tracking-wider text-brand">{booking.id}</span></div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-[auto_1fr]">
                    <div className={cx(card, "flex flex-col items-center !p-6")}>
                      <p className="mb-3 text-xs font-bold tracking-wider text-muted uppercase">Move-in pass</p>
                      <QR value={booking.id + h.slug} size={170} />
                      <p className="mt-3 text-xs text-muted">Show this at the gate on {booking.moveIn}</p>
                    </div>
                    <div className={cx(card, "!p-6")}>
                      <p className="mb-4 text-lg font-extrabold">What happens next</p>
                      <ol className="space-y-4">
                        {[["Done", "Payment received and held by Hostilify"], ["Within 2 hours", "We confirm your seat with the owner"], ["Before move-in", "Your signed agreement arrives by email and WhatsApp"], ["Move-in day", "Show the pass, check the room, tap “I've checked in” in the app"], ["After check-in", "We release the payment to the owner"]].map(([a, b], i) => (
                          <li key={a} className="flex gap-3">
                            <span className={cx("mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-extrabold", i === 0 ? "bg-brand text-on-brand" : "bg-surface-2 text-muted")}>{i === 0 ? <Check size={13} /> : i + 1}</span>
                            <div><p className="text-xs font-bold tracking-wider text-brand uppercase">{a}</p><p className="text-sm font-medium">{b}</p></div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className={cx(card, "!p-0 overflow-hidden")}>
                    <button onClick={() => setShowAgreement((s) => !s)} className="flex w-full items-center justify-between px-6 py-5 text-left font-extrabold" aria-expanded={showAgreement}>
                      <span className="flex items-center gap-2.5"><ScrollText className="text-brand" /> Digital agreement preview</span>
                      <ChevronDown className={cx("transition-transform", showAgreement && "rotate-180")} />
                    </button>
                    <AnimatePresence initial={false}>
                      {showAgreement && (
                        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                          <div className="space-y-3 border-t border-line px-6 py-5 text-sm">
                            <p className="font-bold">Hostel Seat Agreement · {booking.id}</p>
                            <p className="text-muted">Between {d.name || user?.name} (resident) and {h.name} (owner), facilitated by Hostilify.</p>
                            <ol className="list-decimal space-y-2 pl-5">{AGREEMENT.map((a) => <li key={a}>{a}</li>)}</ol>
                            <p className="pt-2 text-xs text-muted">Digitally accepted by {d.name || user?.name} on {booking.createdAt}. (Demo document)</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Btn size="lg" onClick={() => router.push("/dashboard")}>Go to my dashboard <ArrowRight size={17} /></Btn>
                    <Btn size="lg" variant="outline" href="/hostels">Browse more hostels</Btn>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {summary}
        </div>
      </Container>

      <AnimatePresence>
        {processing !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} className="w-full max-w-md rounded-3xl bg-surface p-7 shadow-2xl">
              <div className="mb-5 flex items-center gap-3"><Loader2 className="animate-spin text-brand" /><p className="text-lg font-extrabold">Processing your booking</p></div>
              <ul className="space-y-3.5">
                {processingSteps.map((s, i) => {
                  const done = processing > i;
                  const active = processing === i;
                  return (
                    <li key={s} className={cx("flex items-center gap-3 text-sm font-semibold transition", done || active ? "text-ink" : "text-muted/50")}>
                      <span className={cx("grid h-6 w-6 shrink-0 place-items-center rounded-full", done ? "bg-brand text-on-brand" : "bg-surface-2")}>
                        {done ? <Check size={14} /> : active ? <Loader2 size={13} className="animate-spin" /> : null}
                      </span>
                      {s}
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
