"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { BadgeCheck, LayoutGrid, Map as MapIcon, MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { HostelCard, FACILITY_ICON } from "./HostelCard";
import { HostelArt } from "./HostelArt";
import { Btn, Container, Stars, cx } from "./ui";
import { CITIES, FACILITY_LIST, HOSTELS, UNIVERSITIES, discounted, minRent, pkr, totalSeats, type City, type Hostel, type RoomType } from "@/lib/data";
import { useApp } from "@/lib/store";

type Sort = "recommended" | "price" | "rating" | "distance" | "discount";

function CityMap({ items, active, onPick }: { items: Hostel[]; active: string | null; onPick: (slug: string | null) => void }) {
  return (
    <div className="relative h-full min-h-[420px] overflow-hidden rounded-3xl border border-line bg-[#e4efe9] dark:bg-[#0f2420]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <rect width="100" height="100" className="fill-[#e4efe9] dark:fill-[#0f2420]" />
        <path d="M0 78 C 25 70, 40 88, 100 74 L100 100 L0 100Z" className="fill-[#bfe0ec] dark:fill-[#12394a]" opacity=".7" />
        <g className="stroke-white dark:stroke-[#1d3a33]" fill="none" strokeLinecap="round">
          <path d="M-5 30 C 30 25, 60 45, 105 28" strokeWidth="2.4" />
          <path d="M20 -5 C 30 30, 45 60, 40 105" strokeWidth="2.4" />
          <path d="M70 -5 C 62 30, 80 60, 72 105" strokeWidth="2" />
          <path d="M-5 58 C 40 52, 70 66, 105 55" strokeWidth="1.8" />
          <path d="M45 10 C 55 30, 50 50, 60 90" strokeWidth="1.2" />
          <path d="M5 90 C 30 70, 60 78, 95 92" strokeWidth="1.2" />
        </g>
        {[[18, 18, 9, 7], [50, 18, 10, 8], [82, 12, 10, 9], [82, 45, 9, 8], [28, 48, 8, 7], [55, 62, 9, 7]].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx="1.5" className="fill-[#cfe6db] dark:fill-[#15332d]" />
        ))}
      </svg>
      <div className="absolute top-3 left-3 rounded-xl bg-surface/90 px-3 py-1.5 text-xs font-bold shadow backdrop-blur">Stylised map · pins show verified hostels</div>

      {items.map((h) => {
        const on = active === h.slug;
        return (
          <button
            key={h.slug}
            onClick={() => onPick(on ? null : h.slug)}
            style={{ left: `${h.map.x}%`, top: `${h.map.y}%` }}
            className={cx("absolute -translate-x-1/2 -translate-y-full transition-transform hover:z-20 hover:scale-110", on && "z-20 scale-110")}
            aria-label={h.name}
          >
            <span className={cx("flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-extrabold whitespace-nowrap shadow-lg", on ? "bg-ink text-bg" : "bg-brand text-on-brand")}>
              <BadgeCheck size={12} /> {pkr(discounted(minRent(h), h.discount)).replace("Rs ", "")}
            </span>
            <span className={cx("mx-auto -mt-0.5 block h-2 w-2 rotate-45", on ? "bg-ink" : "bg-brand")} />
            {on && <span className="absolute -bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-brand/40 animate-ping" />}
          </button>
        );
      })}

      <AnimatePresence>
        {active && (() => {
          const h = items.find((x) => x.slug === active);
          if (!h) return null;
          return (
            <motion.div key={h.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="absolute inset-x-3 bottom-3 z-30 flex gap-3 rounded-2xl border border-line bg-surface p-3 shadow-glow sm:inset-x-auto sm:right-3 sm:w-80">
              <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl"><HostelArt slug={h.slug} palette={h.palette} className="h-full w-full" /></div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-extrabold">{h.name}</p>
                <p className="text-xs text-muted">{h.area} · {h.uniKm} km to {h.uni}</p>
                <div className="mt-1 flex items-center justify-between">
                  <span className="font-extrabold text-brand">{pkr(discounted(minRent(h), h.discount))}</span>
                  <Link href={`/hostels/${h.slug}`} className="text-xs font-bold text-brand underline">View</Link>
                </div>
              </div>
              <button onClick={() => onPick(null)} aria-label="Close" className="absolute top-1.5 right-1.5 text-muted"><X size={14} /></button>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}

export function Browse() {
  const sp = useSearchParams();
  const { city: globalCity, setCity: setGlobalCity } = useApp();
  const [city, setCity] = useState<City | "All">((sp.get("city") as City) || "All");
  const [uni, setUni] = useState(sp.get("uni") || "");
  const [budget, setBudget] = useState(Number(sp.get("budget")) || 45000);
  const [gender, setGender] = useState<"All" | "Boys" | "Girls">("All");
  const [room, setRoom] = useState<RoomType | "Any">("Any");
  const [fac, setFac] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("recommended");
  const [view, setView] = useState<"grid" | "map">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (city !== "All" && city !== globalCity) setGlobalCity(city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city]);

  const list = useMemo(() => {
    let r = HOSTELS.filter((h) => {
      if (city !== "All" && h.city !== city) return false;
      if (uni && h.uni !== uni) return false;
      if (gender !== "All" && h.gender !== gender) return false;
      const rooms = room === "Any" ? h.rooms : h.rooms.filter((x) => x.type === room);
      if (rooms.length === 0) return false;
      if (Math.min(...rooms.map((x) => discounted(x.rent, h.discount))) > budget) return false;
      if (fac.some((f) => !h.facilities.includes(f))) return false;
      if (q && !`${h.name} ${h.area} ${h.uni}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    r = [...r].sort((a, b) => {
      if (sort === "price") return minRent(a) * (1 - a.discount / 100) - minRent(b) * (1 - b.discount / 100);
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "distance") return a.uniKm - b.uniKm;
      if (sort === "discount") return b.discount - a.discount;
      return Number(!!b.featured) - Number(!!a.featured) || b.rating - a.rating;
    });
    return r;
  }, [city, uni, budget, gender, room, fac, q, sort]);

  const reset = () => {
    setCity("All"); setUni(""); setBudget(45000); setGender("All"); setRoom("Any"); setFac([]); setQ("");
  };

  const chip = (on: boolean) => cx("rounded-xl border px-3 py-2 text-sm font-semibold transition", on ? "border-brand bg-brand text-on-brand" : "border-line bg-surface hover:border-brand");
  const label = "mb-2 block text-xs font-bold tracking-wider text-muted uppercase";

  const filters = (
    <div className="space-y-6">
      <div>
        <span className={label}>City</span>
        <div className="flex flex-wrap gap-2">
          {(["All", ...CITIES] as const).map((c) => (
            <button key={c} className={chip(city === c)} onClick={() => { setCity(c); setUni(""); }}>{c}</button>
          ))}
        </div>
      </div>
      <div>
        <span className={label}>University</span>
        <select value={uni} onChange={(e) => setUni(e.target.value)} className="h-11 w-full rounded-xl border border-line bg-surface px-3 text-sm font-semibold outline-none focus:border-brand">
          <option value="">Any university</option>
          {(city === "All" ? CITIES : [city]).map((c) => (
            <optgroup key={c} label={c}>{UNIVERSITIES[c].map((u) => <option key={u}>{u}</option>)}</optgroup>
          ))}
        </select>
      </div>
      <div>
        <span className={label}>Hostel for</span>
        <div className="flex gap-2">{(["All", "Boys", "Girls"] as const).map((g) => <button key={g} className={cx(chip(gender === g), "flex-1")} onClick={() => setGender(g)}>{g}</button>)}</div>
      </div>
      <div>
        <span className={label}>Room type</span>
        <div className="flex flex-wrap gap-2">{(["Any", "Single", "Double", "Triple", "Dorm (4+)"] as const).map((r) => <button key={r} className={chip(room === r)} onClick={() => setRoom(r)}>{r}</button>)}</div>
      </div>
      <div>
        <div className="mb-2 flex justify-between"><span className="text-xs font-bold tracking-wider text-muted uppercase">Max budget / month</span><b className="text-sm text-brand">{pkr(budget)}</b></div>
        <input type="range" min={8000} max={45000} step={500} value={budget} onChange={(e) => setBudget(+e.target.value)} className="h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-100 accent-[var(--brand)]" aria-label="Maximum budget" />
        <p className="mt-1.5 text-xs text-muted">After your Hostilify discount</p>
      </div>
      <div>
        <span className={label}>Facilities</span>
        <div className="flex flex-wrap gap-2">
          {FACILITY_LIST.map((f) => {
            const I = FACILITY_ICON[f];
            const on = fac.includes(f);
            return (
              <button key={f} onClick={() => setFac(on ? fac.filter((x) => x !== f) : [...fac, f])} className={cx(chip(on), "inline-flex items-center gap-1.5 !px-2.5 !py-1.5 !text-xs")}>
                <I size={13} /> {f}
              </button>
            );
          })}
        </div>
      </div>
      <Btn variant="outline" className="w-full" onClick={reset}>Reset filters</Btn>
    </div>
  );

  return (
    <Container className="pb-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search hostels</span>
          <Search size={18} className="absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by hostel, area or university…" className="h-12 w-full rounded-2xl border border-line bg-surface pr-4 pl-11 text-sm font-medium outline-none focus:border-brand focus:ring-4 focus:ring-brand/15" />
        </label>
        <div className="flex flex-wrap gap-2">
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-12 min-w-[9rem] flex-1 rounded-2xl border border-line bg-surface px-3 text-sm font-semibold outline-none focus:border-brand sm:flex-none" aria-label="Sort">
            <option value="recommended">Recommended</option>
            <option value="price">Price: low to high</option>
            <option value="rating">Top rated</option>
            <option value="distance">Nearest to university</option>
            <option value="discount">Biggest discount</option>
          </select>
          <div className="flex rounded-2xl border border-line bg-surface p-1">
            {([["grid", LayoutGrid, "Grid"], ["map", MapIcon, "Map"]] as const).map(([v, I, l]) => (
              <button key={v} onClick={() => setView(v)} className={cx("flex items-center gap-1.5 rounded-xl px-3.5 text-sm font-bold transition", view === v ? "bg-brand text-on-brand" : "text-muted")}>
                <I size={16} /> <span className="hidden sm:inline">{l}</span>
              </button>
            ))}
          </div>
          <button onClick={() => setFiltersOpen(true)} className="flex h-12 items-center gap-2 rounded-2xl border border-line bg-surface px-4 text-sm font-bold lg:hidden"><SlidersHorizontal size={16} /> Filters</button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[290px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-3xl border border-line bg-surface p-5 shadow-card">{filters}</div>
        </aside>

        <div>
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-muted">
            <MapPin size={15} className="text-brand" /> {list.length} verified {list.length === 1 ? "hostel" : "hostels"} {city !== "All" && <>in {city}</>}
          </p>

          {list.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-line bg-surface p-12 text-center">
              <p className="text-xl font-extrabold">No hostels match these filters</p>
              <p className="mt-2 text-muted">Try a higher budget or fewer facilities.</p>
              <Btn className="mt-5" onClick={reset}>Reset filters</Btn>
            </div>
          ) : view === "grid" ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((h, i) => <HostelCard key={h.slug} hostel={h} index={i} />)}
            </div>
          ) : (
            <div className="grid gap-5 xl:grid-cols-[340px_1fr]">
              <div className="order-2 max-h-[640px] space-y-3 overflow-y-auto pr-1 xl:order-1">
                {list.map((h) => (
                  <button key={h.slug} onMouseEnter={() => setActive(h.slug)} onClick={() => setActive(h.slug)} className={cx("flex w-full gap-3 rounded-2xl border bg-surface p-3 text-left transition", active === h.slug ? "border-brand shadow-card" : "border-line")}>
                    <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl"><HostelArt slug={h.slug} palette={h.palette} className="h-full w-full" /></div>
                    <div className="min-w-0">
                      <p className="truncate font-extrabold">{h.name}</p>
                      <p className="text-xs text-muted">{h.area}, {h.city}</p>
                      <div className="mt-1 flex items-center gap-2"><Stars value={h.rating} size={11} /><span className="text-xs font-bold">{h.rating}</span></div>
                      <p className="mt-1 text-sm font-extrabold text-brand">{pkr(discounted(minRent(h), h.discount))} <span className="text-xs font-semibold text-muted">· {totalSeats(h)} seats</span></p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="order-1 h-[480px] xl:order-2 xl:h-[640px]"><CityMap items={list} active={active} onPick={setActive} /></div>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/50" onClick={() => setFiltersOpen(false)} />
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 32, stiffness: 320 }} className="fixed inset-x-0 bottom-0 z-50 max-h-[88vh] overflow-y-auto rounded-t-3xl bg-surface p-5 pb-8">
              <div className="mb-4 flex items-center justify-between"><h3 className="text-xl font-extrabold">Filters</h3><button onClick={() => setFiltersOpen(false)} aria-label="Close filters"><X /></button></div>
              {filters}
              <Btn className="mt-5 w-full" onClick={() => setFiltersOpen(false)}>Show {list.length} hostels</Btn>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </Container>
  );
}
