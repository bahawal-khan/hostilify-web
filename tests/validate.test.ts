import { describe, it, expect } from "vitest";
import { validateAccount } from "@/lib/validate";

const ok = { name: "Ayesha Khan", email: "a@b.pk", phone: "03001234567", university: "UOL", password: "secret1" };

describe("validateAccount", () => {
  it("accepts valid input", () => expect(validateAccount(ok)).toEqual({}));
  it("flags every bad field", () => {
    const e = validateAccount({ name: "A", email: "x", phone: "123", university: "", password: "12" });
    expect(Object.keys(e).sort()).toEqual(["email", "name", "password", "phone", "university"]);
  });
  it("accepts phone with spaces and dashes", () => {
    expect(validateAccount({ ...ok, phone: "0300-123 4567" })).toEqual({});
  });
});
