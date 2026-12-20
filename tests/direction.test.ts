import { describe, it, expect } from "vitest";
import { detectDirection } from "../src/core/direction.js";
describe("detectDirection", () => {
  it("rtl for Arabic", () => { expect(detectDirection("مرحبا")).toBe("rtl"); });
  it("ltr for Latin", () => { expect(detectDirection("hello")).toBe("ltr"); });
});
