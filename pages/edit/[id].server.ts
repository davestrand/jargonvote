import { defineHandler } from 'void';
import { HTTPException } from 'hono/http-exception';
import { drizzle } from 'drizzle-orm/d1';
import { jargon } from '../../db/schema';
import { eq } from 'drizzle-orm';
import { requireEmail, parseBody } from '../../src/guard';
import { z } from 'zod';
import { createJargonSchema } from '../../src/validation';
import { assertPhraseAvailable } from '../../src/jargon-db';

export const loader = defineHandler(async (c) => {
  const userEmail = requireEmail(c);
  const db = drizzle(c.env.DB);
  
  // Get the jargon ID from the route param
  const jargonId = c.req.param('id');
  
  if (!jargonId) {
    throw new HTTPException(400, { message: 'Invalid jargon ID' });
  }

  // Get the jargon entry
  const jargonEntries = await db
    .select()
    .from(jargon)
    .where(eq(jargon.id, jargonId))
    .all();

  if (jargonEntries.length === 0) {
    throw new HTTPException(404, { message: 'Jargon not found' });
  }

  const jargonEntry = jargonEntries[0];

  // Check if user is the creator
  if (jargonEntry.createdBy !== userEmail) {
    throw new HTTPException(403, { message: 'You can only edit your own phrases' });
  }

  return { jargon: jargonEntry };
});

export const actions = {
  save: defineHandler(async (c) => {
    const userEmail = requireEmail(c);
    const db = drizzle(c.env.DB);
    
    const jargonId = c.req.param('id');
    
    if (!jargonId) {
      throw new HTTPException(400, { message: 'Invalid jargon ID' });
    }

    // Get the jargon entry
    const jargonEntries = await db
      .select()
      .from(jargon)
      .where(eq(jargon.id, jargonId))
      .all();

    if (jargonEntries.length === 0) {
      throw new HTTPException(404, { message: 'Jargon not found' });
    }

    const jargonEntry = jargonEntries[0];

    // Check if user is the creator
    if (jargonEntry.createdBy !== userEmail) {
      throw new HTTPException(403, { message: 'You can only edit your own phrases' });
    }

    // Parse and validate the body
    const body = await parseBody(c, createJargonSchema);
    const phrase = body.phrase.trim();
    await assertPhraseAvailable(db, phrase, jargonId);

    // Update the jargon entry
    await db
      .update(jargon)
      .set({
        phrase,
        description: body.description || null,
      })
      .where(eq(jargon.id, jargonId));

    return c.redirect('/');
  }),
};
