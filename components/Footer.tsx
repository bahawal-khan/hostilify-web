"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BadgeCheck, CheckCircle2, Mail, MapPin, Phone, Send, ShieldCheck } from "lucide-react";
import { Container, Logo } from "./ui";
import { BRAND } from "@/lib/brand";
import { PAY_METHODS } from "@/lib/data";

const cols = [
  {
    title: "Platform",
    links: [
      ["Browse hostels", "/hostels"],
      ["How it works", "/how-it-works"],
      ["Why Hostilify", "/why-hostilify"],
      ["Compare hostels", "/compare"],
      ["My bookings", "/dashboard"],
    ],
  },
  {
    title: "Cities",
    links: [
      ["Hostels in Lahore", "/hostels?city=Lahore"],
      ["Hostels in Islamabad", "/hostels?city=Islamabad"],
      ["Hostels in Karachi", "/hostels?city=Karachi"],
    ],
  },
  {
    title: "For owners",
    links: [
      ["Why list with us", "/owners"],
      ["List your hostel", "/owners/list"],
      ["Owner dashboard", "/owner"],
      ["Pricing & commission", "/business-model"],
    ],
  },
  {
    title: "Company",
    links: [
      ["Business model", "/business-model"],
      ["Admin console (demo)", "/admin"],
      ["Log in", "/auth?mode=login"],
      ["Sign up", "/auth?mode=register"],
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line bg-surface">
      <div className="absolute -top-32 left-1/2 h-64 w-[60rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />
      <Container className="relative py-14">
        <div className="mb-12 grid gap-6 rounded-3xl bg-gradient-to-br from-[#0b7a5c] to-[#064e3b] p-7 text-white sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h3 className="text-2xl font-extrabold sm:text-3xl">Moving to a new city? Get the verified list before you travel.</h3>
            <p className="mt-2 text-white/75">One email with fresh verified hostels, discounts and move-in tips. No spam.</p>
          </div>
          {done ? (
            <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 text-sm font-semibold">
              <CheckCircle2 className="text-accent" /> Thanks! We'll send the Lahore, Islamabad and Karachi lists to {email || "your inbox"}.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
              }}
              className="flex flex-col gap-2 sm:flex-row"
            >
              <label className="relative flex-1">
                <span className="sr-only">Email address</span>
                <Mail size={17} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-white/60" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@student.pk"
                  className="h-12 w-full rounded-xl border border-white/20 bg-white/10 pr-3 pl-10 text-white outline-none placeholder:text-white/50 focus:border-white/60"
                />
              </label>
              <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-5 font-bold text-[#2b1a00] transition hover:brightness-105 active:scale-[0.97]">
                Subscribe <Send size={16} />
              </button>
            </form>
          )}
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.4fr_2.6fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{BRAND.tagline} A verified hostel-finding platform built for students who are new to a city.</p>
            <ul className="mt-5 space-y-2.5 text-sm text-muted">
              <li className="flex items-center gap-2.5">
                <MapPin size={16} className="text-brand" /> Lahore · Islamabad · Karachi, Pakistan
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-brand" /> {BRAND.phone} (WhatsApp support)
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-brand" /> {BRAND.email}
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Facebook", "Instagram", "TikTok", "LinkedIn", "WhatsApp"].map((s) => (
                <span key={s} className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-brand hover:text-brand">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {cols.map((c) => (
              <div key={c.title}>
                <h4 className="mb-4 text-sm font-extrabold">{c.title}</h4>
                <ul className="space-y-2.5">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="group inline-flex items-center gap-1 text-sm text-muted transition hover:text-brand">
                        {label}
                        <ArrowRight size={12} className="-translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 border-t border-line pt-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="mb-2.5 text-xs font-bold tracking-wider text-muted uppercase">We accept</p>
            <div className="flex flex-wrap gap-2">
              {PAY_METHODS.map((m) => (
                <span key={m.id} className="rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 text-xs font-bold">
                  {m.name.split(" (")[0].replace("Pay at check-in", "Cash at check-in")}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-muted">
            <span className="flex items-center gap-1.5">
              <BadgeCheck size={16} className="text-brand" /> Verified listings
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={16} className="text-brand" /> Payment held until check-in
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {BRAND.name}. Student venture prototype for {BRAND.course}, {BRAND.university}. Listings, photos, reviews and prices are sample data.
          </p>
          <div className="flex gap-4 font-semibold">
            <Link href="/business-model" className="hover:text-brand">
              Terms
            </Link>
            <Link href="/business-model" className="hover:text-brand">
              Privacy
            </Link>
            <Link href="/why-hostilify" className="hover:text-brand">
              Refund policy
            </Link>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted">
          Team: {BRAND.team.map((t) => t.name).join(" · ")} — Submitted to {BRAND.teacher}
        </p>
      </Container>
    </footer>
  );
}
