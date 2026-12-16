import { describe, expect, it } from "vitest";
import { emailFromAccess, isStaticPath, normalizeEmail } from "../src/identity";

const jwt = (payload: object) => `h.${btoa(JSON.stringify(payload)).replace(/=/g, "")}.s`;

describe("identity", () => {
  it("normalizes emails and rejects non-emails", () => {
    expect(normalizeEmail("  Ann@ASU.edu ")).toBe("ann@asu.edu");
    expect(normalizeEmail("ann")).toBeNull();
    expect(normalizeEmail(null)).toBeNull();
  });
  it("prefers the header and falls back to the JWT claim", () => {
    expect(emailFromAccess({ email: "A@asu.edu", jwt: jwt({ email: "b@asu.edu" }) })).toBe("a@asu.edu");
    expect(emailFromAccess({ jwt: jwt({ email: "B@asu.edu" }) })).toBe("b@asu.edu");
    expect(emailFromAccess({ jwt: "garbage" })).toBeNull();
  });
  it("treats paths with a file extension as static", () => {
    expect(isStaticPath("/assets/app.js")).toBe(true);
    expect(isStaticPath("/favicon.ico")).toBe(true);
    expect(isStaticPath("/items/3")).toBe(false);
  });
});
