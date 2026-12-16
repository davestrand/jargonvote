import { defineHandler } from 'void';
import { HTTPException } from 'hono/http-exception';
import { drizzle } from 'drizzle-orm/d1';
import { jargon, votes } from '../db/schema';
import { eq } from 'drizzle-orm';
import { requireEmail, parseBody } from '../src/guard';
import { z } from 'zod';

export const loader = defineHandler(async (c) => {
  const userEmail = requireEmail(c);
  const db = drizzle(c.env.DB);

  // Get all jargons
  const allJargons = await db.select().from(jargon).all();

  // Get user's votes
  const userVotes = await db
    .select()
    .from(votes)
    .where(eq(votes.userEmail, userEmail))
    .all();

  const userVoteMap: { [key: string]: 'up' | 'down' | null } = {};
  userVotes.forEach((vote: any) => {
    userVoteMap[vote.jargonId] = vote.voteType === 'up' ? 'up' : 'down';
  });

  return {
    jargons: allJargons,
    userEmail,
    userVotes: userVoteMap,
  };
});

const voteSchema = z.object({
  jargonId: z.string(),
  voteType: z.enum(['up', 'down']),
});

export const actions = {
  vote: defineHandler(async (c) => {
    const userEmail = requireEmail(c);
    const db = drizzle(c.env.DB);

    const body = await parseBody(c, voteSchema);

    // Check if user already voted on this item
    const existingVote = await db
      .select()
      .from(votes)
      .where(eq(votes.jargonId, body.jargonId))
      .where(eq(votes.userEmail, userEmail))
      .get();

    if (existingVote) {
      throw new HTTPException(409, 'You have already voted on this item');
    }

    // Get the jargon entry
    const jargonEntry = await db
      .select()
      .from(jargon)
      .where(eq(jargon.id, body.jargonId))
      .get();

    if (!jargonEntry) {
      throw new HTTPException(404, 'Jargon not found');
    }

    // Record the vote
    await db.insert(votes).values({
      jargonId: body.jargonId,
      userEmail,
      voteType: body.voteType,
      createdAt: new Date().toISOString(),
    } as any);

    // Update the jargon vote counts
    if (body.voteType === 'up') {
      await db
        .update(jargon)
        .set({ upvotes: (jargonEntry.upvotes || 0) + 1 })
        .where(eq(jargon.id, body.jargonId));
    } else {
      await db
        .update(jargon)
        .set({ downvotes: (jargonEntry.downvotes || 0) + 1 })
        .where(eq(jargon.id, body.jargonId));
    }

    return { ok: true };
  }),
};

