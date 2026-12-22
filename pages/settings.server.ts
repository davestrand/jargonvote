import { defineHandler } from 'void';
import { drizzle } from 'drizzle-orm/d1';
import { requireEmail, parseBody } from '../src/guard';
import { displayNameFor, profileSchema, shortEmail } from '../src/profile';
import { getDisplayName, saveDisplayName } from '../src/profile-db';

export const loader = defineHandler(async (c) => {
  const email = requireEmail(c);
  const displayName = await getDisplayName(drizzle(c.env.DB), email);
  return { displayName: displayName ?? '', shortName: shortEmail(email) };
});

/** Set, change or clear (blank) the signed-in person's display name. */
export const action = defineHandler(async (c) => {
  const email = requireEmail(c);
  const { displayName } = await parseBody(c, profileSchema);
  await saveDisplayName(drizzle(c.env.DB), email, displayName);
  // Middleware already ran for this request; refresh the header's name too.
  const set = displayName || null;
  c.set('shared', { ...c.get('shared'), displayName: set, shownName: displayNameFor(email, set) });
});
