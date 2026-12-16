import { defineMiddleware } from "void";
import { env } from "void/env";
import { emailFromAccess, isStaticPath, normalizeEmail } from "../src/identity";

declare module "void" {
  interface CloudContextVariables {
    email: string | null;
    shared: { signedInAs: string | null };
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
  c.set("shared", { signedInAs: email });
  await next();
});
