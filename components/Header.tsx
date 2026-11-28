"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, LayoutDashboard, LogOut, MapPin, Menu, Moon, Presentation, ShieldCheck, Sun, UserRound, Building2, X } from "lucide-react";
import { Btn, Logo, cx } from "./ui";
import { useApp, type Role } from "@/lib/store";
import { CITIES } from "@/lib/data";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/hostels", label: "Browse Hostels" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/why-hostilify", label: "Why Hostilify" },
  { href: "/owners", label: "For Owners" },
  { href: "/business-model", label: "Business Model" },
];

const ROLE_META: Record<Role, { label: string; icon: typeof UserRound; href: string }> = {
  guest: { label: "Visitor", icon: UserRound, href: "/" },
  student: { label: "Student", icon: UserRound, href: "/dashboard" },
  owner: { label: "Hostel Owner", icon: Building2, href: "/owner" },
  admin: { label: "Hostilify Admin", icon: ShieldCheck, href: "/admin" },
};

function useOutside(close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [close]);
  return ref;
}

function Dropdown({ trigger, children, align = "right" }: { trigger: (open: boolean) => React.ReactNode; children: (close: () => void) => React.ReactNode; align?: "left" | "right" }) {
  const [open, setOpen] = useState(false);
  const ref = useOutside(() => setOpen(false));
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="outline-none">
        {trigger(open)}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className={cx("absolute top-[calc(100%+10px)] z-50 min-w-56 rounded-2xl border border-line bg-surface p-1.5 shadow-card", align === "right" ? "right-0" : "left-0")}
          >
            {children(() => setOpen(false))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const itemCls = "flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium hover:bg-surface-2";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { city, setCity, theme, toggleTheme, role, user, setRole, loginDemo, logout } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setDrawer(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  const Role = ROLE_META[role];

  const switchRole = (r: Role) => {
    if (r === "guest") {
      logout();
      router.push("/");
    } else {
      if (!user || role === "guest") loginDemo(r);
      else setRole(r);
      router.push(ROLE_META[r].href);
    }
  };

  return (
    <>
      <header className={cx("fixed inset-x-0 top-0 z-40 transition-all duration-300", scrolled ? "py-2" : "py-4")}>
        <div className={cx("mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl px-3 py-2 transition-all duration-300 sm:px-4 lg:mx-auto", scrolled ? "glass mx-3 shadow-card sm:mx-4 xl:mx-auto" : "mx-3 bg-transparent sm:mx-4 xl:mx-auto")}>
          <Logo />

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
            {NAV.map((n) => {
              const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
              return (
                <Link key={n.href} href={n.href} className={cx("relative whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition-colors", active ? "text-brand" : "text-muted hover:text-ink")}>
                  {n.label}
                  {active && <motion.span layoutId="nav-pill" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand" />}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="hidden md:block">
              <Dropdown
                trigger={(o) => (
                  <span className="flex h-10 items-center gap-1.5 rounded-xl border border-line bg-surface px-3 text-sm font-semibold hover:border-brand">
                    <MapPin size={15} className="text-brand" />
                    {city}
                    <ChevronDown size={14} className={cx("transition-transform", o && "rotate-180")} />
                  </span>
                )}
              >
                {(close) =>
                  CITIES.map((c) => (
                    <button
                      key={c}
                      className={itemCls}
                      onClick={() => {
                        setCity(c);
                        close();
                      }}
                    >
                      <MapPin size={15} className="text-brand" />
                      {c}
                      {c === city && <Check size={15} className="ml-auto text-brand" />}
                    </button>
                  ))
                }
              </Dropdown>
            </div>

            <button onClick={toggleTheme} aria-label="Toggle theme" className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface hover:border-brand">
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <div className="hidden lg:block">
              <Dropdown
                trigger={() => (
                  <span className="flex h-10 items-center gap-2 whitespace-nowrap rounded-xl bg-accent-50 px-3 text-sm font-bold text-accent-ink ring-1 ring-accent/40 hover:ring-accent">
                    <Presentation size={15} />
                    <span className="hidden 2xl:inline">Demo view:</span> {Role.label}
                    <ChevronDown size={14} />
                  </span>
                )}
              >
                {(close) => (
                  <>
                    <p className="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-muted">Switch view for the presentation</p>
                    {(["guest", "student", "owner", "admin"] as Role[]).map((r) => {
                      const M = ROLE_META[r];
                      return (
                        <button
                          key={r}
                          className={itemCls}
                          onClick={() => {
                            switchRole(r);
                            close();
                          }}
                        >
                          <M.icon size={16} className="text-brand" />
                          {M.label}
                          {r === role && <Check size={15} className="ml-auto text-brand" />}
                        </button>
                      );
                    })}
                  </>
                )}
              </Dropdown>
            </div>

            {role === "guest" ? (
              <div className="hidden items-center gap-1.5 sm:flex">
                <Btn variant="ghost" size="sm" href="/auth?mode=login">
                  Log in
                </Btn>
                <Btn size="sm" href="/auth?mode=register">
                  Sign up
                </Btn>
              </div>
            ) : (
              <Dropdown
                trigger={() => (
                  <span className="flex h-10 items-center gap-2 rounded-xl border border-line bg-surface pr-3 pl-1.5 hover:border-brand">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand text-xs font-extrabold text-on-brand">{user?.name?.[0] ?? "U"}</span>
                    <span className="hidden text-sm font-semibold sm:block">{user?.name?.split(" ")[0]}</span>
                    <ChevronDown size={14} />
                  </span>
                )}
              >
                {(close) => (
                  <>
                    <div className="px-3 py-2">
                      <p className="text-sm font-bold">{user?.name}</p>
                      <p className="text-xs text-muted">{user?.email}</p>
                    </div>
                    <Link href={Role.href} onClick={close} className={itemCls}>
                      <LayoutDashboard size={16} className="text-brand" /> My dashboard
                    </Link>
                    <button
                      className={itemCls}
                      onClick={() => {
                        logout();
                        close();
                        router.push("/");
                      }}
                    >
                      <LogOut size={16} className="text-danger" /> Log out
                    </button>
                  </>
                )}
              </Dropdown>
            )}

            <button onClick={() => setDrawer(true)} className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface xl:hidden" aria-label="Open menu">
              <Menu size={19} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawer && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" onClick={() => setDrawer(false)} />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-surface p-5 shadow-2xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <Logo />
                <button onClick={() => setDrawer(false)} className="grid h-10 w-10 place-items-center rounded-xl border border-line" aria-label="Close menu">
                  <X size={18} />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {NAV.map((n, i) => (
                  <motion.div key={n.href} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                    <Link href={n.href} className={cx("block rounded-xl px-4 py-3 text-base font-semibold", pathname === n.href ? "bg-brand-50 text-brand" : "hover:bg-surface-2")}>
                      {n.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <p className="mt-6 mb-2 text-[11px] font-bold uppercase tracking-wider text-muted">City</p>
              <div className="flex gap-2">
                {CITIES.map((c) => (
                  <button key={c} onClick={() => setCity(c)} className={cx("flex-1 rounded-xl border px-2 py-2.5 text-sm font-semibold", c === city ? "border-brand bg-brand-50 text-brand" : "border-line")}>
                    {c}
                  </button>
                ))}
              </div>

              <p className="mt-6 mb-2 text-[11px] font-bold uppercase tracking-wider text-muted">Demo view</p>
              <div className="grid grid-cols-2 gap-2">
                {(["guest", "student", "owner", "admin"] as Role[]).map((r) => (
                  <button key={r} onClick={() => switchRole(r)} className={cx("rounded-xl border px-3 py-2.5 text-sm font-semibold", r === role ? "border-accent bg-accent-50 text-accent-ink" : "border-line")}>
                    {ROLE_META[r].label}
                  </button>
                ))}
              </div>

              {role === "guest" && (
                <div className="mt-auto flex gap-2 pt-8">
                  <Btn variant="outline" className="flex-1" href="/auth?mode=login">
                    Log in
                  </Btn>
                  <Btn className="flex-1" href="/auth?mode=register">
                    Sign up
                  </Btn>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
