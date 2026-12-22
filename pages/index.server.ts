import { defineHandler } from 'void';
import { HTTPException } from 'hono/http-exception';
import { drizzle } from 'drizzle-orm/d1';
import { avg, count, eq } from 'drizzle-orm';
import { z } from 'zod';
import { jargon, ratings } from '../db/schema';
import { requireEmail, parseBody } from '../src/guard';
import { compareByCringe, rateSchema } from '../src/rating';
import { shownNames } from '../src/profile-db';

export const loader = defineHandler(async (c) => {
  const userEmail = requireEmail(c);
  const db = drizzle(c.env.DB);

  const [phrases, summaries, mine] = await Promise.all([
    db.select().from(jargon).all(),
    db
      .select({ jargonId: ratings.jargonId, average: avg(ratings.rating), count: count() })
      .from(ratings)
      .groupBy(ratings.jargonId)
      .all(),
    db
      .select({ jargonId: ratings.jargonId, rating: ratings.rating })
      .from(ratings)
      .where(eq(ratings.userEmail, userEmail))
      .all(),
  ]);

  // Resolve names at read time so a name change shows on every phrase at once.
  const names = await shownNames(db, phrases.map((p) => p.createdBy));
  const summaryById = new Map(summaries.map((s) => [s.jargonId, s]));
  const mineById = new Map(mine.map((r) => [r.jargonId, r.rating]));

  const jargons = phrases
    .map((p) => {
      const s = summaryById.get(p.id);
      return {
        id: p.id,
        phrase: p.phrase,
        description: p.description,
        // Send the shown name, never other people's emails, to the browser.
        author: names.get(p.createdBy)!,
        isMine: p.createdBy === userEmail,
        createdAt: p.createdAt,
        average: s?.average == null ? null : Number(s.average),
        count: s?.count ?? 0,
        myRating: mineById.get(p.id) ?? null,
      };
    })
    .sort(compareByCringe);

  return { jargons };
});

export const actions = {
  /** Set or change the signed-in person's Cringe Meter rating for a phrase. */
  rate: defineHandler(async (c) => {
    const userEmail = requireEmail(c);
    const db = drizzle(c.env.DB);
    const body = await parseBody(c, rateSchema);

    const found = await db.select({ id: jargon.id }).from(jargon).where(eq(jargon.id, body.jargonId)).get();
    if (!found) throw new HTTPException(404, { message: 'Phrase not found.' });

    const now = new Date().toISOString();
    await db
      .insert(ratings)
      .values({ jargonId: body.jargonId, userEmail, rating: body.rating, createdAt: now, updatedAt: now })
      .onConflictDoUpdate({
        target: [ratings.jargonId, ratings.userEmail],
        set: { rating: body.rating, updatedAt: now },
      });
  }),

  /** Delete a phrase and its ratings. Only the person who added it may delete it. */
  delete: defineHandler(async (c) => {
    const userEmail = requireEmail(c);
    const db = drizzle(c.env.DB);
    const body = await parseBody(c, z.object({ jargonId: z.string().min(1) }));

    const found = await db.select().from(jargon).where(eq(jargon.id, body.jargonId)).get();
    if (!found) throw new HTTPException(404, { message: 'Phrase not found.' });
    if (found.createdBy !== userEmail) {
      throw new HTTPException(403, { message: 'You can only delete your own phrases.' });
    }

    await db.delete(ratings).where(eq(ratings.jargonId, body.jargonId));
    await db.delete(jargon).where(eq(jargon.id, body.jargonId));
  }),
};
