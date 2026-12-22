import { defineEnv, string } from "void/env";

export default defineEnv({
  /** Local development only: sign in as this email when no Cloudflare Access identity is present. */
  DEV_USER_EMAIL: string().optional(),
});
