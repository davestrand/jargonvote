import { defineHandler } from 'void';
import { drizzle } from 'drizzle-orm/d1';
import { jargon } from '../db/schema';
import { requireEmail, parseBody } from '../src/guard';
import { createJargonSchema } from '../src/validation';

export const actions = {
  save: defineHandler(async (c) => {
    const userEmail = requireEmail(c);
    const db = drizzle(c.env.DB);

    const body = await parseBody(c, createJargonSchema);

    // Insert the new jargon
    await db.insert(jargon).values({
      phrase: body.phrase,
      description: body.description || null,
      createdBy: userEmail,
      createdAt: new Date().toISOString(),
      upvotes: 0,
      downvotes: 0,
    } as any);

    return c.redirect('/');
  }),
};
