import { describe, it, expect } from "vitest";
import fs from "node:fs";
import { HOSTELS, getHostel, pkr, roundTo50, discounted, minRent, totalSeats, PAY_METHODS, CASH_TOKEN } from "@/lib/data";

describe("helpers", () => {
  it("pkr formats rupees", () => expect(pkr(15400)).toBe("Rs 15,400"));
  it("roundTo50", () => {
    expect(roundTo50(123)).toBe(100);
    expect(roundTo50(125)).toBe(150);
  });
  it("discounted applies percent then rounds", () => {
    expect(discounted(20000, 10)).toBe(18000);
    expect(discounted(17500, 12)).toBe(15400);
  });
  it("minRent and totalSeats", () => {
    const h = HOSTELS[0];
    expect(minRent(h)).toBe(Math.min(...h.rooms.map((r) => r.rent)));
    expect(totalSeats(h)).toBe(h.rooms.reduce((a, r) => a + r.seatsLeft, 0));
  });
});

describe("hostel data integrity", () => {
  it("has 12 hostels, 4 per city, unique slugs", () => {
    expect(HOSTELS).toHaveLength(12);
    expect(new Set(HOSTELS.map((h) => h.slug)).size).toBe(12);
    for (const c of ["Lahore", "Islamabad", "Karachi"]) expect(HOSTELS.filter((h) => h.city === c)).toHaveLength(4);
  });
  it("discount between 5 and 15 and prices positive", () => {
    for (const h of HOSTELS) {
      expect(h.discount).toBeGreaterThanOrEqual(5);
      expect(h.discount).toBeLessThanOrEqual(15);
      for (const r of h.rooms) {
        expect(r.rent).toBeGreaterThan(0);
        expect(r.security).toBeGreaterThan(0);
      }
    }
  });
  it("getHostel finds by slug", () => {
    expect(getHostel("green-nest-boys-raiwind-road")?.name).toBe("Green Nest Boys Hostel");
    expect(getHostel("nope")).toBeUndefined();
  });
  it("every hostel has its 4 photos", () => {
    for (const h of HOSTELS)
      for (const n of ["bedroom", "study", "lounge", "mess"])
        expect(fs.existsSync(`public/hostels/${h.slug}/${n}.jpg`), `${h.slug}/${n}.jpg`).toBe(true);
  });
  it("payment methods include cash, NayaPay and token is Rs 1,000", () => {
    const ids = PAY_METHODS.map((m) => m.id);
    expect(ids).toEqual(expect.arrayContaining(["nayapay", "jazzcash", "easypaisa", "card", "bank", "cash"]));
    expect(CASH_TOKEN).toBe(1000);
  });
});
