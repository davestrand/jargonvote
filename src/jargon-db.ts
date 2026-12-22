import { and, ne, sql } from 'drizzle-orm';
import type { DrizzleD1Database } from 'drizzle-orm/d1';
import { ValidationError } from 'void/handler';
import { jargon } from '../db/schema';

type Db = DrizzleD1Database<Record<string, unknown>>;

/** Throw a field error if the phrase already exists (ignoring case), other than `exceptId`. */
export async function assertPhraseAvailable(db: Db, phrase: string, exceptId?: string): Promise<void> {
  const same = sql`lower(${jargon.phrase}) = ${phrase.trim().toLowerCase()}`;
  const found = await db
    .select({ id: jargon.id })
    .from(jargon)
    .where(exceptId ? and(same, ne(jargon.id, exceptId)) : same)
    .get();
  if (found) throw new ValidationError({ phrase: 'Someone already added that phrase.' });
}
