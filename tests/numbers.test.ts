import { describe, it, expect } from "vitest";
import { toArabicWords, toArabicCurrency } from "../src/core/numbers.js";

describe("toArabicWords", () => {
  it("zero", () => expect(toArabicWords(0)).toBe("صفر"));
  it("one", () => expect(toArabicWords(1)).toBe("واحد"));
  it("eleven", () => expect(toArabicWords(11)).toBe("أحد عشر"));
  it("twenty-one", () => expect(toArabicWords(21)).toBe("واحد وعشرون"));
  it("one hundred", () => expect(toArabicWords(100)).toBe("مئة"));
  it("one thousand", () => expect(toArabicWords(1000)).toBe("ألف"));
  it("two thousand", () => expect(toArabicWords(2000)).toBe("ألفان"));
  it("three thousand", () => expect(toArabicWords(3000)).toBe("ثلاثة آلاف"));
  it("one million", () => expect(toArabicWords(1000000)).toBe("مليون"));
  it("1234", () => expect(toArabicWords(1234)).toBe("ألف ومئتان وأربعة وثلاثون"));
  it("negative", () => expect(toArabicWords(-5)).toBe("سالب خمسة"));
});

describe("toArabicCurrency", () => {
  it("formats DZD", () => expect(toArabicCurrency(1500)).toContain("دينار"));
});
