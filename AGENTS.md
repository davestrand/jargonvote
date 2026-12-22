# Jargon Vote — Agent Notes

## Layout

| Concept | File(s) |
|---|---|
| Data schema | `db/schema.ts` |
| Migrations | `db/migrations/` |
| Seed (fake data) | `db/seed.ts` |
| Pure modules (validation, Cringe Meter rating and ranking, display-name rules) | `src/validation.ts`, `src/rating.ts`, `src/profile.ts` |
| Database helpers (name lookup and uniqueness, duplicate phrases) | `src/profile-db.ts`, `src/jargon-db.ts` |
| Display name settings | `pages/settings.tsx`, `pages/settings.server.ts` |
| Pages and loaders | `pages/*.tsx`, `pages/*.server.ts` |
| Identity and access | `src/identity.ts`, `src/guard.ts`, `middleware/01.viewer.ts` |
| Environment config | `env.ts` |

## Rules
- Ratings are whole numbers 1 to 5 (`CRINGE_LEVELS` in `src/rating.ts`), stored in the `ratings` table.
- One rating per person per phrase (unique index on `jargonId`, `userEmail`); rating again updates the row.
- Averages and counts are computed in the loader from `ratings`, never stored on `jargon`.
- Ranking is `compareByCringe`: highest average, then most ratings, then newest; unrated phrases last.
- Only the person who added a phrase can edit or delete it; deleting also removes its ratings.
- Jargon phrases must be unique, ignoring case (`assertPhraseAvailable`), checked before insert or update.
- Display names live in `profiles`, keyed by email. No row means the short email (before the @) is shown.
- Display names are 2 to 40 characters of letters, numbers, spaces and . ' - _ (`profileSchema`), unique ignoring case and spacing (`nameKey`, unique index).
- Author names are resolved when pages load (`shownNames`), so renaming updates every phrase. Never send other people's emails to the browser; the home loader sends `author` and `isMine`.
- The add action sets a display name only if the person has none, and validates phrase and name before writing either.
- The add action takes an optional `rating`; the phrase and that first rating are written in one `db.batch` so neither is saved alone.
- The Cringe Meter UI and level colors live in `src/cringe-meter.tsx`, shared by the leaderboard and the add page.
- The middleware puts `displayName` and `shownName` in shared data on page requests only.
- The app trusts Cloudflare Access headers for user identity (`createdBy`, `userEmail`).
- No sample data in migrations. Fake local data, if any, goes in `db/seed.ts`.

## Checks

- `npm run test` - Runs unit tests for `identity.ts`, `validation.ts`, `rating.ts` and `profile.ts`.
- `npm run typecheck` - Checks TypeScript types.
- `npm run build` - Builds for production.
- `just check` - Runs all three checks.
- `void db migrate` - Applies migrations locally.
- `npm run dev` - Starts the development server; test at `http://localhost:5173`.

## Void Platform

[Link to Void docs](../../../ddt-agent-skills-library/skills/void-app/) in the skill.
