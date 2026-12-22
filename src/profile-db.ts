import { and, eq, inArray, ne } from 'drizzle-orm';
import type { DrizzleD1Database } from 'drizzle-orm/d1';
import { ValidationError } from 'void/handler';
import { profiles } from '../db/schema';
import { displayNameFor, nameKey } from './profile';

type Db = DrizzleD1Database<Record<string, unknown>>;

/** The display name a person has set, or null if they use their short email. */
export async function getDisplayName(db: Db, email: string): Promise<string | null> {
  const row = await db.select({ displayName: profiles.displayName }).from(profiles).where(eq(profiles.email, email)).get();
  return row?.displayName ?? null;
}

/** Throw a field error if someone else already has this name (ignoring case and spacing). */
export async function assertNameAvailable(db: Db, email: string, displayName: string): Promise<void> {
  const taken = await db
    .select({ email: profiles.email })
    .from(profiles)
    .where(and(eq(profiles.nameKey, nameKey(displayName)), ne(profiles.email, email)))
    .get();
  if (taken) throw new ValidationError({ displayName: 'That name is taken. Try another.' });
}

/**
 * Set a person's display name, or clear it when blank (back to their short email).
 * `displayName` must already be validated by `profileSchema`.
 */
export async function saveDisplayName(db: Db, email: string, displayName: string): Promise<void> {
  if (displayName === '') {
    await db.delete(profiles).where(eq(profiles.email, email));
    return;
  }
  await assertNameAvailable(db, email, displayName);
  const row = { displayName, nameKey: nameKey(displayName), updatedAt: new Date().toISOString() };
  try {
    await db.insert(profiles).values({ email, ...row }).onConflictDoUpdate({ target: profiles.email, set: row });
  } catch (e) {
    // Two people claiming the same name at the same moment: the unique index decides.
    if (String((e as { cause?: unknown })?.cause ?? e).includes('UNIQUE')) {
      throw new ValidationError({ displayName: 'That name is taken. Try another.' });
    }
    throw e;
  }
}

/** Shown names for a set of emails, falling back to each short email. */
export async function shownNames(db: Db, emails: string[]): Promise<Map<string, string>> {
  const unique = [...new Set(emails)];
  const rows = unique.length
    ? await db.select().from(profiles).where(inArray(profiles.email, unique)).all()
    : [];
  const set = new Map(rows.map((r) => [r.email, r.displayName]));
  return new Map(unique.map((email) => [email, displayNameFor(email, set.get(email))]));
}
