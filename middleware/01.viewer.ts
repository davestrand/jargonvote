import { defineMiddleware } from "void";
import { env } from "void/env";
import { drizzle } from "drizzle-orm/d1";
import { getDisplayName } from "../src/profile-db";
import { displayNameFor } from "../src/profile";
import { emailFromAccess, isStaticPath, normalizeEmail } from "../src/identity";

declare module "void" {
  interface CloudContextVariables {
    email: string | null;
    /** `displayName` is what the person set (null if none); `shownName` is what others see. */
    shared: { signedInAs: string | null; displayName: string | null; shownName: string | null };
  }
}

/** Resolve the signed-in person from the Cloudflare Access identity on every page and API request. */
export default defineMiddleware(async (c, next) => {
  if (isStaticPath(c.req.path)) return next();
  const email =
    emailFromAccess({ email: c.req.header("cf-access-authenticated-user-email"), jwt: c.req.header("cf-access-jwt-assertion") }) ??
    // @ts-expect-error import.meta.env is a Vite feature
    (import.meta.env.DEV ? normalizeEmail(env.DEV_USER_EMAIL) : null);
  c.set("email", email);
  // Only pages show the name, so skip the lookup for API calls and assets.
  const displayName = email && c.isPageRequest() ? await getDisplayName(drizzle(c.env.DB), email) : null;
  c.set("shared", { signedInAs: email, displayName, shownName: email ? displayNameFor(email, displayName) : null });
  await next();
});
