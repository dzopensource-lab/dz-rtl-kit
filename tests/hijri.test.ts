import { describe, it, expect } from "vitest";
import { toHijri, HIJRI_MONTHS } from "../src/core/hijri.js";

describe("HIJRI_MONTHS", () => {
  it("has 12 months", () => expect(HIJRI_MONTHS).toHaveLength(12));
  it("starts with Muharram", () => expect(HIJRI_MONTHS[0]).toBe("محرم"));
  it("has Ramadan at index 8", () => expect(HIJRI_MONTHS[8]).toBe("رمضان"));
});

describe("toHijri", () => {
  it("returns valid structure", () => {
    const h = toHijri(new Date("2025-03-01"));
    expect(h.year).toBeGreaterThan(1400);
    expect(h.month).toBeGreaterThanOrEqual(1);
    expect(h.month).toBeLessThanOrEqual(12);
    expect(h.formatted).toContain("هـ");
  });
});
