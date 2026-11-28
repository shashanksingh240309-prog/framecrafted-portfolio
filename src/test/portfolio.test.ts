import { describe, expect, it } from "vitest";
import { portfolio } from "@/lib/portfolio";

describe("Provided portfolio facts", () => {
  it("uses Shashank's provided education", () => {
    expect(portfolio.name).toBe("Shashank Singh");
    expect(portfolio.university).toBe("JECRC University");
    expect(portfolio.year).toBe("First year");
    expect(portfolio.city).toBe("Jaipur, India");
  });
  it("does not invent unprovided skills", () => {
    expect(portfolio.skills).toEqual([]);
  });
  it("does not invent unprovided projects", () => {
    expect(portfolio.projects).toEqual([]);
  });
});