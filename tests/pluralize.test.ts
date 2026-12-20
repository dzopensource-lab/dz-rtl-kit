import { describe, it, expect } from "vitest";
import { arabicPlural, countArabic } from "../src/core/pluralize.js";

const bookForms = {
  one: "كتاب واحد", two: "كتابان", few: "كتب", many: "كتاباً", other: "كتاب"
};

describe("arabicPlural", () => {
  it("0 uses other", () => expect(arabicPlural(0, bookForms)).toBe("كتاب"));
  it("1 uses one", () => expect(arabicPlural(1, bookForms)).toBe("كتاب واحد"));
  it("2 uses two", () => expect(arabicPlural(2, bookForms)).toBe("كتابان"));
  it("5 uses few", () => expect(arabicPlural(5, bookForms)).toBe("كتب"));
  it("20 uses many", () => expect(arabicPlural(20, bookForms)).toBe("كتاباً"));
  it("100 uses other", () => expect(arabicPlural(100, bookForms)).toBe("كتاب"));
});

describe("countArabic", () => {
  it("combines number and plural", () => {
    expect(countArabic(5, bookForms)).toBe("خمسة كتب");
  });
});
