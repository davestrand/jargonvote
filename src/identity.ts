/**
 * Resolve the signed-in email from Cloudflare Access headers. Void verifies the Access
 * token before it serves a protected project, so the claims are trusted here and the JWT
 * signature is not checked again. Never use this on a public project.
 */

export interface AccessHeaders {
  email?: string | null;
  jwt?: string | null;
}

export function normalizeEmail(value: string | null | undefined): string | null {
  const v = value?.trim().toLowerCase();
  return v && v.includes("@") ? v : null;
}

function emailFromJwt(jwt: string): string | null {
  const parts = jwt.split(".");
  if (parts.length !== 3) return null;
  try {
    const b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
    const payload = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(padded), (ch) => ch.charCodeAt(0))));
    return normalizeEmail(typeof payload.email === "string" ? payload.email : null);
  } catch {
    return null;
  }
}

export function emailFromAccess(headers: AccessHeaders): string | null {
  return normalizeEmail(headers.email) ?? (headers.jwt ? emailFromJwt(headers.jwt) : null);
}

/** Asset requests skip the viewer lookup. */
export function isStaticPath(path: string): boolean {
  return path.startsWith("/assets/") || /\.[a-z][a-z0-9]*$/i.test(path);
}
