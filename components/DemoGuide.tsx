"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Play, RotateCcw, Scale, X, Presentation } from "lucide-react";
import { cx } from "./ui";
import { useApp, type Role } from "@/lib/store";

const FIRST = "green-nest-boys-raiwind-road";

const STEPS: { title: string; say: string; href: string; role?: Exclude<Role, "guest"> | "guest"; match: (p: string) => boolean }[] = [
  { title: "The problem and the promise", say: "A student arrives in a new city with no trusted source. Brokers, fake photos, changing prices. Hostilify verifies everything and the student never talks to the owner.", href: "/", role: "guest", match: (p) => p === "/" },
  { title: "Search and compare", say: "Filter by city, university, budget and facilities. Every card shows verified photos, the Hostilify discount and live seats.", href: "/hostels", role: "guest", match: (p) => p === "/hostels" || p === "/compare" },
  { title: "Hostel detail page", say: "Dated photos, a full price breakdown with the discount, rules, verified reviews, and the Real-Photo Guarantee.", href: `/hostels/${FIRST}`, role: "guest", match: (p) => p.startsWith("/hostels/") },
  { title: "Register, fill one form, pay", say: "Register, choose a seat, pay with NayaPay, JazzCash, Easypaisa, card, bank or cash token. Hostilify does the rest.", href: `/book/${FIRST}`, role: "student", match: (p) => p.startsWith("/book") || p.startsWith("/auth") },
  { title: "Student dashboard", say: "Live booking tracker, move-in pass, agreement, support chat and savings summary.", href: "/dashboard", role: "student", match: (p) => p === "/dashboard" },
  { title: "Owner dashboard", say: "Owners get pre-paid tenants, payouts after check-in, and an occupancy view. No broker, no chasing rent.", href: "/owner", role: "owner", match: (p) => p === "/owner" || p.startsWith("/owners") },
  { title: "Admin console", say: "Our team approves field verifications, tracks revenue streams and handles disputes.", href: "/admin", role: "admin", match: (p) => p === "/admin" },
  { title: "Business model", say: "Revenue: subscriptions, commission, featured listings, partner ads. Plus costs, marketing and the revenue simulator.", href: "/business-model", role: "guest", match: (p) => p === "/business-model" },
];

export function DemoGuide() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { loginDemo, logout, role } = useApp();
  const current = STEPS.findIndex((s) => s.match(pathname));

  const go = (i: number) => {
    const s = STEPS[i];
    if (s.role === "guest") {
      if (role !== "guest") logout();
    } else if (s.role) {
      loginDemo(s.role);
    }
    router.push(s.href);
  };

  const reset = () => {
    try {
      localStorage.removeItem("hostilify-state-v1");
    } catch {
      /* ignore */
    }
    window.location.href = "/";
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 bottom-16 flex max-h-[min(78vh,640px)] w-[min(92vw,400px)] flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-glow"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-[#0b7a5c] to-[#075e46] px-5 py-4 text-white">
              <div>
                <p className="text-xs font-bold tracking-wider text-white/70 uppercase">Presenter mode</p>
                <h3 className="text-lg font-extrabold">Demo guide</h3>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close demo guide" className="grid h-9 w-9 place-items-center rounded-xl bg-white/15 hover:bg-white/25">
                <X size={18} />
              </button>
            </div>

            <ol className="flex-1 overflow-y-auto p-3">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <button onClick={() => go(i)} className={cx("flex w-full gap-3 rounded-2xl p-3 text-left transition", i === current ? "bg-brand-50 ring-1 ring-brand/40" : "hover:bg-surface-2")}>
                    <span className={cx("grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-extrabold", i === current ? "bg-brand text-on-brand" : "bg-surface-2 text-muted")}>{i + 1}</span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold">{s.title}</span>
                      {i === current && <span className="mt-1 block text-[13px] leading-snug text-muted">{s.say}</span>}
                    </span>
                    <ArrowRight size={15} className="mt-1 ml-auto shrink-0 text-muted" />
                  </button>
                </li>
              ))}
            </ol>

            <div className="flex items-center justify-between gap-2 border-t border-line p-3">
              <button onClick={reset} className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-muted hover:bg-surface-2">
                <RotateCcw size={14} /> Reset demo data
              </button>
              <button onClick={() => go(Math.min(STEPS.length - 1, (current < 0 ? -1 : current) + 1))} className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-xs font-bold text-on-brand">
                {current < 0 ? "Start tour" : "Next step"} <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        className="flex h-14 items-center gap-2.5 rounded-full bg-ink px-5 font-bold text-bg shadow-glow transition active:scale-95 [&:hover]:brightness-110"
        aria-label="Open demo guide"
      >
        <span className="relative grid h-7 w-7 place-items-center rounded-full bg-accent text-[#2b1a00]">
          <Play size={13} className="ml-0.5 fill-current" />
          <span className="absolute inset-0 rounded-full animate-pulse-ring" />
        </span>
        <span className="hidden sm:inline">Demo guide</span>
        <Presentation size={16} className="sm:hidden" />
      </button>
    </div>
  );
}

export function CompareBar() {
  const { compare, clearCompare } = useApp();
  return (
    <AnimatePresence>
      {compare.length > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          className="fixed bottom-4 left-4 z-40 flex max-w-[calc(100vw-6.5rem)] items-center gap-3 rounded-2xl border border-line bg-surface p-3 pl-4 shadow-glow sm:bottom-6 sm:left-1/2 sm:max-w-none sm:-translate-x-1/2"
        >
          <Scale size={18} className="text-brand" />
          <span className="text-sm font-bold">{compare.length} selected</span>
          <span className="hidden text-xs text-muted sm:inline">(max 3)</span>
          <Link href={`/compare?ids=${compare.join(",")}`} className="rounded-xl bg-brand px-4 py-2 text-sm font-bold text-on-brand">
            Compare
          </Link>
          <button onClick={clearCompare} aria-label="Clear comparison" className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-surface-2">
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
