import { describe, expect, it } from "vitest";
import { portfolio } from "@/lib/portfolio";

describe("Provided portfolio facts", () => {
  it("uses the supplied GitHub username for the public profile", () => {
    expect(portfolio.github).toBe("https://github.com/shashanksingh240309-prog");
  });
  it("uses the supplied LinkedIn profile without share tracking", () => {
    expect(portfolio.linkedin).toBe("https://www.linkedin.com/in/shashank-singh-2a6004433");
  });
  it("uses the confirmed contact email", () => {
    expect(portfolio.email).toBe("shashank.26bban0805@jecrcu.edu.in");
  });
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