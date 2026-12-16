import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const jargon = sqliteTable('jargon', {
  id: text('id').primaryKey().$defaultFn(() => crypto.getRandomValues(new Uint8Array(16)).toString()),
  phrase: text('phrase').unique().notNull(),
  description: text('description'),
  createdAt: text('createdAt').notNull().$defaultFn(() => new Date().toISOString()),
  createdBy: text('createdBy').notNull(),
  upvotes: integer('upvotes').notNull().default(0),
  downvotes: integer('downvotes').notNull().default(0),
});

export const votes = sqliteTable('votes', {
  id: text('id').primaryKey().$defaultFn(() => crypto.getRandomValues(new Uint8Array(16)).toString()),
  jargonId: text('jargonId').notNull(),
  userEmail: text('userEmail').notNull(),
  voteType: text('voteType').notNull(), // 'up' or 'down'
  createdAt: text('createdAt').notNull().$defaultFn(() => new Date().toISOString()),
});
