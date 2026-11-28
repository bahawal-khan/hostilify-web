"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BadgeCheck, Camera, Car, Droplets, Dumbbell, Flame, GraduationCap, Heart, Shirt, Snowflake, UtensilsCrossed, Video, Wifi, Zap, BookOpen, Scale, type LucideIcon } from "lucide-react";
import { HostelArt } from "./HostelArt";
import { Pill, Stars, TiltCard, cx } from "./ui";
import { discounted, minRent, pkr, totalSeats, type Hostel } from "@/lib/data";
import { useApp } from "@/lib/store";

export const FACILITY_ICON: Record<string, LucideIcon> = {
  "Wi-Fi": Wifi,
  Mess: UtensilsCrossed,
  Laundry: Shirt,
  "AC rooms": Snowflake,
  "Generator / UPS": Zap,
  CCTV: Video,
  "Hot water": Flame,
  "Study hall": BookOpen,
  Geyser: Flame,
  Parking: Car,
  Gym: Dumbbell,
  "Water filter": Droplets,
};

export function HostelCard({ hostel, index = 0 }: { hostel: Hostel; index?: number }) {
  const { saved, toggleSave, compare, toggleCompare } = useApp();
  const [scene, setScene] = useState(0);
  const [hover, setHover] = useState(false);
  const isSaved = saved.includes(hostel.slug);
  const isCompared = compare.includes(hostel.slug);
  const base = minRent(hostel);
  const now = discounted(base, hostel.discount);
  const seats = totalSeats(hostel);

  useEffect(() => {
    if (!hover) {
      setScene(0);
      return;
    }
    const t = setInterval(() => setScene((s) => (s + 1) % 4), 900);
    return () => clearInterval(t);
  }, [hover]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="h-full"
    >
      <TiltCard max={4} className="h-full">
        <div
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-card transition-shadow duration-300 hover:shadow-glow"
        >
          <div className="relative aspect-[16/11] overflow-hidden">
            <motion.div key={scene} initial={{ opacity: 0.4, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="absolute inset-0">
              <HostelArt slug={hostel.slug} palette={hostel.palette} scene={scene} className="h-full w-full" label={`${hostel.name} room preview`} />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
              <Pill className="bg-white/95 text-brand shadow">
                <BadgeCheck size={13} /> Verified
              </Pill>
              {hostel.featured && <Pill tone="accent" className="shadow">Featured</Pill>}
            </div>

            <button
              onClick={() => toggleSave(hostel.slug)}
              aria-label={isSaved ? "Remove from saved" : "Save hostel"}
              className="absolute top-3 right-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/95 shadow transition active:scale-90"
            >
              <Heart size={17} className={cx("transition", isSaved ? "fill-danger text-danger" : "text-slate-700")} />
            </button>

            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
              <Camera size={13} /> {hostel.photos} verified photos
            </div>
            <div className="absolute right-3 bottom-3 rounded-xl bg-accent px-2.5 py-1 text-xs font-extrabold text-[#2b1a00] shadow-lg">Save {hostel.discount}%</div>

            <div className="absolute bottom-0 left-0 flex w-full gap-1 px-3 pb-1.5">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={cx("h-0.5 flex-1 rounded-full transition-all", i === scene ? "bg-white" : "bg-white/35")} />
              ))}
            </div>
          </div>

          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <Link href={`/hostels/${hostel.slug}`} className="block after:absolute after:inset-0 after:z-0">
                  <h3 className="line-clamp-2 text-lg leading-snug font-extrabold">{hostel.name}</h3>
                </Link>
                <p className="mt-0.5 text-sm text-muted">
                  {hostel.area}, {hostel.city} · {hostel.gender}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <div className="flex items-center justify-end gap-1 text-sm font-extrabold">{hostel.rating.toFixed(1)}</div>
                <Stars value={hostel.rating} size={11} />
              </div>
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">
              <GraduationCap size={15} className="shrink-0 text-brand" />
              {hostel.uniKm} km from {hostel.uni}
            </p>

            <div className="mt-3 mb-5 flex flex-wrap gap-1.5">
              {hostel.facilities.slice(0, 4).map((f) => {
                const I = FACILITY_ICON[f] ?? Wifi;
                return (
                  <span key={f} className="inline-flex items-center gap-1 rounded-lg bg-surface-2 px-2 py-1 text-[11px] font-semibold text-muted">
                    <I size={12} /> {f}
                  </span>
                );
              })}
              {hostel.facilities.length > 4 && <span className="rounded-lg bg-surface-2 px-2 py-1 text-[11px] font-semibold text-muted">+{hostel.facilities.length - 4}</span>}
            </div>

            <div className="mt-auto flex items-end justify-between gap-3 border-t border-dashed border-line pt-4">
              <div>
                <p className="text-xs text-muted">From, per seat / month</p>
                <div className="flex flex-col">
                  <span className="text-xl font-extrabold whitespace-nowrap text-brand">{pkr(now)}</span>
                  <span className="text-xs whitespace-nowrap text-muted line-through">{pkr(base)}</span>
                </div>
              </div>
              <div className="relative z-10 flex flex-col items-end gap-2">
                <span className={cx("inline-flex items-center gap-1.5 text-xs font-bold", seats <= 4 ? "text-danger" : "text-brand")}>
                  <span className={cx("h-2 w-2 rounded-full", seats <= 4 ? "bg-danger" : "bg-brand", "animate-pulse-ring")} />
                  {seats} seats left
                </span>
                <button
                  onClick={() => toggleCompare(hostel.slug)}
                  className={cx("inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition", isCompared ? "border-brand bg-brand text-on-brand" : "border-line text-muted hover:border-brand hover:text-brand")}
                >
                  <Scale size={12} /> {isCompared ? "Added" : "Compare"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.article>
  );
}
