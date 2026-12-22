import { z } from 'zod';

export const NAME_MIN = 2;
export const NAME_MAX = 40;

/** Trim and collapse runs of whitespace: "  Dave   L. " -> "Dave L." */
export function cleanName(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ');
}

/** The key two names are compared by for uniqueness: "Dave L." and "dave l." collide. */
export function nameKey(name: string): string {
  return cleanName(name).toLowerCase();
}

/** "dlevy4@asu.edu" -> "dlevy4". Shown when someone has not set a display name. */
export function shortEmail(email: string): string {
  const at = email.indexOf('@');
  return at > 0 ? email.slice(0, at) : email;
}

/** The name shown next to a person's phrases. */
export function displayNameFor(email: string, displayName: string | null | undefined): string {
  return displayName || shortEmail(email);
}

/**
 * A display name, or blank to go back to the short email.
 * Letters (any language), numbers, spaces and . ' - _ only, so names cannot
 * carry markup, links or look-alike control characters.
 */
export const displayNameField = z
  .string()
  .transform(cleanName)
  .pipe(
    z.union([
      z.literal(''),
      z
        .string()
        .min(NAME_MIN, `Name must be at least ${NAME_MIN} characters`)
        .max(NAME_MAX, `Name must be at most ${NAME_MAX} characters`)
        .regex(/^[\p{L}\p{N} .'_-]+$/u, "Use letters, numbers, spaces and . ' - _ only"),
    ]),
  );

export const profileSchema = z.object({ displayName: displayNameField });
