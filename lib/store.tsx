"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { City, RoomType } from "./data";

export type Role = "guest" | "student" | "owner" | "admin";

export interface User {
  name: string;
  email: string;
  phone: string;
  university: string;
  city: City;
}

export interface Booking {
  id: string;
  slug: string;
  hostelName: string;
  city: City;
  area: string;
  room: RoomType;
  months: number;
  moveIn: string;
  payMethod: string;
  listedRent: number;
  rent: number; // discounted monthly rent
  security: number; // discounted security
  discountPct: number;
  paidNow: number;
  payAtCheckin: number;
  step: number; // 0 booked, 1 verified w/ owner, 2 agreement, 3 moved in, 4 payout released
  createdAt: string;
}

interface Persisted {
  role: Role;
  user: User | null;
  bookings: Booking[];
  saved: string[];
  city: City;
}

interface Store extends Persisted {
  ready: boolean;
  theme: "light" | "dark";
  compare: string[];
  toggleTheme: () => void;
  setCity: (c: City) => void;
  setRole: (r: Role) => void;
  login: (u: User, role: Role) => void;
  loginDemo: (role: Exclude<Role, "guest">) => void;
  logout: () => void;
  addBooking: (b: Booking) => void;
  advanceBooking: (id: string) => void;
  toggleSave: (slug: string) => void;
  toggleCompare: (slug: string) => void;
  clearCompare: () => void;
}

const DEMO_USERS: Record<Exclude<Role, "guest">, User> = {
  student: { name: "Ayesha Khan", email: "ayesha.khan@student.pk", phone: "0300 1234567", university: "University of Lahore", city: "Lahore" },
  owner: { name: "Tariq Mehmood", email: "tariq@greennest.pk", phone: "0321 7654321", university: "—", city: "Lahore" },
  admin: { name: "Hostilify Admin", email: "admin@hostilify.pk", phone: "0300 0000000", university: "—", city: "Lahore" },
};

export const DEMO_BOOKING: Booking = {
  id: "HSL-2048",
  slug: "green-nest-boys-raiwind-road",
  hostelName: "Green Nest Boys Hostel",
  city: "Lahore",
  area: "Raiwind Road",
  room: "Double",
  months: 6,
  moveIn: "2026-12-01",
  payMethod: "nayapay",
  listedRent: 17500,
  rent: 15400,
  security: 15400,
  discountPct: 12,
  paidNow: 30800,
  payAtCheckin: 0,
  step: 2,
  createdAt: "2026-11-24",
};

const Ctx = createContext<Store | null>(null);
const KEY = "hostilify-state-v1";
const THEME_KEY = "hostilify-theme";

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Persisted>({ role: "guest", user: null, bookings: [], saved: [], city: "Lahore" });
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [compare, setCompare] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState((s) => ({ ...s, ...JSON.parse(raw) }));
      const t = localStorage.getItem(THEME_KEY);
      if (t === "dark" || t === "light") setTheme(t);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state, ready]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  const setCity = useCallback((city: City) => setState((s) => ({ ...s, city })), []);
  const setRole = useCallback(
    (role: Role) =>
      setState((s) => {
        if (role === "guest") return { ...s, role, user: null };
        const user = s.user && s.role === role ? s.user : DEMO_USERS[role];
        const bookings = role === "student" && s.bookings.length === 0 ? [DEMO_BOOKING] : s.bookings;
        return { ...s, role, user, bookings };
      }),
    [],
  );
  const login = useCallback((user: User, role: Role) => setState((s) => ({ ...s, user, role, city: user.city })), []);
  const loginDemo = useCallback(
    (role: Exclude<Role, "guest">) =>
      setState((s) => ({
        ...s,
        role,
        user: DEMO_USERS[role],
        bookings: role === "student" && s.bookings.length === 0 ? [DEMO_BOOKING] : s.bookings,
      })),
    [],
  );
  const logout = useCallback(() => setState((s) => ({ ...s, role: "guest", user: null })), []);
  const addBooking = useCallback((b: Booking) => setState((s) => ({ ...s, bookings: [b, ...s.bookings] })), []);
  const advanceBooking = useCallback(
    (id: string) => setState((s) => ({ ...s, bookings: s.bookings.map((b) => (b.id === id ? { ...b, step: Math.min(4, b.step + 1) } : b)) })),
    [],
  );
  const toggleSave = useCallback(
    (slug: string) => setState((s) => ({ ...s, saved: s.saved.includes(slug) ? s.saved.filter((x) => x !== slug) : [...s.saved, slug] })),
    [],
  );
  const toggleCompare = useCallback(
    (slug: string) => setCompare((c) => (c.includes(slug) ? c.filter((x) => x !== slug) : c.length >= 3 ? c : [...c, slug])),
    [],
  );
  const clearCompare = useCallback(() => setCompare([]), []);

  const value = useMemo<Store>(
    () => ({ ...state, ready, theme, compare, toggleTheme, setCity, setRole, login, loginDemo, logout, addBooking, advanceBooking, toggleSave, toggleCompare, clearCompare }),
    [state, ready, theme, compare, toggleTheme, setCity, setRole, login, loginDemo, logout, addBooking, advanceBooking, toggleSave, toggleCompare, clearCompare],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be used inside AppProvider");
  return v;
}
