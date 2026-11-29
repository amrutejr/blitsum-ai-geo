import { describe, expect, it } from "vitest";
import { BETA_TOTAL_SEATS, isValidEmail } from "./beta";
describe("Beta signup UI rules", () => {
  it("limits the advertised private beta to 50 seats", () => {
    expect(BETA_TOTAL_SEATS).toBe(50);
  });
  it("validates an email before showing the preview notice", () => {
    expect(isValidEmail("founder@acme.so")).toBe(true);
    expect(isValidEmail("not-an-email")).toBe(false);
    expect(isValidEmail("founder@")).toBe(false);
  });
});
