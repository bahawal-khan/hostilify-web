import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import type { ReactNode } from "react";
import { AppProvider, useApp } from "@/lib/store";

const wrapper = ({ children }: { children: ReactNode }) => <AppProvider>{children}</AppProvider>;

beforeEach(() => localStorage.clear());

describe("store", () => {
  it("student role gets the demo booking, logout returns to guest", () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    act(() => result.current.setRole("student"));
    expect(result.current.bookings.length).toBeGreaterThan(0);
    act(() => result.current.logout());
    expect(result.current.role).toBe("guest");
    expect(result.current.user).toBeNull();
  });

  it("advanceBooking never goes past step 4", () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    act(() => result.current.setRole("student"));
    const id = result.current.bookings[0].id;
    for (let i = 0; i < 8; i++) act(() => result.current.advanceBooking(id));
    expect(result.current.bookings[0].step).toBe(4);
  });

  it("toggleSave adds and removes", () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    act(() => result.current.toggleSave("x"));
    expect(result.current.saved).toContain("x");
    act(() => result.current.toggleSave("x"));
    expect(result.current.saved).not.toContain("x");
  });

  it("compare holds at most 3", () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    for (const s of ["a", "b", "c", "d"]) act(() => result.current.toggleCompare(s));
    expect(result.current.compare).toEqual(["a", "b", "c"]);
    act(() => result.current.clearCompare());
    expect(result.current.compare).toEqual([]);
  });

  it("theme toggle sets the dark class", () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    act(() => result.current.toggleTheme());
    expect(document.documentElement.classList.contains("dark")).toBe(result.current.theme === "dark");
  });
});
