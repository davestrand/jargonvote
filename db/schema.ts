import { sqliteTable, text, integer, uniqueIndex } from 'drizzle-orm/sqlite-core';

export const jargon = sqliteTable('jargon', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  phrase: text('phrase').unique().notNull(),
  description: text('description'),
  createdAt: text('createdAt').notNull().$defaultFn(() => new Date().toISOString()),
  createdBy: text('createdBy').notNull(),
});

/**
 * A person's chosen display name, keyed by their signed-in email. No row means
 * "show my short email". Names are resolved when pages load, so changing a name
 * updates every phrase that person added.
 */
export const profiles = sqliteTable('profiles', {
  email: text('email').primaryKey(),
  displayName: text('displayName').notNull(),
  /** Lowercased, whitespace-collapsed copy of displayName; unique so names cannot collide by case. */
  nameKey: text('nameKey').notNull().unique(),
  updatedAt: text('updatedAt').notNull().$defaultFn(() => new Date().toISOString()),
});

/** One Cringe Meter rating (1 to 5) per person per phrase. Re-rating updates the row. */
export const ratings = sqliteTable(
  'ratings',
  {
    id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
    jargonId: text('jargonId')
      .notNull()
      .references(() => jargon.id, { onDelete: 'cascade' }),
    userEmail: text('userEmail').notNull(),
    rating: integer('rating').notNull(),
    createdAt: text('createdAt').notNull().$defaultFn(() => new Date().toISOString()),
    updatedAt: text('updatedAt').notNull().$defaultFn(() => new Date().toISOString()),
  },
  (t) => [uniqueIndex('ratings_jargon_user_unique').on(t.jargonId, t.userEmail)],
);
