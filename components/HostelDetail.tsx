"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { BadgeCheck, Camera, CheckCircle2, ChevronRight, ClipboardCheck, GraduationCap, Heart, Info, MapPin, MessageCircleOff, Scale, ScrollText, ShieldCheck, Users } from "lucide-react";
import { HostelArt, SCENES } from "./HostelArt";
import { FACILITY_ICON, HostelCard } from "./HostelCard";
import { Btn, Container, Pill, Reveal, Stars, cx } from "./ui";
import { HOSTELS, discounted, pkr, type Hostel, type RoomType } from "@/lib/data";
import { useApp } from "@/lib/store";

export function HostelDetail({ hostel: h }: { hostel: Hostel }) {
  const { saved, toggleSave, compare, toggleCompare } = useApp();
  const [scene, setScene] = useState(0);
  const [room, setRoom] = useState<RoomType>(h.rooms[Math.min(1, h.rooms.length - 1)].type);
  const [months, setMonths] = useState(6);
  const sel = h.rooms.find((r) => r.type === room)!;
  const rent = discounted(sel.rent, h.discount);
  const sec = discounted(sel.security, h.discount);
  const saveFirst = sel.rent - rent + (sel.security - sec);
  const saveTotal = (sel.rent - rent) * months + (sel.security - sec);
  const similar = HOSTELS.filter((x) => x.city === h.city && x.slug !== h.slug).slice(0, 3);
  const isSaved = saved.includes(h.slug);

  return (
    <div className="pt-28 sm:pt-32">
      <Container>
        <nav className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand">Home</Link><ChevronRight size={14} />
          <Link href="/hostels" className="hover:text-brand">Hostels</Link><ChevronRight size={14} />
          <Link href={`/hostels?city=${h.city}`} className="hover:text-brand">{h.city}</Link><ChevronRight size={14} />
          <span className="font-semibold text-ink">{h.name}</span>
        </nav>

        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex flex-wrap gap-2">
              <Pill><BadgeCheck size={13} /> Verified {h.verifiedOn}</Pill>
              <Pill tone="accent">{h.discount}% student discount</Pill>
              <Pill tone="neutral">{h.gender} hostel</Pill>
            </div>
            <h1 className="text-3xl font-extrabold sm:text-4xl">{h.name}</h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
              <span className="flex items-center gap-1.5"><MapPin size={16} className="text-brand" /> {h.address}</span>
              <span className="flex items-center gap-1.5"><Stars value={h.rating} /> <b className="text-ink">{h.rating}</b> ({h.reviewCount} reviews)</span>
            </p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => toggleSave(h.slug)} className={cx("inline-flex h-11 items-center gap-2 rounded-xl border px-4 text-sm font-bold transition", isSaved ? "border-danger/40 bg-danger/10 text-danger" : "border-line bg-surface hover:border-brand")}>
              <Heart size={16} className={isSaved ? "fill-current" : ""} /> {isSaved ? "Saved" : "Save"}
            </button>
            <button onClick={() => toggleCompare(h.slug)} className={cx("inline-flex h-11 items-center gap-2 rounded-xl border px-4 text-sm font-bold transition", compare.includes(h.slug) ? "border-brand bg-brand text-on-brand" : "border-line bg-surface hover:border-brand")}>
              <Scale size={16} /> {compare.includes(h.slug) ? "In comparison" : "Compare"}
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
          <div className="min-w-0 space-y-10">
            {/* gallery */}
            <div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-line shadow-card">
                <AnimatePresence mode="wait">
                  <motion.div key={scene} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="absolute inset-0">
                    <HostelArt slug={h.slug} palette={h.palette} scene={scene} className="h-full w-full" label={`${h.name} – ${SCENES[scene]}`} />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-brand shadow"><Camera size={13} /> {SCENES[scene]} · shot {h.verifiedOn}</div>
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                  <span className="rounded-xl bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur"><Info size={12} className="mr-1 inline" /> Sample image. Real dated photos replace it after verification.</span>
                  <span className="rounded-full bg-black/60 px-3 py-1.5 text-xs font-bold text-white">{h.photos} photos</span>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-3">
                {SCENES.map((s, i) => (
                  <button key={s} onClick={() => setScene(i)} className={cx("relative aspect-[16/10] overflow-hidden rounded-2xl border-2 transition", scene === i ? "border-brand" : "border-transparent opacity-70 hover:opacity-100")}>
                    <HostelArt slug={h.slug} palette={h.palette} scene={i} className="h-full w-full" />
                    <span className="absolute inset-x-0 bottom-0 bg-black/50 py-1 text-[11px] font-bold text-white">{s}</span>
                  </button>
                ))}
              </div>
            </div>

            <Reveal>
              <h2 className="mb-3 text-2xl font-extrabold">About this hostel</h2>
              <p className="leading-relaxed text-muted">{h.blurb} Located in {h.area}, {h.city}, just <b className="text-ink">{h.uniKm} km from {h.uni}</b>.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[[GraduationCap, `${h.uniKm} km`, `to ${h.uni}`], [Users, `${h.reviewCount}`, "resident reviews"], [ShieldCheck, "48 hours", "photo guarantee"]].map(([I, a, b]) => {
                  const Icon = I as typeof Users;
                  return (
                    <div key={b as string} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand"><Icon size={20} /></span>
                      <div><p className="font-extrabold">{a as string}</p><p className="text-xs text-muted">{b as string}</p></div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal>
              <h2 className="mb-4 text-2xl font-extrabold">Facilities</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {h.facilities.map((f) => {
                  const I = FACILITY_ICON[f];
                  return <div key={f} className="flex items-center gap-2.5 rounded-2xl border border-line bg-surface px-3.5 py-3 text-sm font-semibold"><I size={17} className="text-brand" /> {f}</div>;
                })}
              </div>
              <p className="mt-3 text-sm text-muted">Mess: {h.mess.included ? "included in the monthly rent" : `optional, about ${pkr(h.mess.price)} per month`}.</p>
            </Reveal>

            <Reveal>
              <h2 className="mb-4 text-2xl font-extrabold">Rooms and prices</h2>
              <div className="overflow-hidden rounded-3xl border border-line bg-surface">
                <div className="hidden grid-cols-[1.2fr_1fr_1fr_1fr_0.8fr] gap-3 bg-surface-2 px-5 py-3 text-xs font-bold tracking-wider text-muted uppercase sm:grid">
                  <span>Room</span><span>Owner lists</span><span>Hostilify price</span><span>Deposit</span><span>Seats</span>
                </div>
                {h.rooms.map((r) => (
                  <div key={r.type} className="grid items-center gap-1 border-t border-line px-5 py-4 first:border-t-0 sm:grid-cols-[1.2fr_1fr_1fr_1fr_0.8fr] sm:gap-3">
                    <span className="font-extrabold">{r.type}</span>
                    <span className="text-muted line-through">{pkr(r.rent)}</span>
                    <span className="font-extrabold text-brand">{pkr(discounted(r.rent, h.discount))}</span>
                    <span className="text-sm">{pkr(discounted(r.security, h.discount))} <span className="text-muted">(refundable)</span></span>
                    <span className={cx("text-sm font-bold", r.seatsLeft <= 3 ? "text-danger" : "text-brand")}>{r.seatsLeft} left</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <h2 className="mb-4 text-2xl font-extrabold">House rules</h2>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {h.rules.map((r) => <li key={r} className="flex items-start gap-2.5 rounded-2xl bg-surface-2 px-4 py-3 text-sm font-medium"><ScrollText size={16} className="mt-0.5 shrink-0 text-brand" /> {r}</li>)}
              </ul>
            </Reveal>

            <Reveal>
              <div className="rounded-3xl border border-brand/30 bg-brand-50 p-6">
                <h3 className="flex items-center gap-2 text-lg font-extrabold"><ClipboardCheck className="text-brand" /> What Hostilify verified</h3>
                <ul className="mt-4 grid gap-2.5 text-sm font-semibold sm:grid-cols-2">
                  {["Owner identity and property papers", "Rooms photographed on site", "Fee and deposit proof", "Wi-Fi and backup power tested", "CCTV, guard and fire exit", "Re-checked every 6 months"].map((t) => <li key={t} className="flex items-center gap-2"><CheckCircle2 size={17} className="text-brand" /> {t}</li>)}
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <h2 className="mb-4 text-2xl font-extrabold">Reviews from verified residents</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {h.reviews.map((r) => (
                  <div key={r.name + r.when} className="rounded-3xl border border-line bg-surface p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-extrabold text-on-brand">{r.name[0]}</span><div><p className="text-sm font-bold">{r.name}</p><p className="text-xs text-muted">{r.uni} · {r.when}</p></div></div>
                      <Stars value={r.rating} size={13} />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{r.text}</p>
                    <p className="mt-3 flex items-center gap-1 text-xs font-bold text-brand"><BadgeCheck size={13} /> Confirmed resident</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* booking card */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[2rem] border border-line bg-surface p-6 shadow-glow">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-sm font-bold text-muted">Choose your seat</span>
                <Pill tone="accent">Save {h.discount}%</Pill>
              </div>
              <div className="mt-3 grid gap-2">
                {h.rooms.map((r) => (
                  <button key={r.type} onClick={() => setRoom(r.type)} className={cx("flex items-center justify-between rounded-2xl border-2 px-4 py-3 text-left transition", room === r.type ? "border-brand bg-brand-50" : "border-line hover:border-brand/50")}>
                    <div><p className="font-extrabold">{r.type}</p><p className="text-xs text-muted">{r.seatsLeft} seats left</p></div>
                    <div className="text-right"><p className="font-extrabold text-brand">{pkr(discounted(r.rent, h.discount))}</p><p className="text-xs text-muted line-through">{pkr(r.rent)}</p></div>
                  </button>
                ))}
              </div>

              <div className="mt-4">
                <span className="mb-2 block text-xs font-bold tracking-wider text-muted uppercase">Stay duration</span>
                <div className="grid grid-cols-4 gap-2">
                  {[3, 6, 9, 12].map((m) => <button key={m} onClick={() => setMonths(m)} className={cx("rounded-xl border py-2 text-sm font-bold transition", months === m ? "border-brand bg-brand text-on-brand" : "border-line hover:border-brand")}>{m} mo</button>)}
                </div>
              </div>

              <motion.dl key={room} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} className="mt-5 space-y-2.5 border-t border-dashed border-line pt-5 text-sm">
                <div className="flex justify-between"><dt className="text-muted">Monthly rent (listed)</dt><dd className="text-muted line-through">{pkr(sel.rent)}</dd></div>
                <div className="flex justify-between"><dt className="font-semibold">Monthly rent (Hostilify)</dt><dd className="font-bold">{pkr(rent)}</dd></div>
                <div className="flex justify-between"><dt className="font-semibold">Security deposit (refundable)</dt><dd className="font-bold">{pkr(sec)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Platform fee</dt><dd className="font-bold text-brand">Rs 0</dd></div>
                <div className="flex justify-between border-t border-line pt-3 text-base"><dt className="font-extrabold">Pay now (first month + deposit)</dt><dd className="font-extrabold text-brand">{pkr(rent + sec)}</dd></div>
              </motion.dl>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-accent-50 px-4 py-3 text-accent-ink">
                <span className="text-sm font-semibold">You save over {months} months</span>
                <span className="text-lg font-extrabold">{pkr(saveTotal)}</span>
              </div>
              <p className="mt-1.5 text-center text-xs text-muted">That includes {pkr(saveFirst)} off today's payment</p>

              <Btn size="lg" className="mt-5 w-full" href={`/book/${h.slug}?room=${encodeURIComponent(room)}&months=${months}`}>Book this seat</Btn>
              <ul className="mt-4 space-y-2 text-xs font-semibold text-muted">
                <li className="flex items-center gap-2"><MessageCircleOff size={14} className="text-brand" /> No need to talk to the owner</li>
                <li className="flex items-center gap-2"><ShieldCheck size={14} className="text-brand" /> Payment held until you check in</li>
                <li className="flex items-center gap-2"><Camera size={14} className="text-brand" /> Real-Photo Guarantee: 48 hours</li>
              </ul>
            </div>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="mt-20">
            <h2 className="mb-6 text-2xl font-extrabold">More verified hostels in {h.city}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{similar.map((x, i) => <HostelCard key={x.slug} hostel={x} index={i} />)}</div>
          </section>
        )}
      </Container>
    </div>
  );
}
