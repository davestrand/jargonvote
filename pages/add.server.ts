import { defineHandler } from 'void';
import { drizzle } from 'drizzle-orm/d1';
import { jargon } from '../db/schema';
import { requireEmail, parseBody } from '../src/guard';
import { createJargonSchema } from '../src/validation';
import { displayNameField } from '../src/profile';
import { assertNameAvailable, getDisplayName, saveDisplayName } from '../src/profile-db';
import { assertPhraseAvailable } from '../src/jargon-db';

/** A phrase, plus an optional display name for people who have not set one yet. */
const addSchema = createJargonSchema.extend({ displayName: displayNameField.optional() });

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
    await db.insert(jargon).values({
      phrase,
      description: body.description || null,
      createdBy: userEmail,
      createdAt: new Date().toISOString(),
    });

    return c.redirect('/');
  }),
};
