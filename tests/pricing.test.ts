import { describe, expect, it } from "vitest";
import { applyDiscount } from "../src/pricing";

describe("applyDiscount", () => {
  it("takes the percentage off", () => {
    expect(applyDiscount(200, 25)).toBe(150);
  });
});
