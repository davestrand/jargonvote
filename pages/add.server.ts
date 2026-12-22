import { defineHandler } from 'void';
import { drizzle } from 'drizzle-orm/d1';
import { jargon, ratings } from '../db/schema';
import { requireEmail, parseBody } from '../src/guard';
import { createJargonSchema } from '../src/validation';
import { displayNameField } from '../src/profile';
import { rateSchema } from '../src/rating';
import { assertNameAvailable, getDisplayName, saveDisplayName } from '../src/profile-db';
import { assertPhraseAvailable } from '../src/jargon-db';

/**
 * A phrase, plus an optional Cringe Meter rating from the person adding it, and an
 * optional display name for people who have not set one yet.
 */
const addSchema = createJargonSchema.extend({
  rating: rateSchema.shape.rating.optional(),
  displayName: displayNameField.optional(),
});

export const actions = {
  save: defineHandler(async (c) => {
    const userEmail = requireEmail(c);
    const db = drizzle(c.env.DB);
    const body = await parseBody(c, addSchema);
    const phrase = body.phrase.trim();

    // Check everything before writing anything, so a rejected phrase never saves a name.
    await assertPhraseAvailable(db, phrase);
    const newName = body.displayName && !(await getDisplayName(db, userEmail)) ? body.displayName : null;
    if (newName) await assertNameAvailable(db, userEmail, newName);

    if (newName) await saveDisplayName(db, userEmail, newName);

    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const addPhrase = db.insert(jargon).values({
      id,
      phrase,
      description: body.description || null,
      createdBy: userEmail,
      createdAt: now,
    });
    // One batch, so the phrase and its first rating are saved together or not at all.
    if (body.rating) {
      await db.batch([
        addPhrase,
        db.insert(ratings).values({ jargonId: id, userEmail, rating: body.rating, createdAt: now, updatedAt: now }),
      ]);
    } else {
      await addPhrase;
    }

    return c.redirect('/');
  }),
};
