import { describe, it, expect } from "vitest";
import { planOptions } from "../components/PricingSection";

describe("options facturées en supplément des prestations", () => {
  it("propose un forfait courses à 50 € + débours, éligible au crédit d'impôt", () => {
    const courses = planOptions.find((o) => o.name === "Forfait courses");
    expect(courses).toBeDefined();
    expect(courses?.price).toBe("50");
    expect(courses?.suffix).toBe("€ + débours");
    expect(courses?.desc).toContain("crédit d'impôt");
    expect(courses?.desc).toContain("débours");
  });

  it("propose un forfait de 20 € au-delà de 4 portions par plat", () => {
    const portions = planOptions.find((o) => o.name === "Plus de 4 portions");
    expect(portions).toBeDefined();
    expect(portions?.price).toBe("+20");
    expect(portions?.suffix).toBe("€");
    expect(portions?.desc).toContain("4 portions");
  });

  it("ne propose que ces deux options", () => {
    expect(planOptions.map((o) => o.name)).toEqual(["Forfait courses", "Plus de 4 portions"]);
  });
});
